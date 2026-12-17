<?php

use App\Enums\RoleName;
use App\Models\HospitalSetting;
use App\Models\User;
use App\Support\ThemeResolver;
use Database\Seeders\PermissionSeeder;
use Database\Seeders\RoleSeeder;
use Inertia\Testing\AssertableInertia as Assert;

beforeEach(function () {
    $this->seed([PermissionSeeder::class, RoleSeeder::class]);
});

test('global theme defaults to the klinis preset', function () {
    $setting = HospitalSetting::instance();
    $theme = ThemeResolver::resolve();

    expect($setting->theme_preset)->toBe('klinis')
        ->and($theme['preset'])->toBe('klinis')
        ->and($theme['light']['--primary'])->toBe(config('theme.presets.klinis.light.primary'))
        ->and($theme['dark']['--background'])->toBe(config('theme.presets.klinis.dark.background'));
});

test('null theme overrides fall back to the preset values', function () {
    $user = new User([
        'theme_preset' => 'teal',
        'theme_overrides' => [
            'light' => ['primary' => null, 'accent' => null, 'radius' => null],
            'dark' => ['background' => null],
        ],
    ]);

    $theme = ThemeResolver::resolve($user);

    expect($theme['light']['--primary'])->toBe(config('theme.presets.teal.light.primary'))
        ->and($theme['light']['--accent'])->toBe(config('theme.presets.teal.light.accent'))
        ->and($theme['light']['--radius'])->toBe('10px')
        ->and($theme['dark']['--background'])->toBe(config('theme.presets.teal.dark.background'));
});

test('theme resolver derives every semantic color token from the base tokens', function () {
    $klinis = ThemeResolver::resolve();
    $marun = ThemeResolver::resolve(new User(['theme_preset' => 'marun']));

    $tokens = [
        '--background',
        '--foreground',
        '--card',
        '--card-foreground',
        '--popover',
        '--popover-foreground',
        '--primary',
        '--primary-foreground',
        '--secondary',
        '--secondary-foreground',
        '--muted',
        '--muted-foreground',
        '--accent',
        '--accent-foreground',
        '--destructive',
        '--destructive-foreground',
        '--border',
        '--input',
        '--ring',
        '--chart-1',
        '--chart-2',
        '--chart-3',
        '--chart-4',
        '--chart-5',
        '--sidebar',
        '--sidebar-foreground',
        '--sidebar-primary',
        '--sidebar-primary-foreground',
        '--sidebar-accent',
        '--sidebar-accent-foreground',
        '--sidebar-border',
        '--sidebar-ring',
        '--radius',
    ];

    foreach (['light', 'dark'] as $mode) {
        foreach ($tokens as $token) {
            expect($klinis[$mode][$token] ?? null)
                ->toBeString()
                ->not->toBeEmpty();
        }

        expect($marun[$mode]['--card'])->not->toBe($klinis[$mode]['--card'])
            ->and($marun[$mode]['--muted'])->not->toBe($klinis[$mode]['--muted'])
            ->and($marun[$mode]['--border'])->not->toBe($klinis[$mode]['--border'])
            ->and($marun[$mode]['--sidebar'])->not->toBe($klinis[$mode]['--sidebar']);
    }

    expect(ThemeResolver::toCss($klinis))
        ->toContain('--card: color-mix(')
        ->toContain('--sidebar-border:');
});

test('muted surface token does not collide with other surface tokens', function () {
    foreach (array_keys(config('theme.presets')) as $preset) {
        $theme = ThemeResolver::resolve(new User(['theme_preset' => $preset]));

        foreach (['light', 'dark'] as $mode) {
            $muted = $theme[$mode]['--muted'];

            expect($muted)->toBeString()
                ->and($muted)->not->toBe($theme[$mode]['--background'])
                ->and($muted)->not->toBe($theme[$mode]['--card'])
                ->and($muted)->not->toBe($theme[$mode]['--popover'])
                ->and($muted)->not->toBe($theme[$mode]['--border'])
                ->and($muted)->not->toBe($theme[$mode]['--sidebar']);
        }
    }
});

test('login page receives the global theme on blade and inertia props', function () {
    HospitalSetting::instance()->update(['theme_preset' => 'teal']);
    ThemeResolver::forgetGlobalCache();

    $response = $this->get(route('login'));

    $response->assertOk()->assertInertia(fn (Assert $page) => $page
        ->component('auth/login/index')
        ->where('theme.preset', 'teal')
        ->where('theme.light.--primary', config('theme.presets.teal.light.primary'))
    );

    expect($response->getContent())
        ->toContain('id="app-theme"')
        ->toContain('--primary: '.config('theme.presets.teal.light.primary'));
});

test('global theme page requires authentication and theme permission', function () {
    $this->get(route('settings.theme.edit'))
        ->assertRedirect(route('login'));

    $doctor = User::factory()->create();
    $doctor->assignRole(RoleName::Doctor->value);

    $this->actingAs($doctor)
        ->get(route('settings.theme.edit'))
        ->assertForbidden();

    $this->actingAs($doctor)
        ->post(route('settings.theme.update'), ['theme_preset' => 'teal'])
        ->assertForbidden();
});

test('admin can view and update the global theme', function () {
    $admin = User::factory()->create();
    $admin->assignRole(RoleName::Admin->value);

    expect($admin->hasPermissionTo('rbac.setting.theme'))->toBeTrue();

    $this->actingAs($admin)
        ->get(route('settings.theme.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('settings/theme/index')
            ->where('themePreset', 'klinis')
            ->where('themeOverrides', [])
            ->where('themeDerivation.surface', config('theme.derivation.surface'))
            ->has('presets', count(config('theme.presets')))
        );

    ThemeResolver::resolve();

    $this->actingAs($admin)
        ->post(route('settings.theme.update'), ['theme_preset' => 'marun'])
        ->assertRedirect()
        ->assertSessionHasNoErrors()
        ->assertSessionHas('success', __('appearance.saved'));

    expect(HospitalSetting::instance()->theme_preset)->toBe('marun')
        ->and(ThemeResolver::resolve()['preset'])->toBe('marun');
});

test('global theme update validates preset and override tokens', function () {
    $admin = User::factory()->create();
    $admin->assignRole(RoleName::Admin->value);

    $this->actingAs($admin)
        ->post(route('settings.theme.update'), ['theme_preset' => 'unknown'])
        ->assertSessionHasErrors('theme_preset');

    $this->actingAs($admin)
        ->post(route('settings.theme.update'), [
            'theme_overrides' => ['light' => ['unknown-token' => '#000000']],
        ])
        ->assertSessionHasErrors('theme_overrides.light');

    $this->actingAs($admin)
        ->post(route('settings.theme.update'), [
            'theme_overrides' => ['light' => ['primary' => '#777777']],
        ])
        ->assertSessionHasErrors('theme_overrides.light.primary');

    expect(HospitalSetting::instance()->theme_preset)->toBe('klinis');
});

test('global theme overrides are resolved with derived contrast tokens', function () {
    $admin = User::factory()->create();
    $admin->assignRole(RoleName::Admin->value);

    $this->actingAs($admin)
        ->post(route('settings.theme.update'), [
            'theme_preset' => 'klinis',
            'theme_overrides' => [
                'light' => ['primary' => '#112233', 'background' => '#f8fafc'],
                'dark' => ['primary' => '#dbeafe', 'accent' => '#1e3a5f'],
            ],
        ])
        ->assertSessionHasNoErrors();

    $theme = ThemeResolver::resolve();

    expect($theme['light']['--primary'])->toBe('#112233')
        ->and($theme['light']['--primary-foreground'])->toBe('#ffffff')
        ->and($theme['light']['--background'])->toBe('#f8fafc')
        ->and($theme['light']['--foreground'])->toBe('#0b1220')
        ->and($theme['dark']['--primary'])->toBe('#dbeafe')
        ->and($theme['dark']['--accent-foreground'])->toBe('#ffffff');

    $this->actingAs($admin)
        ->get(route('settings.theme.edit'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('themeOverrides.light.primary', '#112233')
            ->where('themeOverrides.light.background', '#f8fafc')
            ->where('themeOverrides.dark.primary', '#dbeafe')
            ->where('themeOverrides.dark.accent', '#1e3a5f')
        );
});

test('account appearance page requires authentication', function () {
    $this->get(route('account.appearance.edit'))
        ->assertRedirect(route('login'));
});

test('user can update account appearance and theme preset', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->get(route('account.appearance.edit'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('account/appearance/index')
            ->where('themePreset', null)
            ->where('globalThemePreset', 'klinis')
            ->has('presets', count(config('theme.presets')))
        );

    $this->actingAs($user)
        ->post(route('account.appearance.update'), [
            'appearance' => 'dark',
            'theme_preset' => 'marun',
        ])
        ->assertRedirect()
        ->assertSessionHasNoErrors()
        ->assertSessionHas('success', __('appearance.saved'));

    $user->refresh();

    expect($user->appearance)->toBe('dark')
        ->and($user->theme_preset)->toBe('marun');

    $this->actingAs($user)
        ->get(route('dashboard'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('appearance', 'dark')
            ->where('theme.preset', 'marun')
        );
});

test('appearance-only update keeps the account theme preset', function () {
    $user = User::factory()->create([
        'appearance' => 'light',
        'theme_preset' => 'teal',
    ]);

    $this->actingAs($user)
        ->post(route('account.appearance.update'), ['appearance' => 'dark'])
        ->assertSessionHasNoErrors();

    $user->refresh();

    expect($user->appearance)->toBe('dark')
        ->and($user->theme_preset)->toBe('teal');
});

test('account theme inherits global when the preset is cleared', function () {
    HospitalSetting::instance()->update(['theme_preset' => 'klinis']);

    $user = User::factory()->create(['theme_preset' => 'teal']);

    $this->actingAs($user)
        ->post(route('account.appearance.update'), ['theme_preset' => null])
        ->assertSessionHasNoErrors();

    $user->refresh();

    expect($user->theme_preset)->toBeNull()
        ->and(ThemeResolver::resolve($user)['preset'])->toBe('klinis');
});

test('account appearance update validates preset and appearance values', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('account.appearance.update'), ['appearance' => 'neon'])
        ->assertSessionHasErrors('appearance');

    $this->actingAs($user)
        ->post(route('account.appearance.update'), ['theme_preset' => 'unknown'])
        ->assertSessionHasErrors('theme_preset');

    $this->actingAs($user)
        ->post(route('account.appearance.update'), [
            'theme_overrides' => ['light' => ['primary' => 'red']],
        ])
        ->assertSessionHasErrors('theme_overrides.light.primary');
});

test('account theme overrides global only for the authenticated user', function () {
    HospitalSetting::instance()->update(['theme_preset' => 'klinis']);
    ThemeResolver::forgetGlobalCache();

    $user = User::factory()->create([
        'theme_preset' => 'teal',
        'theme_overrides' => [
            'light' => ['accent' => '#e0f2f1'],
        ],
    ]);
    $otherUser = User::factory()->create();

    $userTheme = ThemeResolver::resolve($user);

    expect($userTheme['preset'])->toBe('teal')
        ->and($userTheme['light']['--primary'])->toBe(config('theme.presets.teal.light.primary'))
        ->and($userTheme['light']['--accent'])->toBe('#e0f2f1')
        ->and(ThemeResolver::resolve($otherUser)['preset'])->toBe('klinis')
        ->and(ThemeResolver::resolve()['preset'])->toBe('klinis');

    $this->actingAs($user)
        ->get(route('account.appearance.edit'))
        ->assertInertia(fn (Assert $page) => $page
            ->where('themePreset', 'teal')
            ->where('themeOverrides.light.accent', '#e0f2f1')
            ->where('themeDerivation.surface', config('theme.derivation.surface'))
        );
});

test('all configured preset colors meet the minimum contrast requirement', function () {
    foreach (config('theme.presets') as $preset) {
        foreach (['light', 'dark'] as $mode) {
            foreach (['primary', 'accent', 'background'] as $token) {
                expect(ThemeResolver::passesContrast($preset[$mode][$token]))
                    ->toBeTrue("Preset {$preset['label']} {$mode} {$token} failed contrast");
            }
        }
    }
});
