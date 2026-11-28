<?php

namespace App\Enums;

enum DiagnosisType: string
{
    case Primary = 'primary';
    case Secondary = 'secondary';

    public function label(): string
    {
        return match ($this) {
            self::Primary => __('enums.diagnosis_type.primary'),
            self::Secondary => __('enums.diagnosis_type.secondary'),
        };
    }
}
