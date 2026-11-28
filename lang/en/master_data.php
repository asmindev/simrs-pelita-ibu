<?php

return [
    'patients' => [
        'created' => 'Patient created successfully.',
        'updated' => 'Patient updated successfully.',
        'deactivated' => 'Patient deactivated.',
        'merged' => 'Medical record :source has been merged into :target.',
        'validation' => [
            'source_already_merged' => 'The source medical record has already been merged into another record.',
            'target_same_as_source' => 'The target patient cannot be the same as the source patient.',
            'target_invalid' => 'The target patient was not found, is inactive, or has already been merged.',
            'reason_required' => 'Merge reason is required.',
            'reason_max' => 'Merge reason may not exceed 500 characters.',
        ],
    ],
    'doctors' => [
        'created' => 'Doctor created successfully.',
        'updated' => 'Doctor updated successfully.',
        'deactivated' => 'Doctor deactivated.',
        'schedule_created' => 'Practice schedule added successfully.',
        'schedule_deleted' => 'Practice schedule deleted.',
        'schedule_overlap' => 'The schedule overlaps with an existing doctor schedule on the same day.',
    ],
    'units' => [
        'created' => 'Unit created successfully.',
        'updated' => 'Unit updated successfully.',
        'deactivated' => 'Unit deactivated.',
    ],
    'guarantors' => [
        'created' => 'Guarantor created successfully.',
        'updated' => 'Guarantor updated successfully.',
        'deleted' => 'Guarantor deleted successfully.',
    ],
    'tariffs' => [
        'created' => 'Tariff created successfully.',
        'updated' => 'Tariff updated successfully.',
        'deleted' => 'Tariff deleted successfully.',
    ],
    'products' => [
        'created' => 'Product created successfully.',
        'updated' => 'Product updated successfully.',
        'deleted' => 'Product deleted successfully.',
    ],
    'product_categories' => [
        'created' => 'Product category added successfully.',
        'updated' => 'Product category updated successfully.',
        'has_products' => 'Category cannot be deleted because it still has associated products.',
        'deleted' => 'Product category deleted successfully.',
    ],
];
