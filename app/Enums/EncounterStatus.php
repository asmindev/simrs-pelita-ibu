<?php

namespace App\Enums;

enum EncounterStatus: string
{
    case Arrived = 'arrived';
    case InConsultation = 'in_consultation';
    case Finished = 'finished';
    case Cancelled = 'cancelled';

    public function label(): string
    {
        return match ($this) {
            self::Arrived => __('enums.encounter_status.arrived'),
            self::InConsultation => __('enums.encounter_status.in_consultation'),
            self::Finished => __('enums.encounter_status.finished'),
            self::Cancelled => __('enums.encounter_status.cancelled'),
        };
    }
}
