<?php

namespace App\Http\Requests\MedicalRecord;

use App\Models\Assessment;
use Illuminate\Foundation\Http\FormRequest;

class StoreAddendumRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Assessment|null $assessment */
        $assessment = $this->route('assessment');

        return $assessment ? $this->user()?->can('addendum', $assessment) ?? false : false;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'reason' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'reason.required' => __('medical_record.assessments.validation.addendum_reason_required'),
            'reason.max' => __('medical_record.assessments.validation.addendum_reason_max'),
            'content.required' => __('medical_record.assessments.validation.addendum_content_required'),
        ];
    }
}
