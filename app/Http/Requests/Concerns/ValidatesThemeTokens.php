<?php

namespace App\Http\Requests\Concerns;

use App\Support\ThemeResolver;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Validation\Rule;

trait ValidatesThemeTokens
{
    /**
     * @return array<string, mixed>
     */
    protected function themeRules(): array
    {
        $colorRule = ['nullable', 'string', 'regex:/^#[0-9a-fA-F]{6}$/'];

        $rules = [
            'theme_preset' => [
                'nullable',
                'string',
                Rule::in(array_keys(config('theme.presets'))),
            ],
            'theme_overrides' => ['nullable', 'array:light,dark'],
        ];

        foreach (['light', 'dark'] as $mode) {
            $rules["theme_overrides.{$mode}"] = [
                'nullable',
                'array:primary,accent,background,radius',
            ];
            $rules["theme_overrides.{$mode}.primary"] = $colorRule;
            $rules["theme_overrides.{$mode}.accent"] = $colorRule;
            $rules["theme_overrides.{$mode}.background"] = $colorRule;
            $rules["theme_overrides.{$mode}.radius"] = ['nullable', 'integer', 'between:0,20'];
        }

        return $rules;
    }

    /**
     * @return array<int, callable(Validator): void>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                if ($validator->errors()->isNotEmpty()) {
                    return;
                }

                foreach (['light', 'dark'] as $mode) {
                    $overrides = $this->input("theme_overrides.{$mode}");

                    if (! is_array($overrides)) {
                        continue;
                    }

                    foreach (['primary', 'accent', 'background'] as $token) {
                        $color = $overrides[$token] ?? null;

                        if (is_string($color) && ! ThemeResolver::passesContrast($color)) {
                            $validator->errors()->add(
                                "theme_overrides.{$mode}.{$token}",
                                __('appearance.contrast_error'),
                            );
                        }
                    }
                }
            },
        ];
    }
}
