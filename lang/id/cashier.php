<?php

return [
    'invoices' => [
        'created' => 'Invoice :number berhasil dibuat.',
        'finalized' => 'Invoice :number berhasil difinalisasi.',
        'voided' => 'Invoice :number berhasil dibatalkan (void).',
        'notes' => [
            'encounter_billing' => 'Tagihan pelayanan kunjungan :number',
        ],
        'items' => [
            'procedure_prefix' => 'Tindakan: :name',
            'performed_by' => 'Oleh: :name',
            'prescription_ref' => 'Resep :number',
        ],
    ],
    'payments' => [
        'recorded' => 'Pembayaran :number berhasil dicatat.',
        'change_suffix' => ' Kembalian: Rp :amount',
        'refund_processed' => 'Refund :number sebesar Rp :amount berhasil diproses.',
    ],
    'validation' => [
        'voided_cannot_finalize' => 'Invoice yang telah dibatalkan (void) tidak dapat difinalisasi.',
        'void_requires_refund' => 'Invoice dengan pembayaran tercatat harus di-refund terlebih dahulu sebelum di-void.',
        'voided_cannot_pay' => 'Pembayaran tidak dapat diproses untuk invoice yang telah dibatalkan (void).',
        'already_paid' => 'Tagihan invoice ini telah lunas sepenuhnya.',
        'amount_positive' => 'Jumlah pembayaran harus lebih besar dari 0.',
        'non_cash_exceeds_balance' => 'Pembayaran non-tunai tidak boleh melebihi sisa tagihan (Rp :balance).',
        'voided_cannot_refund' => 'Pengembalian dana tidak dapat diproses untuk invoice void.',
        'refund_amount_positive' => 'Nominal pengembalian dana harus lebih besar dari 0.',
        'refund_exceeds_paid' => 'Nominal refund melebihi total pembayaran yang telah diterima (Rp :paid).',
    ],
];
