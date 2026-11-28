<?php

namespace App\Enums;

enum SensitiveCategory: string
{
    case Psychiatry = 'psychiatry';
    case Hiv = 'hiv';
    case SubstanceUse = 'substance_use';

    public function label(): string
    {
        return match ($this) {
            self::Psychiatry => __('enums.sensitive_category.psychiatry'),
            self::Hiv => __('enums.sensitive_category.hiv'),
            self::SubstanceUse => __('enums.sensitive_category.substance_use'),
        };
    }
}
