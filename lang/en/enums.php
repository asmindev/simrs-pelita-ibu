<?php

return [
    'assessment_type' => [
        'initial' => 'Initial Assessment',
        'soap' => 'SOAP / Progress Note',
        'triage' => 'ED Triage',
        'nursing' => 'Nursing Assessment',
    ],
    'clinical_report_type' => [
        'surgery' => 'Surgery / Procedure Report',
        'birth' => 'Birth Report',
        'death' => 'Death Report',
    ],
    'diagnosis_type' => [
        'primary' => 'Primary Diagnosis',
        'secondary' => 'Secondary Diagnosis',
    ],
    'encounter_status' => [
        'arrived' => 'Waiting',
        'in_consultation' => 'In Consultation',
        'finished' => 'Finished',
        'cancelled' => 'Cancelled',
    ],
    'encounter_type' => [
        'outpatient' => 'Outpatient',
        'emergency' => 'Emergency',
    ],
    'guarantor_type' => [
        'bpjs' => 'BPJS Kesehatan',
        'general' => 'General / Self-Pay',
        'insurance' => 'Private Insurance',
        'company' => 'Corporate',
    ],
    'patient_gender' => [
        'male' => 'Male',
        'female' => 'Female',
    ],
    'product_type' => [
        'drug' => 'Medication',
        'medical_supply' => 'Medical Supplies',
        'reagent' => 'Reagents & Diagnostics',
        'general' => 'General Product',
    ],
    'queue_status' => [
        'waiting' => 'Waiting',
        'calling' => 'Calling',
        'serving' => 'Serving',
        'completed' => 'Completed',
        'skipped' => 'Skipped',
        'cancelled' => 'Cancelled',
    ],
    'sensitive_category' => [
        'psychiatry' => 'Psychiatry / Mental Health',
        'hiv' => 'HIV / STI',
        'substance_use' => 'Substance Use',
    ],
    'stock_location_usage' => [
        'internal' => 'Internal Location',
        'supplier' => 'Supplier / Vendor',
        'customer' => 'Patient / Customer',
        'inventory' => 'Adjustment / Loss',
    ],
    'stock_move_type' => [
        'in' => 'Stock Receipt',
        'out' => 'Stock Issue',
        'transfer' => 'Location Transfer',
        'dispensing' => 'Prescription Dispensing',
        'adjustment' => 'Adjustment',
        'opname' => 'Stock Opname',
        'return' => 'Patient Return',
    ],
    'tariff_category' => [
        'consultation' => 'Consultation',
        'procedure' => 'Medical Procedure',
        'laboratory' => 'Laboratory',
        'radiology' => 'Radiology',
        'administration' => 'Administration',
        'other' => 'Other',
    ],
    'unit_type' => [
        'outpatient' => 'Outpatient',
        'inpatient' => 'Inpatient',
        'emergency' => 'Emergency',
        'laboratory' => 'Laboratory',
        'radiology' => 'Radiology',
        'pharmacy' => 'Pharmacy',
        'other' => 'Other',
    ],
];
