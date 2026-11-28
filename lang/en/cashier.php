<?php

return [
    'invoices' => [
        'created' => 'Invoice :number created successfully.',
        'finalized' => 'Invoice :number finalized successfully.',
        'voided' => 'Invoice :number voided successfully.',
        'notes' => [
            'encounter_billing' => 'Service billing for visit :number',
        ],
        'items' => [
            'procedure_prefix' => 'Procedure: :name',
            'performed_by' => 'By: :name',
            'prescription_ref' => 'Prescription :number',
        ],
    ],
    'payments' => [
        'recorded' => 'Payment :number recorded successfully.',
        'change_suffix' => ' Change: Rp :amount',
        'refund_processed' => 'Refund :number of Rp :amount processed successfully.',
    ],
    'validation' => [
        'voided_cannot_finalize' => 'A voided invoice cannot be finalized.',
        'void_requires_refund' => 'An invoice with recorded payments must be refunded before voiding.',
        'voided_cannot_pay' => 'Payments cannot be processed for a voided invoice.',
        'already_paid' => 'This invoice has already been paid in full.',
        'amount_positive' => 'Payment amount must be greater than 0.',
        'non_cash_exceeds_balance' => 'Non-cash payment cannot exceed the remaining balance (Rp :balance).',
        'voided_cannot_refund' => 'Refunds cannot be processed for a voided invoice.',
        'refund_amount_positive' => 'Refund amount must be greater than 0.',
        'refund_exceeds_paid' => 'Refund amount exceeds the total paid amount (Rp :paid).',
    ],
];
