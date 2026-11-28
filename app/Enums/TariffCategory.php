<?php

namespace App\Enums;

enum TariffCategory: string
{
    case Consultation = 'consultation';
    case Procedure = 'procedure';
    case Laboratory = 'laboratory';
    case Radiology = 'radiology';
    case Administration = 'administration';
    case Other = 'other';

    public function label(): string
    {
        return match ($this) {
            self::Consultation => __('enums.tariff_category.consultation'),
            self::Procedure => __('enums.tariff_category.procedure'),
            self::Laboratory => __('enums.tariff_category.laboratory'),
            self::Radiology => __('enums.tariff_category.radiology'),
            self::Administration => __('enums.tariff_category.administration'),
            self::Other => __('enums.tariff_category.other'),
        };
    }
}
