<?php

return [
    'prescriptions' => [
        'created' => 'Prescription :number created successfully.',
        'verified' => 'Prescription reviewed and verified successfully.',
        'dispensed' => 'Medication dispensed successfully and FEFO stock deducted automatically.',
        'cancelled' => 'Prescription cancelled successfully.',
        'returned' => 'Medication return recorded and batch stock restored.',
        'default_verification_notes' => 'Prescription reviewed by pharmacist.',
        'validation' => [
            'encounter_not_active' => 'E-prescriptions can only be created for patient visits currently in consultation.',
            'verify_cancelled' => 'A cancelled prescription cannot be verified.',
            'verify_dispensed' => 'This prescription has already been dispensed.',
            'dispense_cancelled' => 'A cancelled prescription cannot be dispensed.',
            'dispense_dispensed' => 'This prescription has already been dispensed.',
            'cancel_dispensed' => 'A dispensed prescription cannot be cancelled directly. Use the medication return flow.',
            'cancel_reason_required' => 'A cancellation reason is required.',
        ],
    ],
];
