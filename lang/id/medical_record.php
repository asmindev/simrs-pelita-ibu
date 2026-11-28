<?php

return [
    'assessments' => [
        'created' => 'Asesmen klinis berhasil disimpan.',
        'updated' => 'Asesmen klinis berhasil diperbarui.',
        'finalized' => 'Asesmen klinis berhasil difinalisasi (kunci rekam medis aktif).',
        'addendum_created' => 'Catatan addendum rekam medis berhasil ditambahkan.',
        'validation' => [
            'stale_conflict' => 'Catatan medis telah diperbarui oleh pengguna lain. Harap muat ulang halaman untuk melihat perubahan terbaru.',
            'invalid_version_format' => 'Format waktu pembaruan tidak valid.',
            'version_required_update' => 'Waktu versi catatan wajib disertakan untuk pencegahan konflik edit.',
            'version_required_finalize' => 'Waktu versi catatan wajib disertakan untuk finalisasi.',
            'type_required' => 'Jenis asesmen klinis wajib dipilih.',
            'triage_invalid' => 'Kategori triase tidak valid (pilihan: green, yellow, red, black).',
            'addendum_reason_required' => 'Alasan pembuatan addendum wajib diisi.',
            'addendum_reason_max' => 'Alasan addendum tidak boleh lebih dari 255 karakter.',
            'addendum_content_required' => 'Isi catatan addendum wajib diisi.',
        ],
    ],
    'diagnoses' => [
        'created' => 'Diagnosis ICD-10 berhasil dicatat.',
        'deleted' => 'Diagnosis berhasil dihapus.',
        'unauthorized' => 'Anda tidak berwenang mengelola data diagnosis.',
        'validation' => [
            'icd10_code_required' => 'Kode ICD-10 wajib diisi.',
            'icd10_name_required' => 'Nama diagnosis ICD-10 wajib diisi.',
            'type_required' => 'Tipe diagnosis (primer/sekunder) wajib dipilih.',
        ],
    ],
    'procedures' => [
        'created' => 'Tindakan medis berhasil dicatat.',
        'deleted' => 'Tindakan medis berhasil dihapus.',
        'unauthorized' => 'Anda tidak berwenang mengelola data tindakan medis.',
        'validation' => [
            'name_required' => 'Nama tindakan medis wajib diisi.',
            'performed_by_exists' => 'Dokter pelaksana tidak valid.',
        ],
    ],
    'sensitive_notes' => [
        'created' => 'Catatan medis khusus/sensitif berhasil disimpan.',
        'validation' => [
            'category_required' => 'Kategori catatan khusus wajib dipilih.',
            'content_required' => 'Isi catatan khusus wajib diisi.',
        ],
    ],
    'reports' => [
        'created' => 'Laporan klinis berhasil diterbitkan.',
        'unauthorized_create' => 'Anda tidak berwenang membuat laporan klinis.',
        'validation' => [
            'type_required' => 'Jenis laporan klinis wajib dipilih.',
            'title_required' => 'Judul laporan klinis wajib diisi.',
            'content_required' => 'Isi laporan klinis wajib diisi.',
        ],
    ],
    'encounters' => [
        'completed' => 'Konsultasi :number telah diselesaikan.',
        'already_completed' => 'Kunjungan ini sudah selesai atau dibatalkan.',
    ],
    'history' => [
        'unauthorized' => 'Anda tidak memiliki hak akses melihat riwayat rekam medis pasien.',
    ],
    'unit_restricted' => 'Akses unit dibatasi.',
];
