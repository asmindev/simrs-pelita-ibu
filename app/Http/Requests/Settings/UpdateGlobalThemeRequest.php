<?php

namespace App\Http\Requests\Settings;

use App\Http\Requests\Concerns\ValidatesThemeTokens;
use Illuminate\Foundation\Http\FormRequest;

class UpdateGlobalThemeRequest extends FormRequest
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
        return $this->themeRules();
    }
}
