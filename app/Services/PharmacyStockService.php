<?php

namespace App\Services;

use App\Enums\StockLocationUsage;
use App\Enums\StockMoveType;
use App\Models\Dispensing;
use App\Models\PrescriptionItem;
use App\Models\Product;
use App\Models\ProductBatch;
use App\Models\StockLocation;
use App\Models\StockMovement;
use App\Models\StockQuant;
use App\Models\StockReturn;
use App\Models\StockValuationLayer;
use App\Models\User;
use Database\Seeders\StockLocationSeeder;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Support\Carbon;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PharmacyStockService
{
    /**
     * Ensure standard Odoo-style locations exist and return them keyed by code.
     *
     * @return array<string, StockLocation>
     */
    public function ensureDefaultLocations(): array
    {
        return StockLocationSeeder::ensureDefaults();
    }

    /**
     * Create a new product batch with initial inbound stock move, quant, and valuation layer.
     *
     * @param  array{
     *     product_id: int,
     *     batch_number: string,
     *     expiry_date: string,
     *     initial_quantity: int,
     *     buy_price?: int|null,
     *     stock_location_id?: int|null,
     *     origin?: string|null,
     *     reason?: string|null
     * }  $data
     */
    public function createBatchWithInboundMove(array $data, User $user): ProductBatch
    {
        return DB::transaction(function () use ($data, $user): ProductBatch {
            $locations = $this->ensureDefaultLocations();
            $vendorsLocation = $locations[StockLocation::CODE_VENDORS];
            $destination = $this->resolveInternalLocation($data['stock_location_id'] ?? null, $locations);

            $qty = (int) $data['initial_quantity'];
            $buyPrice = (int) ($data['buy_price'] ?? 0);
            $batchNumber = isset($data['batch_number']) && trim((string) $data['batch_number']) !== ''
                ? trim((string) $data['batch_number'])
                : 'LOT-'.Carbon::now()->format('YmdHis').'-'.strtoupper(Str::random(4));

            $batch = ProductBatch::create([
                'product_id' => (int) $data['product_id'],
                'batch_number' => $batchNumber,
                'expiry_date' => $data['expiry_date'],
                'initial_quantity' => $qty,
                'current_quantity' => $qty,
                'buy_price' => $buyPrice,
                'is_active' => true,
            ]);

            StockQuant::query()->create([
                'stock_location_id' => $destination->id,
                'product_id' => $batch->product_id,
                'product_batch_id' => $batch->id,
                'quantity' => $qty,
            ]);

            $referenceNumber = $this->generateReferenceNumber(StockMoveType::In);
            $totalValue = $qty * $buyPrice;
            $reason = isset($data['reason']) && trim($data['reason']) !== ''
                ? trim($data['reason'])
                : __('inventory.batches.default_reason');

            $movement = StockMovement::create([
                'reference_number' => $referenceNumber,
                'product_id' => $batch->product_id,
                'product_batch_id' => $batch->id,
                'source_location_id' => $vendorsLocation->id,
                'destination_location_id' => $destination->id,
                'type' => StockMoveType::In->value,
                'quantity' => $qty,
                'balance_before' => 0,
                'balance_after' => $qty,
                'unit_cost' => $buyPrice,
                'total_value' => $totalValue,
                'origin' => $data['origin'] ?? null,
                'state' => 'done',
                'reason' => $reason,
                'user_id' => $user->id,
            ]);

            StockValuationLayer::create([
                'product_id' => $batch->product_id,
                'product_batch_id' => $batch->id,
                'stock_movement_id' => $movement->id,
                'stock_location_id' => $destination->id,
                'quantity' => $qty,
                'remaining_qty' => $qty,
                'unit_cost' => $buyPrice,
                'value' => $totalValue,
                'remaining_value' => $totalValue,
                'reference' => $referenceNumber,
                'description' => $reason,
                'user_id' => $user->id,
            ]);

            return $batch;
        });
    }

    /**
     * Execute an Odoo 17-style stock move (in, out, transfer, adjustment) immediately as 'done'.
     *
     * @param  array{
     *     type: string,
     *     product_id: int,
     *     product_batch_id?: int|null,
     *     source_location_id?: int|null,
     *     destination_location_id?: int|null,
     *     quantity?: int|null,
     *     new_quantity?: int|null,
     *     unit_cost?: int|null,
     *     origin?: string|null,
     *     reason: string
     * }  $data
     * @return Collection<int, StockMovement>
     *
     * @throws ValidationException
     */
    public function recordStockMove(array $data, User $user): Collection
    {
        $type = StockMoveType::from($data['type']);
        $reason = trim($data['reason']);

        if ($reason === '') {
            throw ValidationException::withMessages([
                'reason' => __('inventory.validation.reason_required'),
            ]);
        }

        return match ($type) {
            StockMoveType::In => $this->executeInboundMove($data, $reason, $user),
            StockMoveType::Out => $this->executeOutboundMove($data, $reason, $user),
            StockMoveType::Transfer => $this->executeInternalTransfer($data, $reason, $user),
            StockMoveType::Adjustment, StockMoveType::Opname => $this->executeAdjustmentFromMove($data, $reason, $user),
            default => throw ValidationException::withMessages([
                'type' => __('inventory.validation.unsupported_move_type'),
            ]),
        };
    }

    /**
     * Dispense a prescription item using FEFO allocation with row locking and SVL consumption.
     *
     * @return Collection<int, Dispensing>
     *
     * @throws ValidationException
     */
    public function dispenseItem(PrescriptionItem $item, User $user, ?string $notes = null): Collection
    {
        return DB::transaction(function () use ($item, $user, $notes): Collection {
            $remainingNeeded = $item->quantity - $item->dispensed_quantity;

            if ($remainingNeeded <= 0) {
                throw ValidationException::withMessages([
                    'quantity' => __('inventory.validation.item_already_dispensed', ['name' => $item->product->name]),
                ]);
            }

            $locations = $this->ensureDefaultLocations();
            $defaultWarehouse = $locations[StockLocation::CODE_DEFAULT_WAREHOUSE];
            $customersLocation = $locations[StockLocation::CODE_CUSTOMERS];

            $this->syncMissingQuantsForProduct($item->product_id, $defaultWarehouse);

            /** @var EloquentCollection<int, StockQuant> $quants */
            $quants = StockQuant::query()
                ->select('stock_quants.*')
                ->join('product_batches', 'product_batches.id', '=', 'stock_quants.product_batch_id')
                ->join('stock_locations', 'stock_locations.id', '=', 'stock_quants.stock_location_id')
                ->where('stock_quants.product_id', $item->product_id)
                ->where('stock_quants.quantity', '>', 0)
                ->where('stock_locations.usage', StockLocationUsage::Internal->value)
                ->where('stock_locations.is_active', true)
                ->where('stock_locations.code', '!=', StockLocation::CODE_QUARANTINE)
                ->where('product_batches.is_active', true)
                ->whereDate('product_batches.expiry_date', '>=', Carbon::today())
                ->orderBy('product_batches.expiry_date', 'asc')
                ->orderByDesc('stock_locations.is_default_warehouse')
                ->orderBy('stock_quants.id', 'asc')
                ->lockForUpdate()
                ->get();

            $totalAvailable = $quants->sum('quantity');

            if ($totalAvailable < $remainingNeeded) {
                throw ValidationException::withMessages([
                    'stock' => __('inventory.validation.insufficient_stock', [
                        'name' => $item->product->name,
                        'available' => $totalAvailable,
                        'needed' => $remainingNeeded,
                    ]),
                ]);
            }

            $createdDispensings = collect();
            $allocatedTotal = 0;
            $prescriptionNumber = $item->prescription->prescription_number;

            foreach ($quants as $quant) {
                if ($remainingNeeded <= 0) {
                    break;
                }

                /** @var ProductBatch $batch */
                $batch = ProductBatch::query()->where('id', $quant->product_batch_id)->lockForUpdate()->firstOrFail();

                $take = min($quant->quantity, $remainingNeeded);
                $balanceBefore = $quant->quantity;
                $balanceAfter = $balanceBefore - $take;

                $quant->update(['quantity' => $balanceAfter]);
                $this->syncBatchQuantityFromQuants($batch);

                $dispensing = Dispensing::create([
                    'prescription_id' => $item->prescription_id,
                    'prescription_item_id' => $item->id,
                    'product_batch_id' => $batch->id,
                    'quantity' => $take,
                    'dispensed_by' => $user->id,
                    'dispensed_at' => now(),
                    'notes' => $notes,
                ]);

                $referenceNumber = $this->generateReferenceNumber(StockMoveType::Dispensing);
                $reason = __('inventory.moves.dispensing_reason', ['number' => $prescriptionNumber]);

                $movement = StockMovement::create([
                    'reference_number' => $referenceNumber,
                    'product_id' => $item->product_id,
                    'product_batch_id' => $batch->id,
                    'source_location_id' => $quant->stock_location_id,
                    'destination_location_id' => $customersLocation->id,
                    'type' => StockMoveType::Dispensing->value,
                    'quantity' => -$take,
                    'balance_before' => $balanceBefore,
                    'balance_after' => $balanceAfter,
                    'unit_cost' => $batch->buy_price,
                    'total_value' => -($take * $batch->buy_price),
                    'reference_type' => Dispensing::class,
                    'reference_id' => $dispensing->id,
                    'origin' => $prescriptionNumber,
                    'state' => 'done',
                    'reason' => $reason,
                    'user_id' => $user->id,
                ]);

                $this->consumeValuationLayers(
                    batch: $batch,
                    quantityToConsume: $take,
                    movement: $movement,
                    locationId: $quant->stock_location_id,
                    user: $user,
                    reference: $referenceNumber,
                    description: $reason,
                );

                $createdDispensings->push($dispensing);
                $allocatedTotal += $take;
                $remainingNeeded -= $take;
            }

            $item->update([
                'dispensed_quantity' => $item->dispensed_quantity + $allocatedTotal,
                'status' => 'dispensed',
            ]);

            return $createdDispensings;
        });
    }

    /**
     * Adjust stock for a batch at a specific internal location with audit & valuation trail.
     *
     * @throws ValidationException
     */
    public function adjustStock(
        ProductBatch $batch,
        int $newQuantity,
        string $reason,
        User $user,
        ?StockLocation $location = null,
    ): StockMovement {
        if ($newQuantity < 0) {
            throw ValidationException::withMessages([
                'quantity' => __('inventory.validation.negative_stock'),
            ]);
        }

        if (trim($reason) === '') {
            throw ValidationException::withMessages([
                'reason' => __('inventory.validation.adjust_reason_required'),
            ]);
        }

        return DB::transaction(function () use ($batch, $newQuantity, $reason, $user, $location): StockMovement {
            $locations = $this->ensureDefaultLocations();
            $defaultWarehouse = $locations[StockLocation::CODE_DEFAULT_WAREHOUSE];
            $lossLocation = $locations[StockLocation::CODE_INVENTORY_LOSS];

            /** @var ProductBatch $lockedBatch */
            $lockedBatch = ProductBatch::query()->where('id', $batch->id)->lockForUpdate()->firstOrFail();

            $this->syncMissingQuantsForBatch($lockedBatch, $defaultWarehouse);

            $targetLocation = $this->resolveAdjustmentLocation($lockedBatch, $location, $defaultWarehouse);

            /** @var StockQuant $quant */
            $quant = StockQuant::query()
                ->where('stock_location_id', $targetLocation->id)
                ->where('product_id', $lockedBatch->product_id)
                ->where('product_batch_id', $lockedBatch->id)
                ->lockForUpdate()
                ->firstOrCreate(
                    [
                        'stock_location_id' => $targetLocation->id,
                        'product_id' => $lockedBatch->product_id,
                        'product_batch_id' => $lockedBatch->id,
                    ],
                    ['quantity' => 0],
                );

            $balanceBefore = $quant->quantity;
            $delta = $newQuantity - $balanceBefore;
            $balanceAfter = $newQuantity;

            $quant->update(['quantity' => $balanceAfter]);
            $this->syncBatchQuantityFromQuants($lockedBatch);

            $sourceLocationId = $delta >= 0 ? $lossLocation->id : $targetLocation->id;
            $destinationLocationId = $delta >= 0 ? $targetLocation->id : $lossLocation->id;
            $referenceNumber = $this->generateReferenceNumber(StockMoveType::Adjustment);
            $unitCost = $lockedBatch->buy_price;

            $movement = StockMovement::create([
                'reference_number' => $referenceNumber,
                'product_id' => $lockedBatch->product_id,
                'product_batch_id' => $lockedBatch->id,
                'source_location_id' => $sourceLocationId,
                'destination_location_id' => $destinationLocationId,
                'type' => StockMoveType::Adjustment->value,
                'quantity' => $delta,
                'balance_before' => $balanceBefore,
                'balance_after' => $balanceAfter,
                'unit_cost' => $unitCost,
                'total_value' => $delta * $unitCost,
                'state' => 'done',
                'reason' => $reason,
                'user_id' => $user->id,
            ]);

            if ($delta > 0) {
                StockValuationLayer::create([
                    'product_id' => $lockedBatch->product_id,
                    'product_batch_id' => $lockedBatch->id,
                    'stock_movement_id' => $movement->id,
                    'stock_location_id' => $targetLocation->id,
                    'quantity' => $delta,
                    'remaining_qty' => $delta,
                    'unit_cost' => $unitCost,
                    'value' => $delta * $unitCost,
                    'remaining_value' => $delta * $unitCost,
                    'reference' => $referenceNumber,
                    'description' => $reason,
                    'user_id' => $user->id,
                ]);
            } elseif ($delta < 0) {
                $this->consumeValuationLayers(
                    batch: $lockedBatch,
                    quantityToConsume: abs($delta),
                    movement: $movement,
                    locationId: $targetLocation->id,
                    user: $user,
                    reference: $referenceNumber,
                    description: $reason,
                );
            }

            return $movement;
        });
    }

    /**
     * Return a dispensed product back to batch stock with valuation restoration.
     *
     * @throws ValidationException
     */
    public function returnDispensed(Dispensing $dispensing, int $quantity, string $reason, User $user): StockReturn
    {
        if ($quantity <= 0 || $quantity > $dispensing->quantity) {
            throw ValidationException::withMessages([
                'quantity' => __('inventory.validation.invalid_return_quantity', ['max' => $dispensing->quantity]),
            ]);
        }

        if (trim($reason) === '') {
            throw ValidationException::withMessages([
                'reason' => __('inventory.validation.return_reason_required'),
            ]);
        }

        return DB::transaction(function () use ($dispensing, $quantity, $reason, $user): StockReturn {
            $locations = $this->ensureDefaultLocations();
            $defaultWarehouse = $locations[StockLocation::CODE_DEFAULT_WAREHOUSE];
            $customersLocation = $locations[StockLocation::CODE_CUSTOMERS];

            /** @var ProductBatch $lockedBatch */
            $lockedBatch = ProductBatch::query()->where('id', $dispensing->product_batch_id)->lockForUpdate()->firstOrFail();

            $this->syncMissingQuantsForBatch($lockedBatch, $defaultWarehouse);

            // Return to the location where dispensing happened if known, otherwise default warehouse
            $originalDispenseMove = StockMovement::query()
                ->where('reference_type', Dispensing::class)
                ->where('reference_id', $dispensing->id)
                ->first();

            $returnLocationId = $originalDispenseMove?->source_location_id ?? $defaultWarehouse->id;

            /** @var StockQuant $quant */
            $quant = StockQuant::query()
                ->where('stock_location_id', $returnLocationId)
                ->where('product_id', $lockedBatch->product_id)
                ->where('product_batch_id', $lockedBatch->id)
                ->lockForUpdate()
                ->firstOrCreate(
                    [
                        'stock_location_id' => $returnLocationId,
                        'product_id' => $lockedBatch->product_id,
                        'product_batch_id' => $lockedBatch->id,
                    ],
                    ['quantity' => 0],
                );

            $balanceBefore = $quant->quantity;
            $balanceAfter = $balanceBefore + $quantity;

            $quant->update(['quantity' => $balanceAfter]);
            $this->syncBatchQuantityFromQuants($lockedBatch);

            $stockReturn = StockReturn::create([
                'prescription_id' => $dispensing->prescription_id,
                'prescription_item_id' => $dispensing->prescription_item_id,
                'product_batch_id' => $lockedBatch->id,
                'quantity' => $quantity,
                'return_reason' => $reason,
                'returned_by' => $user->id,
                'returned_at' => now(),
            ]);

            $referenceNumber = $this->generateReferenceNumber(StockMoveType::Return);
            $unitCost = $lockedBatch->buy_price;
            $totalValue = $quantity * $unitCost;

            $movement = StockMovement::create([
                'reference_number' => $referenceNumber,
                'product_id' => $lockedBatch->product_id,
                'product_batch_id' => $lockedBatch->id,
                'source_location_id' => $customersLocation->id,
                'destination_location_id' => $returnLocationId,
                'type' => StockMoveType::Return->value,
                'quantity' => $quantity,
                'balance_before' => $balanceBefore,
                'balance_after' => $balanceAfter,
                'unit_cost' => $unitCost,
                'total_value' => $totalValue,
                'reference_type' => StockReturn::class,
                'reference_id' => $stockReturn->id,
                'origin' => $dispensing->prescription?->prescription_number,
                'state' => 'done',
                'reason' => $reason,
                'user_id' => $user->id,
            ]);

            StockValuationLayer::create([
                'product_id' => $lockedBatch->product_id,
                'product_batch_id' => $lockedBatch->id,
                'stock_movement_id' => $movement->id,
                'stock_location_id' => $returnLocationId,
                'quantity' => $quantity,
                'remaining_qty' => $quantity,
                'unit_cost' => $unitCost,
                'value' => $totalValue,
                'remaining_value' => $totalValue,
                'reference' => $referenceNumber,
                'description' => $reason,
                'user_id' => $user->id,
            ]);

            $item = $dispensing->prescriptionItem;
            $newItemDispensed = max(0, $item->dispensed_quantity - $quantity);
            $item->update([
                'dispensed_quantity' => $newItemDispensed,
                'status' => $newItemDispensed >= $item->quantity ? 'dispensed' : 'pending',
            ]);

            return $stockReturn;
        });
    }

    /**
     * @param  array<string, mixed>  $data
     * @return Collection<int, StockMovement>
     *
     * @throws ValidationException
     */
    private function executeInboundMove(array $data, string $reason, User $user): Collection
    {
        $qty = (int) ($data['quantity'] ?? 0);

        if ($qty <= 0) {
            throw ValidationException::withMessages([
                'quantity' => __('inventory.validation.inbound_qty_positive'),
            ]);
        }

        return DB::transaction(function () use ($data, $qty, $reason, $user): Collection {
            $locations = $this->ensureDefaultLocations();
            $defaultWarehouse = $locations[StockLocation::CODE_DEFAULT_WAREHOUSE];
            $vendorsLocation = $locations[StockLocation::CODE_VENDORS];

            $source = $this->resolveLocationById($data['source_location_id'] ?? null, $vendorsLocation);
            $destination = $this->resolveInternalLocation($data['destination_location_id'] ?? null, $locations);

            $productId = (int) $data['product_id'];

            if (! empty($data['product_batch_id'])) {
                /** @var ProductBatch|null $batch */
                $batch = ProductBatch::query()
                    ->where('id', (int) $data['product_batch_id'])
                    ->where('product_id', $productId)
                    ->lockForUpdate()
                    ->first();

                if (! $batch) {
                    throw ValidationException::withMessages([
                        'product_batch_id' => __('inventory.validation.batch_not_found'),
                    ]);
                }
            } else {
                /** @var ProductBatch|null $batch */
                $batch = ProductBatch::query()
                    ->where('product_id', $productId)
                    ->where('is_active', true)
                    ->latest('id')
                    ->lockForUpdate()
                    ->first();

                if (! $batch) {
                    /** @var Product $product */
                    $product = Product::query()->findOrFail($productId);
                    $unitCost = isset($data['unit_cost']) && $data['unit_cost'] !== null
                        ? (int) $data['unit_cost']
                        : (int) ($product->price ?? 0);

                    $batch = ProductBatch::create([
                        'product_id' => $productId,
                        'batch_number' => 'LOT-'.Carbon::now()->format('YmdHis').'-'.strtoupper(Str::random(4)),
                        'expiry_date' => Carbon::today()->addYear()->toDateString(),
                        'initial_quantity' => 0,
                        'current_quantity' => 0,
                        'buy_price' => $unitCost,
                        'is_active' => true,
                    ]);
                }
            }

            $this->syncMissingQuantsForBatch($batch, $defaultWarehouse);

            /** @var StockQuant $quant */
            $quant = StockQuant::query()
                ->where('stock_location_id', $destination->id)
                ->where('product_id', $batch->product_id)
                ->where('product_batch_id', $batch->id)
                ->lockForUpdate()
                ->firstOrCreate(
                    [
                        'stock_location_id' => $destination->id,
                        'product_id' => $batch->product_id,
                        'product_batch_id' => $batch->id,
                    ],
                    ['quantity' => 0],
                );

            $balanceBefore = $quant->quantity;
            $balanceAfter = $balanceBefore + $qty;

            $quant->update(['quantity' => $balanceAfter]);
            $this->syncBatchQuantityFromQuants($batch);

            $unitCost = isset($data['unit_cost']) && $data['unit_cost'] !== null
                ? (int) $data['unit_cost']
                : $batch->buy_price;
            $totalValue = $qty * $unitCost;
            $referenceNumber = $this->generateReferenceNumber(StockMoveType::In);

            $movement = StockMovement::create([
                'reference_number' => $referenceNumber,
                'product_id' => $batch->product_id,
                'product_batch_id' => $batch->id,
                'source_location_id' => $source->id,
                'destination_location_id' => $destination->id,
                'type' => StockMoveType::In->value,
                'quantity' => $qty,
                'balance_before' => $balanceBefore,
                'balance_after' => $balanceAfter,
                'unit_cost' => $unitCost,
                'total_value' => $totalValue,
                'origin' => $data['origin'] ?? null,
                'state' => 'done',
                'reason' => $reason,
                'user_id' => $user->id,
            ]);

            StockValuationLayer::create([
                'product_id' => $batch->product_id,
                'product_batch_id' => $batch->id,
                'stock_movement_id' => $movement->id,
                'stock_location_id' => $destination->id,
                'quantity' => $qty,
                'remaining_qty' => $qty,
                'unit_cost' => $unitCost,
                'value' => $totalValue,
                'remaining_value' => $totalValue,
                'reference' => $referenceNumber,
                'description' => $reason,
                'user_id' => $user->id,
            ]);

            return collect([$movement]);
        });
    }

    /**
     * @param  array<string, mixed>  $data
     * @return Collection<int, StockMovement>
     *
     * @throws ValidationException
     */
    private function executeOutboundMove(array $data, string $reason, User $user): Collection
    {
        $qty = (int) ($data['quantity'] ?? 0);

        if ($qty <= 0) {
            throw ValidationException::withMessages([
                'quantity' => __('inventory.validation.outbound_qty_positive'),
            ]);
        }

        return DB::transaction(function () use ($data, $qty, $reason, $user): Collection {
            $locations = $this->ensureDefaultLocations();
            $defaultWarehouse = $locations[StockLocation::CODE_DEFAULT_WAREHOUSE];
            $customersLocation = $locations[StockLocation::CODE_CUSTOMERS];

            $source = $this->resolveInternalLocation($data['source_location_id'] ?? null, $locations);
            $destination = $this->resolveLocationById($data['destination_location_id'] ?? null, $customersLocation);

            if ($destination->usage === StockLocationUsage::Internal) {
                throw ValidationException::withMessages([
                    'destination_location_id' => __('inventory.validation.outbound_destination_external'),
                ]);
            }

            $allowExpired = $destination->usage === StockLocationUsage::Inventory;
            $productId = (int) $data['product_id'];
            $this->syncMissingQuantsForProduct($productId, $defaultWarehouse);

            $quants = $this->lockCandidateQuants(
                productId: $productId,
                sourceLocationId: $source->id,
                batchId: ! empty($data['product_batch_id']) ? (int) $data['product_batch_id'] : null,
                allowExpired: $allowExpired,
            );

            $totalAvailable = $quants->sum('quantity');

            if ($totalAvailable < $qty) {
                throw ValidationException::withMessages([
                    'quantity' => __('inventory.validation.outbound_insufficient_stock', [
                        'location' => $source->name,
                        'available' => $totalAvailable,
                        'requested' => $qty,
                    ]),
                ]);
            }

            $movements = collect();
            $remaining = $qty;

            foreach ($quants as $quant) {
                if ($remaining <= 0) {
                    break;
                }

                /** @var ProductBatch $batch */
                $batch = ProductBatch::query()->where('id', $quant->product_batch_id)->lockForUpdate()->firstOrFail();

                $take = min($quant->quantity, $remaining);
                $balanceBefore = $quant->quantity;
                $balanceAfter = $balanceBefore - $take;

                $quant->update(['quantity' => $balanceAfter]);
                $this->syncBatchQuantityFromQuants($batch);

                $referenceNumber = $this->generateReferenceNumber(StockMoveType::Out);

                $movement = StockMovement::create([
                    'reference_number' => $referenceNumber,
                    'product_id' => $productId,
                    'product_batch_id' => $batch->id,
                    'source_location_id' => $source->id,
                    'destination_location_id' => $destination->id,
                    'type' => StockMoveType::Out->value,
                    'quantity' => -$take,
                    'balance_before' => $balanceBefore,
                    'balance_after' => $balanceAfter,
                    'unit_cost' => $batch->buy_price,
                    'total_value' => -($take * $batch->buy_price),
                    'origin' => $data['origin'] ?? null,
                    'state' => 'done',
                    'reason' => $reason,
                    'user_id' => $user->id,
                ]);

                $this->consumeValuationLayers(
                    batch: $batch,
                    quantityToConsume: $take,
                    movement: $movement,
                    locationId: $source->id,
                    user: $user,
                    reference: $referenceNumber,
                    description: $reason,
                );

                $movements->push($movement);
                $remaining -= $take;
            }

            return $movements;
        });
    }

    /**
     * @param  array<string, mixed>  $data
     * @return Collection<int, StockMovement>
     *
     * @throws ValidationException
     */
    private function executeInternalTransfer(array $data, string $reason, User $user): Collection
    {
        $qty = (int) ($data['quantity'] ?? 0);

        if ($qty <= 0) {
            throw ValidationException::withMessages([
                'quantity' => __('inventory.validation.transfer_qty_positive'),
            ]);
        }

        return DB::transaction(function () use ($data, $qty, $reason, $user): Collection {
            $locations = $this->ensureDefaultLocations();
            $defaultWarehouse = $locations[StockLocation::CODE_DEFAULT_WAREHOUSE];

            $source = $this->resolveInternalLocation($data['source_location_id'] ?? null, $locations);
            $destination = $this->resolveInternalLocation($data['destination_location_id'] ?? null, $locations);

            if ($source->id === $destination->id) {
                throw ValidationException::withMessages([
                    'destination_location_id' => __('inventory.validation.transfer_same_location'),
                ]);
            }

            $allowExpired = $destination->code === StockLocation::CODE_QUARANTINE;
            $productId = (int) $data['product_id'];
            $this->syncMissingQuantsForProduct($productId, $defaultWarehouse);

            $quants = $this->lockCandidateQuants(
                productId: $productId,
                sourceLocationId: $source->id,
                batchId: ! empty($data['product_batch_id']) ? (int) $data['product_batch_id'] : null,
                allowExpired: $allowExpired,
            );

            $totalAvailable = $quants->sum('quantity');

            if ($totalAvailable < $qty) {
                throw ValidationException::withMessages([
                    'quantity' => __('inventory.validation.transfer_insufficient_stock', [
                        'location' => $source->name,
                        'available' => $totalAvailable,
                        'requested' => $qty,
                    ]),
                ]);
            }

            $movements = collect();
            $remaining = $qty;

            foreach ($quants as $sourceQuant) {
                if ($remaining <= 0) {
                    break;
                }

                /** @var ProductBatch $batch */
                $batch = ProductBatch::query()->where('id', $sourceQuant->product_batch_id)->lockForUpdate()->firstOrFail();

                $take = min($sourceQuant->quantity, $remaining);
                $sourceBefore = $sourceQuant->quantity;
                $sourceAfter = $sourceBefore - $take;

                $sourceQuant->update(['quantity' => $sourceAfter]);

                /** @var StockQuant $destQuant */
                $destQuant = StockQuant::query()
                    ->where('stock_location_id', $destination->id)
                    ->where('product_id', $productId)
                    ->where('product_batch_id', $batch->id)
                    ->lockForUpdate()
                    ->firstOrCreate(
                        [
                            'stock_location_id' => $destination->id,
                            'product_id' => $productId,
                            'product_batch_id' => $batch->id,
                        ],
                        ['quantity' => 0],
                    );

                $destQuant->update(['quantity' => $destQuant->quantity + $take]);
                $this->syncBatchQuantityFromQuants($batch);

                $referenceNumber = $this->generateReferenceNumber(StockMoveType::Transfer);
                $unitCost = $batch->buy_price;

                $movement = StockMovement::create([
                    'reference_number' => $referenceNumber,
                    'product_id' => $productId,
                    'product_batch_id' => $batch->id,
                    'source_location_id' => $source->id,
                    'destination_location_id' => $destination->id,
                    'type' => StockMoveType::Transfer->value,
                    'quantity' => $take,
                    'balance_before' => $sourceBefore,
                    'balance_after' => $sourceAfter,
                    'unit_cost' => $unitCost,
                    'total_value' => $take * $unitCost,
                    'origin' => $data['origin'] ?? null,
                    'state' => 'done',
                    'reason' => $reason,
                    'user_id' => $user->id,
                ]);

                $movements->push($movement);
                $remaining -= $take;
            }

            return $movements;
        });
    }

    /**
     * @param  array<string, mixed>  $data
     * @return Collection<int, StockMovement>
     *
     * @throws ValidationException
     */
    private function executeAdjustmentFromMove(array $data, string $reason, User $user): Collection
    {
        if (! isset($data['new_quantity']) || (int) $data['new_quantity'] < 0) {
            throw ValidationException::withMessages([
                'new_quantity' => __('inventory.validation.new_quantity_non_negative'),
            ]);
        }

        $locations = $this->ensureDefaultLocations();
        $location = ! empty($data['destination_location_id'])
            ? $this->resolveInternalLocation((int) $data['destination_location_id'], $locations)
            : $this->resolveInternalLocation($data['source_location_id'] ?? null, $locations);

        $productId = (int) $data['product_id'];

        if (! empty($data['product_batch_id'])) {
            /** @var ProductBatch $batch */
            $batch = ProductBatch::query()
                ->where('id', (int) $data['product_batch_id'])
                ->where('product_id', $productId)
                ->firstOrFail();
        } else {
            $quantAtLocation = StockQuant::query()
                ->where('stock_location_id', $location->id)
                ->where('product_id', $productId)
                ->where('quantity', '>', 0)
                ->orderByDesc('quantity')
                ->first();

            /** @var ProductBatch|null $batch */
            $batch = $quantAtLocation?->productBatch
                ?? ProductBatch::query()
                    ->where('product_id', $productId)
                    ->where('is_active', true)
                    ->latest('id')
                    ->first();

            if (! $batch) {
                throw ValidationException::withMessages([
                    'product_id' => __('inventory.validation.product_no_stock_history'),
                ]);
            }
        }

        $movement = $this->adjustStock($batch, (int) $data['new_quantity'], $reason, $user, $location);

        return collect([$movement]);
    }

    /**
     * Consume inbound valuation layers in FIFO order for a specific batch (Specific Batch / FEFO costing).
     */
    private function consumeValuationLayers(
        ProductBatch $batch,
        int $quantityToConsume,
        StockMovement $movement,
        int $locationId,
        User $user,
        string $reference,
        string $description,
    ): StockValuationLayer {
        /** @var EloquentCollection<int, StockValuationLayer> $inboundLayers */
        $inboundLayers = StockValuationLayer::query()
            ->where('product_batch_id', $batch->id)
            ->where('remaining_qty', '>', 0)
            ->orderBy('id', 'asc')
            ->lockForUpdate()
            ->get();

        $remainingToTake = $quantityToConsume;
        $totalConsumedCost = 0;

        foreach ($inboundLayers as $layer) {
            if ($remainingToTake <= 0) {
                break;
            }

            $take = min($layer->remaining_qty, $remainingToTake);
            $newRemainingQty = $layer->remaining_qty - $take;
            $consumedCost = $take * $layer->unit_cost;

            $layer->update([
                'remaining_qty' => $newRemainingQty,
                'remaining_value' => $newRemainingQty * $layer->unit_cost,
            ]);

            $totalConsumedCost += $consumedCost;
            $remainingToTake -= $take;
        }

        // Fallback to batch buy_price if batch stock predates SVL tracking (e.g., seeded/factory batches)
        if ($remainingToTake > 0) {
            $totalConsumedCost += $remainingToTake * $batch->buy_price;
        }

        $effectiveUnitCost = $quantityToConsume > 0
            ? (int) round($totalConsumedCost / $quantityToConsume)
            : $batch->buy_price;

        $movement->update([
            'unit_cost' => $effectiveUnitCost,
            'total_value' => -$totalConsumedCost,
        ]);

        return StockValuationLayer::create([
            'product_id' => $batch->product_id,
            'product_batch_id' => $batch->id,
            'stock_movement_id' => $movement->id,
            'stock_location_id' => $locationId,
            'quantity' => -$quantityToConsume,
            'remaining_qty' => 0,
            'unit_cost' => $effectiveUnitCost,
            'value' => -$totalConsumedCost,
            'remaining_value' => 0,
            'reference' => $reference,
            'description' => $description,
            'user_id' => $user->id,
        ]);
    }

    /**
     * Lock candidate stock quants for outbound or transfer operations in FEFO order.
     *
     * @return EloquentCollection<int, StockQuant>
     */
    private function lockCandidateQuants(
        int $productId,
        int $sourceLocationId,
        ?int $batchId = null,
        bool $allowExpired = false,
    ): EloquentCollection {
        return StockQuant::query()
            ->select('stock_quants.*')
            ->join('product_batches', 'product_batches.id', '=', 'stock_quants.product_batch_id')
            ->where('stock_quants.product_id', $productId)
            ->where('stock_quants.stock_location_id', $sourceLocationId)
            ->where('stock_quants.quantity', '>', 0)
            ->where('product_batches.is_active', true)
            ->when($batchId !== null, fn ($q) => $q->where('stock_quants.product_batch_id', $batchId))
            ->when(! $allowExpired, fn ($q) => $q->whereDate('product_batches.expiry_date', '>=', Carbon::today()))
            ->orderBy('product_batches.expiry_date', 'asc')
            ->orderBy('stock_quants.id', 'asc')
            ->lockForUpdate()
            ->get();
    }

    /**
     * Sync missing stock_quants for all active batches of a product (backward compatibility for factory/seeded batches).
     */
    private function syncMissingQuantsForProduct(int $productId, StockLocation $defaultWarehouse): void
    {
        $batches = ProductBatch::query()
            ->where('product_id', $productId)
            ->where('current_quantity', '>', 0)
            ->get();

        foreach ($batches as $batch) {
            $this->syncMissingQuantsForBatch($batch, $defaultWarehouse);
        }
    }

    /**
     * Ensure a batch with positive quantity has a quant record if none exists yet.
     */
    private function syncMissingQuantsForBatch(ProductBatch $batch, StockLocation $defaultWarehouse): void
    {
        if ($batch->current_quantity <= 0) {
            return;
        }

        $hasAnyQuant = StockQuant::query()
            ->where('product_batch_id', $batch->id)
            ->exists();

        if (! $hasAnyQuant) {
            StockQuant::query()->create([
                'stock_location_id' => $defaultWarehouse->id,
                'product_id' => $batch->product_id,
                'product_batch_id' => $batch->id,
                'quantity' => $batch->current_quantity,
            ]);
        }
    }

    /**
     * Keep product_batches.current_quantity synchronized as the sum of internal location quants.
     */
    private function syncBatchQuantityFromQuants(ProductBatch $batch): void
    {
        $totalInternal = (int) StockQuant::query()
            ->join('stock_locations', 'stock_locations.id', '=', 'stock_quants.stock_location_id')
            ->where('stock_quants.product_batch_id', $batch->id)
            ->where('stock_locations.usage', StockLocationUsage::Internal->value)
            ->sum('stock_quants.quantity');

        $batch->update(['current_quantity' => max(0, $totalInternal)]);
    }

    /**
     * @param  array<string, StockLocation>  $locations
     *
     * @throws ValidationException
     */
    private function resolveInternalLocation(?int $locationId, array $locations): StockLocation
    {
        if ($locationId === null) {
            return $locations[StockLocation::CODE_DEFAULT_WAREHOUSE];
        }

        /** @var StockLocation|null $location */
        $location = StockLocation::query()
            ->where('id', $locationId)
            ->where('usage', StockLocationUsage::Internal->value)
            ->where('is_active', true)
            ->first();

        if (! $location) {
            throw ValidationException::withMessages([
                'stock_location_id' => __('inventory.validation.invalid_internal_location'),
            ]);
        }

        return $location;
    }

    private function resolveLocationById(?int $locationId, StockLocation $fallback): StockLocation
    {
        if ($locationId === null) {
            return $fallback;
        }

        return StockLocation::query()->where('id', $locationId)->first() ?? $fallback;
    }

    private function resolveAdjustmentLocation(
        ProductBatch $batch,
        ?StockLocation $requested,
        StockLocation $defaultWarehouse,
    ): StockLocation {
        if ($requested !== null) {
            return $requested;
        }

        /** @var StockQuant|null $existingQuant */
        $existingQuant = StockQuant::query()
            ->where('product_batch_id', $batch->id)
            ->orderByDesc('quantity')
            ->first();

        if ($existingQuant !== null) {
            return $existingQuant->location;
        }

        return $defaultWarehouse;
    }

    private function generateReferenceNumber(StockMoveType $type): string
    {
        $prefix = $type->referencePrefix();
        $today = Carbon::today()->format('Ymd');
        $pattern = "{$prefix}/{$today}-%";

        $count = StockMovement::query()
            ->where('reference_number', 'like', $pattern)
            ->count() + 1;

        return sprintf('%s/%s-%04d', $prefix, $today, $count);
    }
}
