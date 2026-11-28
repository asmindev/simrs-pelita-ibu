<?php

return [
    'domains' => [
        'master-data' => 'Master Data',
        'registration' => 'Visit Registration',
        'medical-record' => 'Medical Record (EMR)',
        'pharmacy' => 'Pharmacy & Inventory',
        'cashier' => 'Cashier & Billing',
        'diagnostics' => 'Diagnostics (Lab/Rad)',
        'inpatient' => 'Inpatient Care',
        'rbac' => 'RBAC & Access',
        'audit' => 'Audit & Trail Logs',
    ],
    'break_glass' => [
        'reviewed' => 'Emergency access review saved successfully.',
        'revoked' => 'Break-glass emergency access revoked successfully.',
    ],
    'roles' => [
        'created' => 'Role :name created successfully.',
        'updated' => 'Role :name updated successfully.',
        'permissions_updated' => 'Permissions for role :name updated successfully.',
        'errors' => [
            'super_admin_rename' => 'The super-admin role name cannot be changed.',
            'super_admin_permissions' => 'The super-admin permissions cannot be changed.',
        ],
    ],
    'users' => [
        'created' => 'User created successfully.',
        'updated' => 'User updated successfully.',
        'deleted' => 'User deleted successfully.',
        'errors' => [
            'last_super_admin' => 'Cannot remove the super-admin role from the last super-admin account.',
            'delete_self' => 'You cannot delete your own account.',
            'delete_super_admin' => 'Cannot delete a super administrator account.',
        ],
    ],
];
