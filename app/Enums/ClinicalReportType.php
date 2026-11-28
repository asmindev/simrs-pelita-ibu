<?php

namespace App\Enums;

enum ClinicalReportType: string
{
    case Surgery = 'surgery';
    case Birth = 'birth';
    case Death = 'death';

    public function label(): string
    {
        return match ($this) {
            self::Surgery => __('enums.clinical_report_type.surgery'),
            self::Birth => __('enums.clinical_report_type.birth'),
            self::Death => __('enums.clinical_report_type.death'),
        };
    }
}
