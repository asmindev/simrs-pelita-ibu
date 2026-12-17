export const appearance = {
    global: {
        headTitle: 'Tema Tampilan Sistem — SIMRS',
        title: 'Tema Tampilan Sistem',
        description:
            'Pilih palet warna yang digunakan seluruh pengguna aplikasi, termasuk halaman masuk.',
        cardTitle: 'Palet Warna Global',
        cardDescription:
            'Perubahan berlaku untuk semua pengguna yang mengikuti tema rumah sakit.',
        submit: 'Simpan Tema Global',
    },
    account: {
        headTitle: 'Tampilan Akun — SIMRS',
        title: 'Tampilan Akun',
        description:
            'Atur mode terang/gelap dan palet warna khusus untuk akun Anda.',
        cardTitle: 'Preferensi Tampilan',
        cardDescription:
            'Preferensi disimpan di akun sehingga tersinkron di semua perangkat.',
        modeTitle: 'Mode tampilan',
        modeDescription:
            'Pilih tampilan terang, gelap, atau ikuti pengaturan perangkat.',
        paletteTitle: 'Palet warna akun',
        paletteDescription:
            'Pilih palet khusus atau ikuti palet yang ditetapkan rumah sakit.',
        submit: 'Simpan Palet Akun',
        inheritHint: 'Ikuti tema rumah sakit ({{preset}}).',
    },
    mode: {
        light: 'Terang',
        dark: 'Gelap',
        system: 'Sistem',
        lightDescription: 'Selalu tampil terang',
        darkDescription: 'Selalu tampil gelap',
        systemDescription: 'Mengikuti preferensi perangkat',
    },
    presets: {
        title: 'Palet Warna',
        description: 'Pilih salah satu palet yang tersedia.',
        inherit: 'Ikuti tema rumah sakit',
        inheritHint: 'Mengikuti palet global ({{preset}}).',
        selected: 'Dipilih',
        light: 'Terang',
        dark: 'Gelap',
    },
    custom: {
        optionLabel: 'Warna Kustom',
        optionDescription: 'Atur sendiri warna utama, aksen, dan latar',
        title: 'Atur Warna Sendiri',
        description:
            'Ubah warna dasar untuk mode terang dan gelap. Warna lain dihitung otomatis agar kontras tetap terjaga.',
        light: 'Mode Terang',
        dark: 'Mode Gelap',
        primary: 'Warna utama',
        accent: 'Warna aksen',
        background: 'Warna latar',
        radius: 'Radius sudut',
        radiusUnit: 'px',
        hexPlaceholder: '#RRGGBB',
    },
    preview: {
        title: 'Pratinjau',
        description: 'Gambaran tampilan palet pada mode terang dan gelap.',
        light: 'Mode Terang',
        dark: 'Mode Gelap',
        sampleTitle: 'Ringkasan Kunjungan',
        sampleDescription: 'Contoh tampilan komponen antarmuka.',
        sampleAction: 'Simpan',
        sampleSecondary: 'Batal',
        sampleBadge: 'Terjadwal',
        sampleLabel: 'Pasien',
        sampleValue: 'Ani Lestari',
        navDashboard: 'Dashboard',
        navPatients: 'Pasien',
        navSettings: 'Pengaturan',
    },
} as const;
