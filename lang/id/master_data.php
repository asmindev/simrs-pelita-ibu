<?php

return [
    'patients' => [
        'created' => 'Pasien berhasil ditambahkan.',
        'updated' => 'Pasien berhasil diperbarui.',
        'deactivated' => 'Pasien dinonaktifkan.',
        'merged' => 'Berkas rekam medis :source berhasil digabungkan ke :target.',
        'validation' => [
            'source_already_merged' => 'Berkas rekam medis sumber sudah pernah digabungkan ke berkas lain.',
            'target_same_as_source' => 'Pasien tujuan tidak boleh sama dengan pasien sumber.',
            'target_invalid' => 'Pasien tujuan tidak ditemukan, tidak aktif, atau sudah digabungkan.',
            'reason_required' => 'Alasan penggabungan wajib diisi.',
            'reason_max' => 'Alasan penggabungan maksimal 500 karakter.',
        ],
    ],
    'doctors' => [
        'created' => 'Dokter berhasil ditambahkan.',
        'updated' => 'Dokter berhasil diperbarui.',
        'deactivated' => 'Dokter dinonaktifkan.',
        'schedule_created' => 'Jadwal praktik berhasil ditambahkan.',
        'schedule_deleted' => 'Jadwal praktik dihapus.',
        'schedule_overlap' => 'Jadwal bertabrakan dengan jadwal dokter pada hari yang sama.',
    ],
    'units' => [
        'created' => 'Unit berhasil ditambahkan.',
        'updated' => 'Unit berhasil diperbarui.',
        'deactivated' => 'Unit dinonaktifkan.',
    ],
    'guarantors' => [
        'created' => 'Penjamin berhasil ditambahkan.',
        'updated' => 'Penjamin berhasil diperbarui.',
        'deleted' => 'Penjamin berhasil dihapus.',
    ],
    'tariffs' => [
        'created' => 'Tarif berhasil ditambahkan.',
        'updated' => 'Tarif berhasil diperbarui.',
        'deleted' => 'Tarif berhasil dihapus.',
    ],
    'products' => [
        'created' => 'Produk berhasil ditambahkan.',
        'updated' => 'Produk berhasil diperbarui.',
        'deleted' => 'Produk berhasil dihapus.',
    ],
    'product_categories' => [
        'created' => 'Kategori produk berhasil ditambahkan.',
        'updated' => 'Kategori produk berhasil diperbarui.',
        'has_products' => 'Kategori tidak dapat dihapus karena masih memiliki produk terkait.',
        'deleted' => 'Kategori produk berhasil dihapus.',
    ],
];
