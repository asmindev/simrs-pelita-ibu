<?php

return [
    'batches' => [
        'created' => 'Stok produk berhasil ditambahkan sejumlah :qty.',
        'default_reason' => 'Penerimaan stok awal batch baru.',
    ],
    'adjustments' => [
        'saved' => 'Penyesuaian stok fisik berhasil disimpan.',
    ],
    'moves' => [
        'created' => 'Pergerakan stok :reference berhasil dicatat (:count baris mutasi).',
        'dispensing_reason' => 'Penyerahan resep #:number',
    ],
    'warehouses' => [
        'created' => 'Gudang / lokasi stok berhasil ditambahkan.',
        'updated' => 'Data gudang / lokasi stok berhasil diperbarui.',
        'deactivated' => 'Gudang / lokasi stok berhasil dinonaktifkan.',
        'errors' => [
            'default_cannot_deactivate' => 'Gudang default tidak dapat dinonaktifkan. Tetapkan gudang default lain terlebih dahulu.',
            'has_active_stock' => 'Lokasi tidak dapat dinonaktifkan karena masih memiliki stok aktif.',
        ],
    ],
    'validation' => [
        'reason_required' => 'Alasan atau keterangan pergerakan stok wajib diisi.',
        'unsupported_move_type' => 'Tipe pergerakan stok tidak didukung pada transaksi manual.',
        'item_already_dispensed' => 'Item obat :name sudah selesai di-dispense.',
        'insufficient_stock' => 'Stok obat :name tidak mencukupi (tersedia: :available, dibutuhkan: :needed).',
        'negative_stock' => 'Stok produk tidak boleh bernilai negatif.',
        'adjust_reason_required' => 'Alasan penyesuaian stok wajib diisi.',
        'invalid_return_quantity' => 'Jumlah retur tidak valid (maksimal :max).',
        'return_reason_required' => 'Alasan retur wajib diisi.',
        'inbound_qty_positive' => 'Kuantitas penerimaan stok harus lebih dari 0.',
        'batch_not_found' => 'Batch produk tidak ditemukan untuk produk yang dipilih.',
        'outbound_qty_positive' => 'Kuantitas pengeluaran stok harus lebih dari 0.',
        'outbound_destination_external' => 'Pengeluaran stok harus menuju lokasi eksternal/loss. Gunakan Transfer untuk antar lokasi internal.',
        'outbound_insufficient_stock' => 'Stok di :location tidak mencukupi (tersedia: :available, diminta: :requested).',
        'transfer_qty_positive' => 'Kuantitas transfer stok harus lebih dari 0.',
        'transfer_same_location' => 'Lokasi tujuan transfer harus berbeda dengan lokasi asal.',
        'transfer_insufficient_stock' => 'Stok di :location tidak mencukupi untuk transfer (tersedia: :available, diminta: :requested).',
        'new_quantity_non_negative' => 'Stok fisik baru tidak boleh bernilai negatif.',
        'product_no_stock_history' => 'Produk belum memiliki riwayat stok untuk disesuaikan. Gunakan Tambah Stok terlebih dahulu.',
        'invalid_internal_location' => 'Lokasi internal farmasi tidak valid atau tidak aktif.',
    ],
];
