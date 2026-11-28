<?php

return [
    'encounters' => [
        'created' => 'Registration succeeded. Queue Number: :queue.',
        'cancelled' => 'Visit cancelled successfully.',
        'validation' => [
            'unit_no_access' => 'You do not have assignment access to register patients in this unit.',
            'duplicate_today' => 'The patient already has an active visit in this unit today. Confirm if you still want to register a new visit.',
            'card_number_required' => 'Card/insurance number is required for guarantor :guarantor.',
            'patient_required' => 'Patient is required.',
            'patient_invalid' => 'Patient is invalid, inactive, or has already been merged.',
            'unit_required' => 'Destination unit/clinic is required.',
            'unit_invalid' => 'Unit not found or currently inactive.',
            'guarantor_required' => 'Payment guarantor is required.',
            'guarantor_invalid' => 'Invalid guarantor.',
            'type_required' => 'Visit type is required.',
            'cancel_reason_required' => 'Visit cancellation reason is required.',
            'cancel_reason_min' => 'Cancellation reason must be at least 5 characters.',
            'cancel_reason_max' => 'Cancellation reason may not exceed 500 characters.',
        ],
    ],
    'queues' => [
        'called' => 'Queue number :queue has been called.',
        'served' => 'Service started for queue :queue.',
        'completed' => 'Service for queue :queue is completed.',
        'skipped' => 'Queue :queue skipped.',
    ],
];
