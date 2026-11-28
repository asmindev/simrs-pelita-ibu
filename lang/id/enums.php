<?php

return [
    'assessment_type' => [
        'initial' => 'Asesmen Awal',
        'soap' => 'SOAP / Perkembangan',
        'triage' => 'Triase IGD',
        'nursing' => 'Asesmen Keperawatan',
    ],
    'clinical_report_type' => [
        'surgery' => 'Laporan Operasi / Tindakan',
        'birth' => 'Laporan Kelahiran',
        'death' => 'Laporan Kematian',
    ],
    'diagnosis_type' => [
        'primary' => 'Diagnosis Utama',
        'secondary' => 'Diagnosis Sekunder',
    ],
    'encounter_status' => [
        'arrived' => 'Menunggu',
        'in_consultation' => 'Sedang Dilayani',
        'finished' => 'Selesai',
        'cancelled' => 'Dibatalkan',
    ],
    'encounter_type' => [
        'outpatient' => 'Rawat Jalan',
        'emergency' => 'IGD',
    ],
    'guarantor_type' => [
        'bpjs' => 'BPJS Kesehatan',
        'general' => 'Umum / Pribadi',
        'insurance' => 'Asuransi Swasta',
        'company' => 'Perusahaan',
    ],
    'patient_gender' => [
        'male' => 'Laki-laki',
        'female' => 'Perempuan',
    ],
    'product_type' => [
        'drug' => 'Obat',
        'medical_supply' => 'Alkes & BMHP',
        'reagent' => 'Reagen & Penunjang',
        'general' => 'Produk Umum',
    ],
    'queue_status' => [
        'waiting' => 'Menunggu',
        'calling' => 'Dipanggil',
        'serving' => 'Dilayani',
        'completed' => 'Selesai',
        'skipped' => 'Dilewati',
        'cancelled' => 'Batal',
    ],
    'sensitive_category' => [
        'psychiatry' => 'Kesehatan Jiwa / Psikiatri',
        'hiv' => 'HIV / IMS',
        'substance_use' => 'Penyalahgunaan Napza',
    ],
    'stock_location_usage' => [
        'internal' => 'Lokasi Internal',
        'supplier' => 'Supplier / Vendor',
        'customer' => 'Pasien / Konsumen',
        'inventory' => 'Penyesuaian / Loss',
    ],
    'stock_move_type' => [
        'in' => 'Penerimaan Masuk',
        'out' => 'Pengeluaran',
        'transfer' => 'Transfer Lokasi',
        'dispensing' => 'Dispensing Resep',
        'adjustment' => 'Penyesuaian',
        'opname' => 'Stok Opname',
        'return' => 'Retur Pasien',
    ],
    'tariff_category' => [
        'consultation' => 'Konsultasi',
        'procedure' => 'Tindakan Medis',
        'laboratory' => 'Laboratorium',
        'radiology' => 'Radiologi',
        'administration' => 'Administrasi',
        'other' => 'Lainnya',
    ],
    'unit_type' => [
        'outpatient' => 'Rawat Jalan',
        'inpatient' => 'Rawat Inap',
        'emergency' => 'Gawat Darurat',
        'laboratory' => 'Laboratorium',
        'radiology' => 'Radiologi',
        'pharmacy' => 'Farmasi',
        'other' => 'Lainnya',
    ],
];
