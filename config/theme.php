<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Tipe konfigurasi tema
    |--------------------------------------------------------------------------
    |
    | Tema global berlaku untuk seluruh pengguna (termasuk halaman login) dan
    | hanya dapat diubah oleh pemegang izin yang ditentukan. Tema akun hanya
    | menimpa tema global untuk pengguna yang sedang masuk.
    |
    */
    'scopes' => [
        'global' => [
            'label' => 'Global',
            'permission' => 'rbac.setting.theme',
        ],
        'account' => [
            'label' => 'Akun saya',
            'permission' => null,
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Token yang boleh diubah
    |--------------------------------------------------------------------------
    |
    | Hanya token semantik di bawah ini yang boleh ditimpa dari database.
    | Seluruh token warna lain (card, muted, border, sidebar, chart, dan
    | sebagainya) dihitung server dari primary, accent, dan background agar
    | kontras dan konsistensi tetap terjaga. UI menyediakan preset dan editor
    | warna kustom yang memakai kolom override ini.
    |
    */
    'tokens' => [
        'primary' => [
            'label' => 'Warna utama',
            'type' => 'color',
            'derives' => [
                'primary-foreground' => 'contrast',
                'ring' => 'copy',
                'sidebar-primary' => 'copy',
                'sidebar-primary-foreground' => 'contrast',
                'chart-1' => 'copy',
            ],
        ],
        'accent' => [
            'label' => 'Warna aksen',
            'type' => 'color',
            'derives' => [
                'accent-foreground' => 'contrast',
            ],
        ],
        'background' => [
            'label' => 'Warna latar',
            'type' => 'color',
            'derives' => [
                'foreground' => 'contrast',
                'card-foreground' => 'contrast',
                'popover-foreground' => 'contrast',
                'sidebar-foreground' => 'contrast',
            ],
        ],
        'radius' => [
            'label' => 'Radius sudut',
            'type' => 'length',
            'min' => 0,
            'max' => 20,
            'unit' => 'px',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Preset tema
    |--------------------------------------------------------------------------
    |
    | Preset mengisi nilai light dan dark sekaligus. Pengguna hanya memilih
    | preset di UI; nilai override tetap dapat diisi lewat database.
    |
    */
    'presets' => [
        'klinis' => [
            'label' => 'appearance.presets.klinis',
            'light' => [
                'primary' => '#1c3f73',
                'accent' => '#dbe7f5',
                'background' => '#f4f6fa',
                'radius' => 10,
            ],
            'dark' => [
                'primary' => '#9ec1f0',
                'accent' => '#1e3a5f',
                'background' => '#0d1524',
                'radius' => 10,
            ],
        ],
        'teal' => [
            'label' => 'appearance.presets.teal',
            'light' => [
                'primary' => '#0f766e',
                'accent' => '#ccfbf1',
                'background' => '#f2f8f7',
                'radius' => 10,
            ],
            'dark' => [
                'primary' => '#5eead4',
                'accent' => '#134e4a',
                'background' => '#0a1a19',
                'radius' => 10,
            ],
        ],
        'marun' => [
            'label' => 'appearance.presets.marun',
            'light' => [
                'primary' => '#7a1f3d',
                'accent' => '#fce7f0',
                'background' => '#faf5f7',
                'radius' => 10,
            ],
            'dark' => [
                'primary' => '#f0a3c0',
                'accent' => '#4c1226',
                'background' => '#1a0d13',
                'radius' => 10,
            ],
        ],
        'grafit' => [
            'label' => 'appearance.presets.grafit',
            'light' => [
                'primary' => '#334155',
                'accent' => '#e2e8f0',
                'background' => '#f4f5f7',
                'radius' => 8,
            ],
            'dark' => [
                'primary' => '#cbd5e1',
                'accent' => '#334155',
                'background' => '#11151b',
                'radius' => 8,
            ],
        ],
        'surya' => [
            'label' => 'appearance.presets.surya',
            'light' => [
                'primary' => '#c2410c',
                'accent' => '#ffedd5',
                'background' => '#fff7ed',
                'radius' => 12,
            ],
            'dark' => [
                'primary' => '#fb923c',
                'accent' => '#7c2d12',
                'background' => '#1c120b',
                'radius' => 12,
            ],
        ],
        'samudra' => [
            'label' => 'appearance.presets.samudra',
            'light' => [
                'primary' => '#2563eb',
                'accent' => '#bae6fd',
                'background' => '#f0f9ff',
                'radius' => 12,
            ],
            'dark' => [
                'primary' => '#60a5fa',
                'accent' => '#1e3a8a',
                'background' => '#0c1626',
                'radius' => 12,
            ],
        ],
        'violet' => [
            'label' => 'appearance.presets.violet',
            'light' => [
                'primary' => '#7c3aed',
                'accent' => '#e9d5ff',
                'background' => '#faf5ff',
                'radius' => 12,
            ],
            'dark' => [
                'primary' => '#a78bfa',
                'accent' => '#4c1d95',
                'background' => '#171126',
                'radius' => 12,
            ],
        ],
        'zamrud' => [
            'label' => 'appearance.presets.zamrud',
            'light' => [
                'primary' => '#047857',
                'accent' => '#a7f3d0',
                'background' => '#f0fdf4',
                'radius' => 12,
            ],
            'dark' => [
                'primary' => '#34d399',
                'accent' => '#064e3b',
                'background' => '#081a14',
                'radius' => 12,
            ],
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Validasi kontras
    |--------------------------------------------------------------------------
    |
    | Warna teks di atas token dihitung dari kandidat dengan rasio kontras
    | tertinggi. Nilai yang tidak memenuhi minimum ditolak saat validasi.
    |
    */
    'contrast' => [
        'minimum' => 4.5,
        'candidates' => ['#ffffff', '#0b1220'],
    ],

    /*
    |--------------------------------------------------------------------------
    | Konstanta derivasi tema
    |--------------------------------------------------------------------------
    |
    | Nilai ini dipakai server untuk menurunkan token turunan dan juga dikirim
    | ke frontend agar pratinjau warna kustom memakai rumus yang sama.
    |
    */
    'derivation' => [
        'surface' => '#ffffff',
        'destructive' => [
            'light' => '#b91c1c',
            'dark' => '#f87171',
        ],
    ],

    /*
    |--------------------------------------------------------------------------
    | Cache tema global
    |--------------------------------------------------------------------------
    |
    | Tema global dibaca pada setiap request, termasuk halaman login. Hasil
    | resolusi disimpan di cache dan dihapus saat pengaturan tema diubah.
    |
    */
    'cache' => [
        'key' => 'simrs.theme.global',
        'ttl' => 3600,
    ],
];
