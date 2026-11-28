export const dashboard = {
    headTitle: 'Dashboard Operasional — SIMRS',
    header: {
        title: 'Dashboard Operasional',
        subtitle:
            'Pantau alur pelayanan pasien, beban kerja unit, dan aktivitas billing hari ini.',
        revenue: 'Pendapatan',
        fullAccess: 'Akses Penuh',
    },
    roles: {
        'super-admin': 'Super Admin',
        admin: 'Admin',
        registration: 'Pendaftaran',
        doctor: 'Dokter',
        nurse: 'Perawat',
        pharmacist: 'Farmasi',
        cashier: 'Kasir',
        'lab-analyst': 'Analis Laboratorium',
        radiographer: 'Radiografer',
        management: 'Manajemen',
        auditor: 'Auditor',
    },
    pipeline: {
        registration: 'Pendaftaran',
        registrationSub: 'kunjungan hari ini',
        doctorQueue: 'Antrean Dokter',
        doctorQueueSub: '{{count}} sedang diperiksa',
        diagnostics: 'Penunjang Medis',
        diagnosticsSub: 'order menunggu hasil',
        pharmacy: 'Farmasi & Resep',
        pharmacySub: 'resep perlu ditelaah',
        cashier: 'Kasir & Billing',
        cashierSub: 'tagihan belum lunas',
        inpatient: 'Rawat Inap (BOR)',
        inpatientSub: '{{occupied}}/{{total}} bed terisi',
        critical: 'Kritis',
    },
    actionFeed: {
        title: 'Tugas & Pasien Perlu Tindakan',
        subtitle:
            'Antrean disusun otomatis sesuai waktu datang dan peran aktif Anda.',
        activeCount: '{{count}} aktif',
        emptyTitle: 'Semua tugas sudah selesai',
        emptyDescription:
            'Tidak ada pasien atau antrean yang sedang menunggu tindakan Anda saat ini.',
    },
    beds: {
        title: 'Okupansi Rawat Inap',
        availableBadge: '{{count}} kosong',
        borLabel: 'BOR',
        total: 'Total',
        occupied: 'Terisi',
        available: 'Kosong',
    },
    doctors: {
        title: 'Dokter Praktik Hari Ini',
        scheduleCount: '{{count}} jadwal',
        empty: 'Tidak ada jadwal dokter untuk hari ini.',
    },
    unitQueue: {
        title: 'Monitoring Antrean & Beban Kerja Poli',
        description:
            'Status antrean pasien rawat jalan dan instalasi gawat darurat hari ini.',
        searchPlaceholder: 'Cari poli atau dokter...',
        empty: 'Belum ada aktivitas antrean poli tercatat hari ini.',
        columns: {
            unit: 'Unit / Poliklinik',
            doctor: 'Dokter Bertugas',
            waiting: 'Menunggu',
            serving: 'Dilayani',
            completed: 'Selesai',
            total: 'Total Kunjungan',
        },
    },
    financial: {
        title: 'Ringkasan Billing & Penjamin Hari Ini',
        description:
            'Rekapitulasi tagihan pasien rawat jalan/inap berdasarkan penjamin.',
        searchPlaceholder: 'Cari penjamin...',
        empty: 'Belum ada transaksi invoice kasir tercatat hari ini.',
        columns: {
            guarantor: 'Penjamin',
            count: 'Invoice',
            billed: 'Total Tagihan',
            paid: 'Realisasi Terbayar',
            status: 'Status',
        },
    },
} as const;
