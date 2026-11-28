<?php

namespace App\Http\Requests;

use App\Models\Encounter;
use Illuminate\Foundation\Http\FormRequest;

class CancelEncounterRequest extends FormRequest
{
    public function authorize(): bool
    {
        $encounter = $this->route('encounter');

        return $encounter instanceof Encounter
            && ($this->user()?->can('cancel', $encounter) ?? false);
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'cancellation_reason' => ['required', 'string', 'min:5', 'max:500'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'cancellation_reason.required' => __('registration.encounters.validation.cancel_reason_required'),
            'cancellation_reason.min' => __('registration.encounters.validation.cancel_reason_min'),
            'cancellation_reason.max' => __('registration.encounters.validation.cancel_reason_max'),
        ];
    }
}
