<?php

namespace App\Enums;

enum PatientGender: string
{
    case Male = 'male';
    case Female = 'female';

    public function label(): string
    {
        return match ($this) {
            self::Male => __('enums.patient_gender.male'),
            self::Female => __('enums.patient_gender.female'),
        };
    }
}
