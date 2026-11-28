<?php

namespace App\Services;

use App\Enums\EncounterStatus;
use App\Enums\ProductType;
use App\Models\Encounter;
use App\Models\Prescription;
use App\Models\PrescriptionItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class PrescriptionService
{
    public function __construct(
        protected PharmacyStockService $stockService
    ) {}

    /**
     * Create a new prescription from consultation/EMR.
     *
     * @param  array{
     *     encounter_id: int,
     *     notes?: string|null,
     *     items: array<int, array{
     *         product_id: int,
     *         dosage: string,
     *         frequency: string,
     *         route?: string|null,
     *         duration_days?: int|null,
     *         quantity: int,
     *         instructions?: string|null
     *     }>
     * }  $data
     *
     * @throws ValidationException
     */
    public function createPrescription(array $data, User $creator): Prescription
    {
        return DB::transaction(function () use ($data) {
            /** @var Encounter $encounter */
            $encounter = Encounter::query()->with(['patient', 'doctor', 'unit'])->findOrFail($data['encounter_id']);

            if ($encounter->status !== EncounterStatus::InConsultation) {
                throw ValidationException::withMessages([
                    'encounter_id' => __('pharmacy.prescriptions.validation.encounter_not_active'),
                ]);
            }

            $prescriptionNumber = $this->generatePrescriptionNumber();

            $prescription = Prescription::create([
                'prescription_number' => $prescriptionNumber,
                'encounter_id' => $encounter->id,
                'patient_id' => $encounter->patient_id,
                'doctor_id' => $encounter->doctor_id ?? 1,
                'unit_id' => $encounter->unit_id,
                'status' => 'submitted',
                'notes' => $data['notes'] ?? null,
            ]);

            foreach ($data['items'] as $itemData) {
                PrescriptionItem::create([
                    'prescription_id' => $prescription->id,
                    'product_id' => $itemData['product_id'],
                    'dosage' => $itemData['dosage'],
                    'frequency' => $itemData['frequency'],
                    'route' => $itemData['route'] ?? 'Oral',
                    'duration_days' => $itemData['duration_days'] ?? null,
                    'quantity' => $itemData['quantity'],
                    'dispensed_quantity' => 0,
                    'instructions' => $itemData['instructions'] ?? null,
                    'status' => 'pending',
                ]);
            }

            return $prescription->load(['items.product', 'patient', 'doctor', 'unit']);
        });
    }

    /**
     * Verify a prescription by pharmacist.
     *
     * @throws ValidationException
     */
    public function verifyPrescription(Prescription $prescription, User $pharmacist, ?string $notes = null): Prescription
    {
        if ($prescription->status === 'cancelled') {
            throw ValidationException::withMessages([
                'status' => __('pharmacy.prescriptions.validation.verify_cancelled'),
            ]);
        }

        if ($prescription->status === 'dispensed') {
            throw ValidationException::withMessages([
                'status' => __('pharmacy.prescriptions.validation.verify_dispensed'),
            ]);
        }

        $prescription->update([
            'status' => 'verified',
            'pharmacist_id' => $pharmacist->id,
            'verified_at' => now(),
            'verification_notes' => $notes ?? __('pharmacy.prescriptions.default_verification_notes'),
        ]);

        return $prescription->fresh(['items.product', 'patient', 'doctor', 'pharmacist']);
    }

    /**
     * Dispense all pending items of a prescription using FEFO stock allocation.
     *
     * @throws ValidationException
     */
    public function dispensePrescription(Prescription $prescription, User $pharmacist, ?string $dispensingNotes = null): Prescription
    {
        if ($prescription->status === 'cancelled') {
            throw ValidationException::withMessages([
                'status' => __('pharmacy.prescriptions.validation.dispense_cancelled'),
            ]);
        }

        if ($prescription->status === 'dispensed') {
            throw ValidationException::withMessages([
                'status' => __('pharmacy.prescriptions.validation.dispense_dispensed'),
            ]);
        }

        return DB::transaction(function () use ($prescription, $pharmacist, $dispensingNotes) {
            $prescription->loadMissing('items.product');

            foreach ($prescription->items as $item) {
                if ($item->status !== 'dispensed') {
                    $this->stockService->dispenseItem($item, $pharmacist, $dispensingNotes);
                }
            }

            $prescription->update([
                'status' => 'dispensed',
                'pharmacist_id' => $pharmacist->id,
                'dispensed_at' => now(),
            ]);

            // Sinkronkan draft invoice kunjungan agar otomatis memuat obat yang diserahkan
            $encounter = $prescription->encounter;
            if ($encounter) {
                $draftInvoice = $encounter->invoices()->where('status', 'draft')->first();
                if ($draftInvoice) {
                    app(BillingCalculationService::class)->syncInvoiceItems($draftInvoice, $encounter);
                }
            }

            return $prescription->fresh(['items.product', 'items.dispensings.productBatch', 'patient', 'doctor', 'pharmacist']);
        });
    }

    /**
     * Cancel prescription (cannot cancel if already dispensed).
     *
     * @throws ValidationException
     */
    public function cancelPrescription(Prescription $prescription, string $reason, User $user): Prescription
    {
        if ($prescription->status === 'dispensed') {
            throw ValidationException::withMessages([
                'status' => __('pharmacy.prescriptions.validation.cancel_dispensed'),
            ]);
        }

        if (trim($reason) === '') {
            throw ValidationException::withMessages([
                'cancel_reason' => __('pharmacy.prescriptions.validation.cancel_reason_required'),
            ]);
        }

        $prescription->update([
            'status' => 'cancelled',
            'cancelled_at' => now(),
            'cancel_reason' => $reason,
        ]);

        $prescription->items()->update(['status' => 'cancelled']);

        return $prescription->fresh();
    }

    /**
     * Get active drug products along with FEFO-available stock across internal warehouses.
     *
     * @return list<array{
     *     id: int,
     *     code: string,
     *     name: string,
     *     form: string|null,
     *     strength: string|null,
     *     unit_of_measure: string,
     *     price: int,
     *     available_stock: int
     * }>
     */
    public function getPrescribableDrugs(): array
    {
        return Product::query()
            ->where('is_active', true)
            ->ofType(ProductType::Drug)
            ->withSum([
                'stockQuants as available_stock' => fn (Builder $query) => $query->fefoAvailable(),
            ], 'quantity')
            ->orderBy('name')
            ->get(['id', 'code', 'name', 'form', 'strength', 'unit_of_measure', 'price'])
            ->map(fn (Product $product): array => [
                'id' => $product->id,
                'code' => $product->code,
                'name' => $product->name,
                'form' => $product->form,
                'strength' => $product->strength,
                'unit_of_measure' => $product->unit_of_measure,
                'price' => $product->price,
                'available_stock' => (int) ($product->getAttribute('available_stock') ?? 0),
            ])
            ->values()
            ->all();
    }

    private function generatePrescriptionNumber(): string
    {
        $today = Carbon::today()->format('Ymd');
        $count = Prescription::query()
            ->whereDate('created_at', Carbon::today())
            ->count() + 1;

        return sprintf('RX-%s-%04d', $today, $count);
    }
}
