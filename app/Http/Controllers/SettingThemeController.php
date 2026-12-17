<?php

namespace App\Http\Controllers;

use App\Enums\Permissions\RbacPermission;
use App\Http\Requests\Settings\UpdateGlobalThemeRequest;
use App\Models\HospitalSetting;
use App\Support\ThemeResolver;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class SettingThemeController extends Controller
{
    public function edit(): Response
    {
        Gate::authorize(RbacPermission::SettingTheme->value);

        $setting = HospitalSetting::instance();

        return Inertia::render('settings/theme/index', [
            'themePreset' => $setting->theme_preset,
            'themeOverrides' => $setting->theme_overrides ?? [],
            'presets' => ThemeResolver::presets(),
            'themeDerivation' => ThemeResolver::frontendConfig(),
        ]);
    }

    public function update(UpdateGlobalThemeRequest $request): RedirectResponse
    {
        Gate::authorize(RbacPermission::SettingTheme->value);

        $validated = $request->validated();
        $setting = HospitalSetting::instance();

        if (array_key_exists('theme_preset', $validated)) {
            $setting->theme_preset = $validated['theme_preset'];
        }

        $setting->theme_overrides = array_key_exists('theme_overrides', $validated)
            ? $validated['theme_overrides']
            : (array_key_exists('theme_preset', $validated) ? null : $setting->theme_overrides);

        $setting->save();

        ThemeResolver::forgetGlobalCache();

        return back()->with('success', __('appearance.saved'));
    }
}
