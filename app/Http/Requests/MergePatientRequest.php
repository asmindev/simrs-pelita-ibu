<?php

namespace App\Http\Requests;

use App\Models\Patient;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class MergePatientRequest extends FormRequest
{
    public function authorize(): bool
    {
        $patient = $this->route('patient');

        return $patient instanceof Patient
            && ($this->user()?->can('merge', $patient) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $sourcePatient = $this->route('patient');
        $sourceId = $sourcePatient instanceof Patient ? $sourcePatient->id : null;

        return [
            'target_patient_id' => [
                'required',
                'integer',
                Rule::notIn([$sourceId]),
                Rule::exists(Patient::class, 'id')->where(function ($query): void {
                    $query->where('is_active', true)
                        ->whereNull('merged_to_patient_id');
                }),
            ],
            'reason' => ['required', 'string', 'max:500'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            $sourcePatient = $this->route('patient');

            if ($sourcePatient instanceof Patient && $sourcePatient->merged_to_patient_id !== null) {
                $validator->errors()->add(
                    'target_patient_id',
                    __('master_data.patients.validation.source_already_merged')
                );
            }
        });
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'target_patient_id.not_in' => __('master_data.patients.validation.target_same_as_source'),
            'target_patient_id.exists' => __('master_data.patients.validation.target_invalid'),
            'reason.required' => __('master_data.patients.validation.reason_required'),
            'reason.max' => __('master_data.patients.validation.reason_max'),
        ];
    }

    /**
     * @return array<string, string>
     */
    public function attributes(): array
    {
        return [
            'target_patient_id' => __('validation.attributes.target_patient_id'),
            'reason' => __('validation.attributes.reason'),
        ];
    }
}
