<?php

namespace App\Enums;

enum GuarantorType: string
{
    case Bpjs = 'bpjs';
    case General = 'general';
    case Insurance = 'insurance';
    case Company = 'company';

    public function label(): string
    {
        return match ($this) {
            self::Bpjs => __('enums.guarantor_type.bpjs'),
            self::General => __('enums.guarantor_type.general'),
            self::Insurance => __('enums.guarantor_type.insurance'),
            self::Company => __('enums.guarantor_type.company'),
        };
    }
}
