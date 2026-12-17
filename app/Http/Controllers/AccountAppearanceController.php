<?php

namespace App\Http\Controllers;

use App\Http\Requests\Account\UpdateAccountAppearanceRequest;
use App\Models\HospitalSetting;
use App\Support\ThemeResolver;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AccountAppearanceController extends Controller
{
    public function edit(Request $request): Response
    {
        $user = $request->user();
        $setting = HospitalSetting::instance();

        return Inertia::render('account/appearance/index', [
            'appearance' => $user->appearance,
            'themePreset' => $user->theme_preset,
            'themeOverrides' => $user->theme_overrides ?? [],
            'globalThemePreset' => $setting->theme_preset,
            'globalTheme' => ThemeResolver::resolve(),
            'presets' => ThemeResolver::presets(),
            'themeDerivation' => ThemeResolver::frontendConfig(),
        ]);
    }

    public function update(UpdateAccountAppearanceRequest $request): RedirectResponse
    {
        $user = $request->user();
        $validated = $request->validated();

        if (array_key_exists('appearance', $validated)) {
            $user->appearance = $validated['appearance'];
        }

        if (array_key_exists('theme_preset', $validated)) {
            $user->theme_preset = $validated['theme_preset'];
            $user->theme_overrides = $validated['theme_overrides'] ?? null;
        } elseif (array_key_exists('theme_overrides', $validated)) {
            $user->theme_overrides = $validated['theme_overrides'];
        }

        $user->save();

        return back()->with('success', __('appearance.saved'));
    }
}
