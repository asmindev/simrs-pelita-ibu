<?php

return [
    'admissions' => [
        'created' => 'Pasien berhasil di-admisi ke Bed :bed.',
        'transferred' => 'Pasien berhasil dipindahkan ke Bed :bed (:room).',
        'discharged' => 'Pasien :name berhasil dipulangkan.',
        'daily_note_created' => 'Catatan harian perkembangan pasien berhasil ditambahkan.',
        'initial_bed_reason' => 'Admisi awal pasien rawat inap',
        'validation' => [
            'bed_unavailable' => 'Bed :bed sedang terisi atau tidak tersedia.',
            'only_active_transfer' => 'Hanya pasien rawat inap aktif yang dapat dipindahkan bed.',
            'target_bed_unavailable' => 'Bed tujuan :bed tidak tersedia.',
            'already_discharged' => 'Pasien telah dipulangkan sebelumnya.',
        ],
    ],
    'beds' => [
        'created' => 'Bed :bed di :room berhasil didaftarkan.',
    ],
];
