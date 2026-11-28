<?php

namespace App\Enums;

enum EncounterType: string
{
    case Outpatient = 'outpatient';
    case Emergency = 'emergency';

    public function label(): string
    {
        return match ($this) {
            self::Outpatient => __('enums.encounter_type.outpatient'),
            self::Emergency => __('enums.encounter_type.emergency'),
        };
    }
}
