export const auth = {
    login: {
        headTitle: 'Masuk',
        welcomeTitle: 'Masuk ke SIMRS',
        description: 'Gunakan akun staf rumah sakit Anda untuk melanjutkan.',
        emailLabel: 'Email',
        emailPlaceholder: 'nama@rumahsakit.id',
        passwordLabel: 'Password',
        showPassword: 'Tampilkan password',
        hidePassword: 'Sembunyikan password',
        forgotPassword: 'Lupa password?',
        rememberMe: 'Ingat saya di perangkat ini',
        submit: 'Masuk',
        submitting: 'Memproses...',
        watchTutorial: 'Lihat Video Tutorial',
        brandTitle:
            'Catatan pasien yang rapi, dari pendaftaran sampai pembayaran.',
        brandDescription:
            'Pendaftaran, rekam medis, rawat inap, farmasi, dan kasir tersambung dalam satu alur kerja.',
        featureRecordsTitle: 'Rekam medis terintegrasi',
        featureRecordsDescription:
            'Riwayat kunjungan, diagnosis, dan tindakan pasien tersimpan dalam satu riwayat.',
        featureScheduleTitle: 'Antrean dan jadwal',
        featureScheduleDescription:
            'Pendaftaran, jadwal dokter, dan antrean unit mengikuti data yang sama.',
        featureBillingTitle: 'Farmasi dan kasir',
        featureBillingDescription:
            'Resep, stok obat, dan tagihan pasien tercatat tanpa input ulang.',
        secureNote:
            'Akses khusus staf rumah sakit. Setiap aktivitas tercatat di log audit.',
        copyright: '© {{year}} {{app}}. Seluruh hak cipta dilindungi.',
    },
    forgotPassword: {
        headTitle: 'Lupa Password',
        title: 'Lupa Password',
        description:
            'Masukkan email akun Anda. Kami akan mengirimkan tautan untuk mengatur ulang password.',
        emailLabel: 'Email',
        emailPlaceholder: 'nama@rumahsakit.id',
        submit: 'Kirim Tautan Reset',
        submitting: 'Mengirim...',
        backToLogin: 'Kembali ke halaman masuk',
    },
    resetPassword: {
        headTitle: 'Atur Ulang Password',
        title: 'Atur Ulang Password',
        description: 'Tentukan password baru untuk akun rumah sakit Anda',
        emailLabel: 'Email',
        passwordLabel: 'Password Baru',
        confirmPasswordLabel: 'Konfirmasi Password Baru',
        submit: 'Simpan Password Baru',
        submitting: 'Menyimpan...',
        backToLogin: 'Kembali ke halaman masuk',
    },
    tutorial: {
        headTitle: 'Video Tutorial SIMRS',
        badge: 'Panduan Pengguna',
        title: 'Video Tutorial Alur Layanan Pasien',
        description:
            'Panduan lengkap bernarasi dari penerimaan pasien di loket pendaftaran, pemeriksaan klinis dokter (EMR), hingga pembayaran di kasir.',
        durationBadge: 'Durasi 1:38 • 3 Role Utama',
        backToLogin: 'Kembali ke Halaman Masuk',
        downloadLabel: 'Unduh Video (MP4)',
        unsupportedVideo: 'Browser Anda tidak mendukung pemutar video HTML5.',
        stepsTitle: 'Ringkasan Alur di Video',
        step1Title: '1. Petugas Pendaftaran',
        step1Desc:
            'Registrasi pasien ke poliklinik, terbitkan tiket antrean, panggil pasien, dan mulai layanan.',
        step2Title: '2. Dokter Poliklinik (EMR)',
        step2Desc:
            'Isi tanda vital & catatan SOAP, finalisasi rekam medis, tambah diagnosis ICD-10 & tindakan ICD-9, lalu selesaikan konsultasi.',
        step3Title: '3. Kasir & Billing',
        step3Desc:
            'Periksa rincian tagihan, terima pembayaran tunai hingga lunas, dan lihat riwayat kuitansi.',
    },
} as const;
