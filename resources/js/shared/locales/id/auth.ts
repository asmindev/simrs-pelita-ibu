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
} as const;
