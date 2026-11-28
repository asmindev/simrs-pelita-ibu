<?php

return [
    'domains' => [
        'master-data' => 'Master Data',
        'registration' => 'Pendaftaran Kunjungan',
        'medical-record' => 'Rekam Medis (EMR)',
        'pharmacy' => 'Farmasi & Apotek',
        'cashier' => 'Kasir & Tagihan',
        'diagnostics' => 'Penunjang Medis (Lab/Rad)',
        'inpatient' => 'Rawat Inap',
        'rbac' => 'RBAC & Akses',
        'audit' => 'Audit & Log Trail',
    ],
    'break_glass' => [
        'reviewed' => 'Review akses darurat berhasil disimpan.',
        'revoked' => 'Akses darurat break-glass berhasil dicabut.',
    ],
    'roles' => [
        'created' => 'Role :name berhasil dibuat.',
        'updated' => 'Role :name berhasil diperbarui.',
        'permissions_updated' => 'Hak akses role :name berhasil diperbarui.',
        'errors' => [
            'super_admin_rename' => 'Nama role super-admin tidak dapat diubah.',
            'super_admin_permissions' => 'Hak akses super-admin tidak dapat diubah.',
        ],
    ],
    'users' => [
        'created' => 'User berhasil ditambahkan.',
        'updated' => 'User berhasil diperbarui.',
        'deleted' => 'User berhasil dihapus.',
        'errors' => [
            'last_super_admin' => 'Tidak dapat menghapus role super-admin dari akun super-admin terakhir.',
            'delete_self' => 'Tidak dapat menghapus akun sendiri.',
            'delete_super_admin' => 'Tidak dapat menghapus akun super administrator.',
        ],
    ],
];
