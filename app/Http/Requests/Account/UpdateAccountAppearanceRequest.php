<?php

namespace App\Http\Requests\Account;

use App\Http\Requests\Concerns\ValidatesThemeTokens;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateAccountAppearanceRequest extends FormRequest
{
    use ValidatesThemeTokens;

    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            ...$this->themeRules(),
            'appearance' => [
                'sometimes',
                'string',
                Rule::in(['light', 'dark', 'system']),
            ],
        ];
    }
}
