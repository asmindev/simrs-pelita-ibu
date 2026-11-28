<?php

namespace App\Enums;

enum AssessmentType: string
{
    case Initial = 'initial';
    case Soap = 'soap';
    case Triage = 'triage';
    case Nursing = 'nursing';

    public function label(): string
    {
        return match ($this) {
            self::Initial => __('enums.assessment_type.initial'),
            self::Soap => __('enums.assessment_type.soap'),
            self::Triage => __('enums.assessment_type.triage'),
            self::Nursing => __('enums.assessment_type.nursing'),
        };
    }
}
