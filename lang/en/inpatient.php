<?php

return [
    'admissions' => [
        'created' => 'Patient admitted to Bed :bed successfully.',
        'transferred' => 'Patient transferred to Bed :bed (:room) successfully.',
        'discharged' => 'Patient :name discharged successfully.',
        'daily_note_created' => 'Daily inpatient progress note added successfully.',
        'initial_bed_reason' => 'Initial inpatient admission',
        'validation' => [
            'bed_unavailable' => 'Bed :bed is currently occupied or unavailable.',
            'only_active_transfer' => 'Only active inpatients can be transferred to another bed.',
            'target_bed_unavailable' => 'Target bed :bed is unavailable.',
            'already_discharged' => 'Patient has already been discharged.',
        ],
    ],
    'beds' => [
        'created' => 'Bed :bed in :room registered successfully.',
    ],
];
