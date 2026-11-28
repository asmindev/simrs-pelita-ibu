<?php

return [
    'prescriptions' => [
        'created' => 'Resep :number berhasil diterbitkan.',
        'verified' => 'Resep berhasil ditelaah dan diverifikasi.',
        'dispensed' => 'Obat berhasil di-dispense dan stok otomatis terpotong (FEFO).',
        'cancelled' => 'Resep berhasil dibatalkan.',
        'returned' => 'Retur obat berhasil dicatat dan stok batch telah dikembalikan.',
        'default_verification_notes' => 'Resep telah ditelaah apoteker.',
        'validation' => [
            'encounter_not_active' => 'E-resep hanya dapat dibuat untuk kunjungan pasien yang sedang dilayani.',
            'verify_cancelled' => 'Resep yang telah dibatalkan tidak dapat diverifikasi.',
            'verify_dispensed' => 'Resep sudah selesai diserahkan (dispensed).',
            'dispense_cancelled' => 'Resep yang dibatalkan tidak dapat diproses dispensing.',
            'dispense_dispensed' => 'Resep ini sudah selesai di-dispense sebelumnya.',
            'cancel_dispensed' => 'Resep yang telah diserahkan (dispensed) tidak dapat dibatalkan langsung. Gunakan alur retur obat.',
            'cancel_reason_required' => 'Alasan pembatalan resep wajib disertakan.',
        ],
    ],
];
