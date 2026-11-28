<?php

use App\Enums\AssessmentType;
use App\Enums\EncounterStatus;
use App\Enums\EncounterType;
use App\Enums\GuarantorType;
use App\Enums\PatientGender;
use App\Enums\ProductType;
use App\Enums\QueueStatus;
use App\Enums\RoleName;
use App\Enums\StockLocationUsage;
use App\Enums\StockMoveType;
use App\Enums\TariffCategory;
use App\Enums\UnitType;
use App\Models\Bed;
use App\Models\BreakGlassGrant;
use App\Models\Encounter;
use App\Models\Guarantor;
use App\Models\Invoice;
use App\Models\Patient;
use App\Models\Prescription;
use App\Models\StockLocation;
use App\Models\Unit;
use App\Models\User;
use Database\Seeders\PermissionSeeder;
use Database\Seeders\RoleSeeder;
use Database\Seeders\StockLocationSeeder;
use Illuminate\Support\Facades\App;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Role;

beforeEach(function () {
    $this->seed([PermissionSeeder::class, RoleSeeder::class]);
});

test('application defaults to indonesian locale when no cookie is present', function () {
    $this->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome/home/index')
            ->where('locale', 'id')
        );

    expect(app()->getLocale())->toBe('id');
});

test('application uses english locale when locale cookie is en', function () {
    $this->withUnencryptedCookie('locale', 'en')
        ->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('welcome/home/index')
            ->where('locale', 'en')
        );

    expect(app()->getLocale())->toBe('en');
});

test('unsupported locale cookie falls back to indonesian', function () {
    $this->withUnencryptedCookie('locale', 'fr')
        ->get(route('home'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'id')
        );

    expect(app()->getLocale())->toBe('id');
});

test('validation and flash messages follow the active locale', function () {
    $admin = User::factory()->create();
    $admin->assignRole(RoleName::Admin->value);

    $this->actingAs($admin)
        ->post(route('settings.update'), [
            'app_name' => '',
            'hospital_name' => '',
        ])
        ->assertSessionHasErrors([
            'app_name' => 'nama aplikasi wajib diisi.',
        ]);

    $this->actingAs($admin)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('settings.update'), [
            'app_name' => '',
            'hospital_name' => '',
        ])
        ->assertSessionHasErrors([
            'app_name' => 'The application name field is required.',
        ]);

    $this->actingAs($admin)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('settings.update'), [
            'app_name' => 'SIMRS International',
            'hospital_name' => 'Pelita Ibu Hospital',
        ])
        ->assertSessionHas('success', __('settings.updated', [], 'en'));
});

test('authentication errors follow the active locale', function () {
    $user = User::factory()->create();

    $this->post(route('login.store'), [
        'email' => $user->email,
        'password' => 'wrong-password',
    ])->assertSessionHasErrors([
        'email' => __('auth.failed', [], 'id'),
    ]);

    $this->withUnencryptedCookie('locale', 'en')
        ->post(route('login.store'), [
            'email' => $user->email,
            'password' => 'wrong-password',
        ])->assertSessionHasErrors([
            'email' => __('auth.failed', [], 'en'),
        ]);
});

test('domain enums return localized labels for id and en', function () {
    App::setLocale('id');
    expect(UnitType::Emergency->label())->toBe('Gawat Darurat')
        ->and(EncounterStatus::InConsultation->label())->toBe('Sedang Dilayani')
        ->and(EncounterType::Outpatient->label())->toBe('Rawat Jalan')
        ->and(GuarantorType::Insurance->label())->toBe('Asuransi Swasta')
        ->and(PatientGender::Male->label())->toBe('Laki-laki')
        ->and(ProductType::Drug->label())->toBe('Obat')
        ->and(QueueStatus::Waiting->label())->toBe('Menunggu')
        ->and(StockLocationUsage::Internal->label())->toBe('Lokasi Internal')
        ->and(StockMoveType::Transfer->label())->toBe('Transfer Lokasi')
        ->and(TariffCategory::Procedure->label())->toBe('Tindakan Medis');

    App::setLocale('en');
    expect(UnitType::Emergency->label())->toBe('Emergency')
        ->and(EncounterStatus::InConsultation->label())->toBe('In Consultation')
        ->and(EncounterType::Outpatient->label())->toBe('Outpatient')
        ->and(GuarantorType::Insurance->label())->toBe('Private Insurance')
        ->and(PatientGender::Male->label())->toBe('Male')
        ->and(ProductType::Drug->label())->toBe('Medication')
        ->and(QueueStatus::Waiting->label())->toBe('Waiting')
        ->and(StockLocationUsage::Internal->label())->toBe('Internal Location')
        ->and(StockMoveType::Transfer->label())->toBe('Location Transfer')
        ->and(TariffCategory::Procedure->label())->toBe('Medical Procedure');
});

test('master data and registration flash and validation messages follow active locale', function () {
    $admin = User::factory()->create();
    $admin->assignRole(RoleName::Admin->value);

    // Master Data Unit flash in Indonesian & English
    $this->actingAs($admin)
        ->post(route('master-data.units.store'), [
            'code' => 'LOC-ID',
            'name' => 'Poli Uji ID',
            'type' => UnitType::Outpatient->value,
            'is_active' => true,
        ])
        ->assertSessionHas('success', __('master_data.units.created', [], 'id'));

    $this->actingAs($admin)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('master-data.units.store'), [
            'code' => 'LOC-EN',
            'name' => 'Poli Uji EN',
            'type' => UnitType::Outpatient->value,
            'is_active' => true,
        ])
        ->assertSessionHas('success', __('master_data.units.created', [], 'en'));

    // Registration validation & creation flash in English
    $registrar = User::factory()->create();
    $registrar->assignRole(RoleName::Registration->value);

    $unit = Unit::factory()->create(['type' => UnitType::Outpatient]);
    $patient = Patient::factory()->create();
    $guarantor = Guarantor::factory()->create(['type' => GuarantorType::General]);

    $this->actingAs($registrar)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('registration.visits.store'), [
            'patient_id' => '',
            'unit_id' => $unit->id,
            'guarantor_id' => $guarantor->id,
            'type' => EncounterType::Outpatient->value,
        ])
        ->assertSessionHasErrors([
            'patient_id' => __('registration.encounters.validation.patient_required', [], 'en'),
        ]);

    $response = $this->actingAs($registrar)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('registration.visits.store'), [
            'patient_id' => $patient->id,
            'unit_id' => $unit->id,
            'guarantor_id' => $guarantor->id,
            'type' => EncounterType::Outpatient->value,
        ]);

    $response->assertRedirect();
    expect(session('success'))->toStartWith('Registration succeeded. Queue Number:');
});

test('dashboard action feed and bed occupancy labels follow active locale', function () {
    $superAdmin = User::factory()->create();
    $superAdmin->assignRole(RoleName::SuperAdmin->value);

    $unit = Unit::factory()->create(['type' => UnitType::Outpatient]);
    $patient = Patient::factory()->create();
    $guarantor = Guarantor::factory()->create(['type' => GuarantorType::General]);

    $this->actingAs($superAdmin)
        ->post(route('registration.visits.store'), [
            'patient_id' => $patient->id,
            'unit_id' => $unit->id,
            'guarantor_id' => $guarantor->id,
            'type' => EncounterType::Outpatient->value,
        ])
        ->assertRedirect();

    $this->actingAs($superAdmin)
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'id')
            ->where('actionFeed.0.status_label', 'Menunggu')
            ->where('actionFeed.0.action_label', 'Buka EMR')
            ->where('unitQueueSummaries.0.doctor_name', 'Dokter Jaga')
        );

    $this->actingAs($superAdmin)
        ->withUnencryptedCookie('locale', 'en')
        ->get(route('dashboard'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->where('locale', 'en')
            ->where('actionFeed.0.status_label', 'Waiting')
            ->where('actionFeed.0.action_label', 'Open EMR')
            ->where('unitQueueSummaries.0.doctor_name', 'On-Duty Doctor')
        );
});

test('medical record, inpatient, and diagnostics messages follow active locale', function () {
    $doctor = User::factory()->create();
    $doctor->assignRole(RoleName::Doctor->value);

    $nurse = User::factory()->create();
    $nurse->assignRole(RoleName::Nurse->value);

    $superAdmin = User::factory()->create();
    $superAdmin->assignRole(RoleName::SuperAdmin->value);

    $encounter = Encounter::factory()->create([
        'status' => EncounterStatus::Arrived,
    ]);

    // Medical Record assessment creation flash in Indonesian & English
    $this->actingAs($doctor)
        ->post(route('medical-record.encounters.assessments.store', $encounter), [
            'type' => AssessmentType::Soap->value,
            'subjective' => 'Keluhan awal',
        ])
        ->assertRedirect()
        ->assertSessionHas('success', __('medical_record.assessments.created', [], 'id'));

    $encounterEn = Encounter::factory()->create([
        'status' => EncounterStatus::Arrived,
    ]);

    $this->actingAs($doctor)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('medical-record.encounters.assessments.store', $encounterEn), [
            'type' => AssessmentType::Soap->value,
            'subjective' => 'Initial complaint',
        ])
        ->assertRedirect()
        ->assertSessionHas('success', __('medical_record.assessments.created', [], 'en'));

    // Inpatient bed creation flash in Indonesian & English
    $this->actingAs($nurse)
        ->withUnencryptedCookie('locale', 'id')
        ->post(route('inpatient.beds.store'), [
            'room_name' => 'Bangsal Uji ID',
            'bed_number' => 'ID-01',
            'class' => 'class_1',
            'daily_rate' => 300000,
        ])
        ->assertRedirect()
        ->assertSessionHas('success', __('inpatient.beds.created', [
            'bed' => 'ID-01',
            'room' => 'Bangsal Uji ID',
        ], 'id'));

    $this->actingAs($nurse)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('inpatient.beds.store'), [
            'room_name' => 'Test Ward EN',
            'bed_number' => 'EN-01',
            'class' => 'class_1',
            'daily_rate' => 300000,
        ])
        ->assertRedirect()
        ->assertSessionHas('success', __('inpatient.beds.created', [
            'bed' => 'EN-01',
            'room' => 'Test Ward EN',
        ], 'en'));

    // Diagnostics order creation flash & validation in English
    $this->actingAs($superAdmin)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('diagnostics.orders.store'), [
            'encounter_id' => $encounterEn->id,
            'type' => 'laboratory',
            'items' => [['test_name' => 'Complete Blood Count']],
        ])
        ->assertRedirect();

    expect(session('success'))->toStartWith('Diagnostic order ORD-');

    $bed = Bed::factory()->create(['status' => 'occupied']);
    expect($bed->status)->toBe('occupied');
});

test('pharmacy, inventory, and cashier messages follow active locale', function () {
    $this->seed([StockLocationSeeder::class]);

    $pharmacist = User::factory()->create();
    $pharmacist->assignRole(RoleName::Pharmacist->value);

    $cashier = User::factory()->create();
    $cashier->assignRole(RoleName::Cashier->value);

    $superAdmin = User::factory()->create();
    $superAdmin->assignRole(RoleName::SuperAdmin->value);

    $rxId = Prescription::factory()->create(['status' => 'submitted']);
    $rxEn = Prescription::factory()->create(['status' => 'submitted']);
    $finishedEncounter = Encounter::factory()->create(['status' => EncounterStatus::Finished]);

    // Indonesian requests first
    $this->actingAs($pharmacist)
        ->post(route('pharmacy.prescriptions.verify', $rxId->id))
        ->assertRedirect()
        ->assertSessionHas('success', __('pharmacy.prescriptions.verified', [], 'id'));

    $this->actingAs($superAdmin)
        ->post(route('pharmacy.prescriptions.store'), [
            'encounter_id' => $finishedEncounter->id,
            'items' => [['product_id' => 999999, 'dosage' => '500mg', 'frequency' => '3x1', 'quantity' => 1]],
        ])
        ->assertSessionHasErrors([
            'encounter_id' => __('pharmacy.prescriptions.validation.encounter_not_active', [], 'id'),
        ]);

    $this->actingAs($pharmacist)
        ->post(route('inventory.warehouses.store'), [
            'code' => 'WH/TEST-ID',
            'name' => 'Depo Uji ID',
            'usage' => StockLocationUsage::Internal->value,
            'is_active' => true,
        ])
        ->assertRedirect()
        ->assertSessionHas('success', __('inventory.warehouses.created', [], 'id'));

    $defaultWarehouse = StockLocation::where('code', StockLocation::CODE_DEFAULT_WAREHOUSE)->firstOrFail();
    $this->actingAs($pharmacist)
        ->delete(route('inventory.warehouses.destroy', $defaultWarehouse->id))
        ->assertRedirect()
        ->assertSessionHas('error', __('inventory.warehouses.errors.default_cannot_deactivate', [], 'id'));

    $invoiceId = Invoice::factory()->create(['status' => 'draft', 'paid_amount' => 0]);
    $this->actingAs($cashier)
        ->post(route('cashier.invoices.finalize', $invoiceId->id))
        ->assertRedirect()
        ->assertSessionHas('success', __('cashier.invoices.finalized', [
            'number' => $invoiceId->invoice_number,
        ], 'id'));

    $partialInvoice = Invoice::factory()->create([
        'status' => 'finalized',
        'total_amount' => 100000,
        'paid_amount' => 0,
    ]);
    $this->actingAs($cashier)
        ->post(route('cashier.invoices.payments.store', $partialInvoice->id), [
            'method' => 'qris',
            'amount' => 150000,
        ])
        ->assertSessionHasErrors([
            'amount' => __('cashier.validation.non_cash_exceeds_balance', ['balance' => '100.000'], 'id'),
        ]);

    // English requests with locale=en cookie
    $this->actingAs($pharmacist)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('pharmacy.prescriptions.verify', $rxEn->id))
        ->assertRedirect()
        ->assertSessionHas('success', __('pharmacy.prescriptions.verified', [], 'en'));

    $this->actingAs($superAdmin)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('pharmacy.prescriptions.store'), [
            'encounter_id' => $finishedEncounter->id,
            'items' => [['product_id' => 999999, 'dosage' => '500mg', 'frequency' => '3x1', 'quantity' => 1]],
        ])
        ->assertSessionHasErrors([
            'encounter_id' => __('pharmacy.prescriptions.validation.encounter_not_active', [], 'en'),
        ]);

    $this->actingAs($pharmacist)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('inventory.warehouses.store'), [
            'code' => 'WH/TEST-EN',
            'name' => 'Test Depot EN',
            'usage' => StockLocationUsage::Internal->value,
            'is_active' => true,
        ])
        ->assertRedirect()
        ->assertSessionHas('success', __('inventory.warehouses.created', [], 'en'));

    $this->actingAs($pharmacist)
        ->withUnencryptedCookie('locale', 'en')
        ->delete(route('inventory.warehouses.destroy', $defaultWarehouse->id))
        ->assertRedirect()
        ->assertSessionHas('error', __('inventory.warehouses.errors.default_cannot_deactivate', [], 'en'));

    $invoiceEn = Invoice::factory()->create(['status' => 'draft', 'paid_amount' => 0]);
    $this->actingAs($cashier)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('cashier.invoices.finalize', $invoiceEn->id))
        ->assertRedirect()
        ->assertSessionHas('success', __('cashier.invoices.finalized', [
            'number' => $invoiceEn->invoice_number,
        ], 'en'));

    $this->actingAs($cashier)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('cashier.invoices.payments.store', $partialInvoice->id), [
            'method' => 'qris',
            'amount' => 150000,
        ])
        ->assertSessionHasErrors([
            'amount' => __('cashier.validation.non_cash_exceeds_balance', ['balance' => '100.000'], 'en'),
        ]);
});

test('rbac and audit messages and labels follow active locale', function () {
    $this->seed([PermissionSeeder::class, RoleSeeder::class]);

    $admin = User::factory()->create();
    $admin->assignRole(RoleName::SuperAdmin->value);

    $auditor = User::factory()->create();
    $auditor->assignRole(RoleName::Auditor->value);

    $patient = Patient::factory()->create();
    $superAdminRole = Role::findByName(RoleName::SuperAdmin->value, 'web');

    $grantId = BreakGlassGrant::create([
        'user_id' => $auditor->id,
        'patient_id' => $patient->id,
        'reason' => 'Emergency review',
        'granted_at' => now(),
        'expires_at' => now()->addHour(),
    ]);

    $grantEn = BreakGlassGrant::create([
        'user_id' => $auditor->id,
        'patient_id' => $patient->id,
        'reason' => 'Emergency review EN',
        'granted_at' => now(),
        'expires_at' => now()->addHour(),
    ]);

    // Default Indonesian locale
    $this->actingAs($auditor)
        ->get(route('audit.logs.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('audit/log/list/index')
            ->where('locale', 'id')
        );

    $this->actingAs($auditor)
        ->get(route('audit.patient-access.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('audit/patient-access/list/index')
            ->where('locale', 'id')
        );

    $this->actingAs($admin)
        ->get(route('rbac.roles.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('rbac/role/list/index')
            ->where('locale', 'id')
            ->has('groupedPermissions')
        );

    $this->actingAs($admin)
        ->post(route('rbac.roles.store'), [
            'name' => 'locale-role-id',
        ])
        ->assertSessionHas('success', __('rbac.roles.created', ['name' => 'locale-role-id'], 'id'));

    $this->actingAs($admin)
        ->put(route('rbac.roles.update', $superAdminRole->id), [
            'name' => 'renamed-super-admin',
        ])
        ->assertSessionHas('error', __('rbac.roles.errors.super_admin_rename', [], 'id'));

    $this->actingAs($admin)
        ->post(route('rbac.users.store'), [
            'name' => 'User Locale ID',
            'email' => 'locale-id@example.com',
            'password' => 'password123',
        ])
        ->assertSessionHas('success', __('rbac.users.created', [], 'id'));

    $this->actingAs($auditor)
        ->post(route('rbac.break-glass.review', $grantId->id), [
            'review_notes' => 'Disetujui saat audit',
        ])
        ->assertSessionHas('success', __('rbac.break_glass.reviewed', [], 'id'));

    // English locale via cookie
    $this->actingAs($auditor)
        ->withUnencryptedCookie('locale', 'en')
        ->get(route('audit.logs.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('audit/log/list/index')
            ->where('locale', 'en')
        );

    $this->actingAs($auditor)
        ->withUnencryptedCookie('locale', 'en')
        ->get(route('audit.patient-access.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('audit/patient-access/list/index')
            ->where('locale', 'en')
        );

    $this->actingAs($admin)
        ->withUnencryptedCookie('locale', 'en')
        ->get(route('rbac.roles.index'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('rbac/role/list/index')
            ->where('locale', 'en')
            ->has('groupedPermissions')
        );

    $this->actingAs($admin)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('rbac.roles.store'), [
            'name' => 'locale-role-en',
        ])
        ->assertSessionHas('success', __('rbac.roles.created', ['name' => 'locale-role-en'], 'en'));

    $this->actingAs($admin)
        ->withUnencryptedCookie('locale', 'en')
        ->put(route('rbac.roles.update', $superAdminRole->id), [
            'name' => 'renamed-super-admin-en',
        ])
        ->assertSessionHas('error', __('rbac.roles.errors.super_admin_rename', [], 'en'));

    $this->actingAs($admin)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('rbac.users.store'), [
            'name' => 'User Locale EN',
            'email' => 'locale-en@example.com',
            'password' => 'password123',
        ])
        ->assertSessionHas('success', __('rbac.users.created', [], 'en'));

    $this->actingAs($auditor)
        ->withUnencryptedCookie('locale', 'en')
        ->post(route('rbac.break-glass.review', $grantEn->id), [
            'review_notes' => 'Approved during audit',
        ])
        ->assertSessionHas('success', __('rbac.break_glass.reviewed', [], 'en'));
});
