<?php

namespace App\Http\Controllers\Rbac;

use App\Http\Controllers\Controller;
use App\Http\Requests\Rbac\StoreRoleRequest;
use App\Http\Requests\Rbac\UpdateRolePermissionsRequest;
use App\Http\Requests\Rbac\UpdateRoleRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    public function index(): Response
    {
        Gate::authorize('viewAny', Role::class);

        $roles = Role::with(['permissions' => function ($q): void {
            $q->select('id', 'name');
        }])
            ->withCount('users')
            ->orderBy('name')
            ->get();

        $allPermissions = Permission::orderBy('name')->get(['id', 'name']);

        // Group permissions by prefix/domain
        $groupedPermissions = [];
        $domainLabels = [
            'master-data' => __('rbac.domains.master-data'),
            'registration' => __('rbac.domains.registration'),
            'medical-record' => __('rbac.domains.medical-record'),
            'pharmacy' => __('rbac.domains.pharmacy'),
            'cashier' => __('rbac.domains.cashier'),
            'diagnostics' => __('rbac.domains.diagnostics'),
            'inpatient' => __('rbac.domains.inpatient'),
            'rbac' => __('rbac.domains.rbac'),
            'audit' => __('rbac.domains.audit'),
        ];

        foreach ($allPermissions as $perm) {
            $parts = explode('.', $perm->name);
            $domainKey = $parts[0] ?? 'other';
            $label = $domainLabels[$domainKey] ?? ucfirst($domainKey);

            if (! isset($groupedPermissions[$domainKey])) {
                $groupedPermissions[$domainKey] = [
                    'domain' => $domainKey,
                    'label' => $label,
                    'permissions' => [],
                ];
            }

            $groupedPermissions[$domainKey]['permissions'][] = [
                'name' => $perm->name,
                'resource' => $parts[1] ?? '',
                'action' => $parts[2] ?? '',
            ];
        }

        return Inertia::render('rbac/role/list/index', [
            'roles' => $roles,
            'groupedPermissions' => array_values($groupedPermissions),
        ]);
    }

    public function store(StoreRoleRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        $role = Role::create([
            'name' => $validated['name'],
            'guard_name' => 'web',
        ]);

        if (! empty($validated['permissions'])) {
            $role->syncPermissions($validated['permissions']);
        }

        activity()
            ->causedBy($request->user())
            ->performedOn($role)
            ->withProperties(['role' => $role->name, 'permissions' => $validated['permissions'] ?? []])
            ->log("Membuat role baru: {$role->name}");

        return redirect()->route('rbac.roles.index')->with('success', __('rbac.roles.created', ['name' => $role->name]));
    }

    public function update(UpdateRoleRequest $request, Role $role): RedirectResponse
    {
        if ($role->name === 'super-admin') {
            return back()->with('error', __('rbac.roles.errors.super_admin_rename'));
        }

        $validated = $request->validated();
        $oldName = $role->name;

        $role->update([
            'name' => $validated['name'],
        ]);

        activity()
            ->causedBy($request->user())
            ->performedOn($role)
            ->withProperties(['old_name' => $oldName, 'new_name' => $role->name])
            ->log("Mengubah nama role dari {$oldName} menjadi {$role->name}");

        return redirect()->route('rbac.roles.index')->with('success', __('rbac.roles.updated', ['name' => $role->name]));
    }

    public function updatePermissions(UpdateRolePermissionsRequest $request, Role $role): RedirectResponse
    {
        $validated = $request->validated();

        if ($role->name === 'super-admin') {
            return back()->with('error', __('rbac.roles.errors.super_admin_permissions'));
        }

        $role->syncPermissions($validated['permissions']);

        activity()
            ->causedBy($request->user())
            ->performedOn($role)
            ->withProperties(['role' => $role->name, 'permission_count' => count($validated['permissions'])])
            ->log("Memperbarui permissions untuk role {$role->name}");

        return redirect()->route('rbac.roles.index')->with('success', __('rbac.roles.permissions_updated', ['name' => $role->name]));
    }
}
