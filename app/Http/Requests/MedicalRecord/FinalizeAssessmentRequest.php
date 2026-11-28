<?php

namespace App\Http\Requests\MedicalRecord;

use App\Models\Assessment;
use Carbon\Carbon;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Validator;

class FinalizeAssessmentRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Assessment|null $assessment */
        $assessment = $this->route('assessment');

        return $assessment ? $this->user()?->can('finalize', $assessment) ?? false : false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'last_updated_at' => ['required', 'string'],
        ];
    }

    public function withValidator(Validator $validator): void
    {
        $validator->after(function (Validator $validator): void {
            /** @var Assessment|null $assessment */
            $assessment = $this->route('assessment');
            $lastUpdatedAt = $this->input('last_updated_at');

            if ($assessment && $assessment->updated_at && $lastUpdatedAt) {
                try {
                    $clientTime = Carbon::parse($lastUpdatedAt);
                    if ($assessment->updated_at->getTimestamp() !== $clientTime->getTimestamp()) {
                        $validator->errors()->add(
                            'last_updated_at',
                            __('medical_record.assessments.validation.stale_conflict')
                        );
                    }
                } catch (\Throwable) {
                    $validator->errors()->add('last_updated_at', __('medical_record.assessments.validation.invalid_version_format'));
                }
            }
        });
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'last_updated_at.required' => __('medical_record.assessments.validation.version_required_finalize'),
        ];
    }
}
