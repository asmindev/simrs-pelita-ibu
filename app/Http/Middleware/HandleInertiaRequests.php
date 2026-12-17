<?php

namespace App\Http\Middleware;

use App\Enums\RoleName;
use App\Models\HospitalSetting;
use App\Support\PermissionRegistry;
use App\Support\ThemeResolver;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        $permissions = $user === null
            ? []
            : ($user->hasRole(RoleName::SuperAdmin->value)
                ? collect(PermissionRegistry::all())->sort()->values()->all()
                : $user->getAllPermissions()->pluck('name')->sort()->values()->all());

        $setting = HospitalSetting::instance();

        return [
            ...parent::share($request),
            'name' => $setting->app_name ?: config('app.name', 'SIMRS'),
            'setting' => $setting,
            'auth' => [
                'user' => $user,
                'roles' => $user?->getRoleNames()->all() ?? [],
                'permissions' => $permissions,
            ],
            'flash' => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'appearance' => $user?->appearance ?? $request->cookie('appearance') ?? 'system',
            'theme' => ThemeResolver::resolve($user),
            'locale' => app()->getLocale(),
        ];
    }
}
