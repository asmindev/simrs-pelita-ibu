<?php

return [
    'batches' => [
        'created' => 'Product stock added successfully (quantity: :qty).',
        'default_reason' => 'Initial stock receipt for new batch.',
    ],
    'adjustments' => [
        'saved' => 'Physical stock adjustment saved successfully.',
    ],
    'moves' => [
        'created' => 'Stock movement :reference recorded successfully (:count movement lines).',
        'dispensing_reason' => 'Prescription dispensing #:number',
    ],
    'warehouses' => [
        'created' => 'Warehouse / stock location added successfully.',
        'updated' => 'Warehouse / stock location updated successfully.',
        'deactivated' => 'Warehouse / stock location deactivated successfully.',
        'errors' => [
            'default_cannot_deactivate' => 'The default warehouse cannot be deactivated. Set another default warehouse first.',
            'has_active_stock' => 'Location cannot be deactivated because it still holds active stock.',
        ],
    ],
    'validation' => [
        'reason_required' => 'Stock movement reason or note is required.',
        'unsupported_move_type' => 'Stock movement type is not supported for manual transactions.',
        'item_already_dispensed' => 'Medication item :name has already been dispensed.',
        'insufficient_stock' => 'Insufficient stock for :name (available: :available, required: :needed).',
        'negative_stock' => 'Product stock cannot be negative.',
        'adjust_reason_required' => 'Stock adjustment reason is required.',
        'invalid_return_quantity' => 'Invalid return quantity (maximum :max).',
        'return_reason_required' => 'Return reason is required.',
        'inbound_qty_positive' => 'Inbound stock quantity must be greater than 0.',
        'batch_not_found' => 'Product batch not found for the selected product.',
        'outbound_qty_positive' => 'Outbound stock quantity must be greater than 0.',
        'outbound_destination_external' => 'Outbound moves must target an external/loss location. Use Transfer for internal locations.',
        'outbound_insufficient_stock' => 'Insufficient stock at :location (available: :available, requested: :requested).',
        'transfer_qty_positive' => 'Transfer quantity must be greater than 0.',
        'transfer_same_location' => 'Destination location must differ from source location.',
        'transfer_insufficient_stock' => 'Insufficient stock at :location for transfer (available: :available, requested: :requested).',
        'new_quantity_non_negative' => 'New physical stock quantity cannot be negative.',
        'product_no_stock_history' => 'Product has no stock history to adjust. Use Add Stock first.',
        'invalid_internal_location' => 'Internal pharmacy location is invalid or inactive.',
    ],
];
