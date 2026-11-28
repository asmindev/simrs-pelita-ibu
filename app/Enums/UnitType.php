<?php

namespace App\Enums;

enum UnitType: string
{
    case Outpatient = 'outpatient';
    case Inpatient = 'inpatient';
    case Emergency = 'emergency';
    case Laboratory = 'laboratory';
    case Radiology = 'radiology';
    case Pharmacy = 'pharmacy';
    case Other = 'other';

    public function label(): string
    {
        return match ($this) {
            self::Outpatient => __('enums.unit_type.outpatient'),
            self::Inpatient => __('enums.unit_type.inpatient'),
            self::Emergency => __('enums.unit_type.emergency'),
            self::Laboratory => __('enums.unit_type.laboratory'),
            self::Radiology => __('enums.unit_type.radiology'),
            self::Pharmacy => __('enums.unit_type.pharmacy'),
            self::Other => __('enums.unit_type.other'),
        };
    }
}
