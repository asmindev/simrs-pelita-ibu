<?php

return [
    'encounters' => [
        'created' => 'Pendaftaran berhasil. Nomor Antrean: :queue.',
        'cancelled' => 'Kunjungan berhasil dibatalkan.',
        'validation' => [
            'unit_no_access' => 'Anda tidak memiliki akses penugasan untuk mendaftarkan pasien ke unit ini.',
            'duplicate_today' => 'Pasien sudah memiliki kunjungan aktif di unit ini hari ini. Konfirmasi jika ingin tetap mendaftarkan kunjungan baru.',
            'card_number_required' => 'Nomor kartu/asuransi wajib diisi untuk penjamin :guarantor.',
            'patient_required' => 'Pasien wajib dipilih.',
            'patient_invalid' => 'Pasien tidak valid, tidak aktif, atau berkas telah digabungkan.',
            'unit_required' => 'Unit/Poli tujuan wajib dipilih.',
            'unit_invalid' => 'Unit tidak ditemukan atau sedang tidak aktif.',
            'guarantor_required' => 'Penjamin pembayaran wajib dipilih.',
            'guarantor_invalid' => 'Penjamin tidak valid.',
            'type_required' => 'Jenis kunjungan wajib dipilih.',
            'cancel_reason_required' => 'Alasan pembatalan kunjungan wajib diisi.',
            'cancel_reason_min' => 'Alasan pembatalan minimal 5 karakter.',
            'cancel_reason_max' => 'Alasan pembatalan maksimal 500 karakter.',
        ],
    ],
    'queues' => [
        'called' => 'Nomor antrean :queue dipanggil.',
        'served' => 'Pelayanan dimulai untuk antrean :queue.',
        'completed' => 'Pelayanan antrean :queue telah selesai.',
        'skipped' => 'Antrean :queue dilewati.',
    ],
];
