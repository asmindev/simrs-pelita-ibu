<?php

namespace App\Enums;

enum ProductType: string
{
    case Drug = 'drug';
    case MedicalSupply = 'medical_supply';
    case Reagent = 'reagent';
    case General = 'general';

    public function label(): string
    {
        return match ($this) {
            self::Drug => __('enums.product_type.drug'),
            self::MedicalSupply => __('enums.product_type.medical_supply'),
            self::Reagent => __('enums.product_type.reagent'),
            self::General => __('enums.product_type.general'),
        };
    }
}
