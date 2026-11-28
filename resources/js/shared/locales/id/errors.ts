export const errors = {
    forbidden: {
        title: 'Akses ditolak',
        description: 'Anda tidak memiliki izin untuk membuka halaman ini.',
    },
    notFound: {
        title: 'Halaman tidak ditemukan',
        description: 'Halaman yang Anda cari tidak tersedia.',
    },
    serverError: {
        title: 'Terjadi kesalahan',
        description: 'Terjadi kesalahan pada server. Silakan coba lagi.',
    },
} as const;
