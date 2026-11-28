<?php

return [
    'assessments' => [
        'created' => 'Clinical assessment saved successfully.',
        'updated' => 'Clinical assessment updated successfully.',
        'finalized' => 'Clinical assessment finalized and locked.',
        'addendum_created' => 'Medical record addendum added successfully.',
        'validation' => [
            'stale_conflict' => 'This medical note was modified by another user. Please refresh the page to view the latest changes.',
            'invalid_version_format' => 'Invalid update timestamp format.',
            'version_required_update' => 'Record version timestamp is required to prevent edit conflicts.',
            'version_required_finalize' => 'Record version timestamp is required for finalization.',
            'type_required' => 'Clinical assessment type is required.',
            'triage_invalid' => 'Invalid triage level (allowed: green, yellow, red, black).',
            'addendum_reason_required' => 'Addendum reason is required.',
            'addendum_reason_max' => 'Addendum reason may not exceed 255 characters.',
            'addendum_content_required' => 'Addendum content is required.',
        ],
    ],
    'diagnoses' => [
        'created' => 'ICD-10 diagnosis recorded successfully.',
        'deleted' => 'Diagnosis deleted successfully.',
        'unauthorized' => 'You are not authorized to manage diagnosis data.',
        'validation' => [
            'icd10_code_required' => 'ICD-10 code is required.',
            'icd10_name_required' => 'ICD-10 diagnosis name is required.',
            'type_required' => 'Diagnosis type (primary/secondary) is required.',
        ],
    ],
    'procedures' => [
        'created' => 'Medical procedure recorded successfully.',
        'deleted' => 'Medical procedure deleted successfully.',
        'unauthorized' => 'You are not authorized to manage medical procedure data.',
        'validation' => [
            'name_required' => 'Procedure name is required.',
            'performed_by_exists' => 'Selected performing doctor is invalid.',
        ],
    ],
    'sensitive_notes' => [
        'created' => 'Confidential/sensitive clinical note saved successfully.',
        'validation' => [
            'category_required' => 'Confidential note category is required.',
            'content_required' => 'Confidential note content is required.',
        ],
    ],
    'reports' => [
        'created' => 'Clinical report published successfully.',
        'unauthorized_create' => 'You are not authorized to create clinical reports.',
        'validation' => [
            'type_required' => 'Clinical report type is required.',
            'title_required' => 'Clinical report title is required.',
            'content_required' => 'Clinical report content is required.',
        ],
    ],
    'encounters' => [
        'completed' => 'Consultation :number has been completed.',
        'already_completed' => 'This encounter is already finished or cancelled.',
    ],
    'history' => [
        'unauthorized' => 'You do not have permission to view this patient\'s medical record history.',
    ],
    'unit_restricted' => 'Unit access is restricted.',
];
