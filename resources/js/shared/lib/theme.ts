import type {
    ResolvedTheme,
    ThemeBaseTokens,
    ThemeDerivationConfig,
    ThemeFormData,
    ThemeMode,
    ThemeOverrides,
    ThemePaletteValue,
    ThemePreset,
    ThemeTokenOverrides,
    ThemeVariables,
} from '@/shared/types/theme';

export const CUSTOM_THEME_PALETTE = 'custom';

const HEX_COLOR_PATTERN = /^#[0-9a-fA-F]{6}$/;

export function isHexColor(value: string): boolean {
    return HEX_COLOR_PATTERN.test(value);
}

function hexToRgb(color: string): [number, number, number] | null {
    if (!isHexColor(color)) {
        return null;
    }

    const hex = color.slice(1);

    return [
        Number.parseInt(hex.slice(0, 2), 16),
        Number.parseInt(hex.slice(2, 4), 16),
        Number.parseInt(hex.slice(4, 6), 16),
    ];
}

function luminance(color: string): number {
    const rgb = hexToRgb(color);

    if (!rgb) {
        return 0;
    }

    const [red, green, blue] = rgb.map((channel) => {
        const value = channel / 255;

        return value <= 0.04045
            ? value / 12.92
            : ((value + 0.055) / 1.055) ** 2.4;
    });

    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first: string, second: string): number {
    const firstLuminance = luminance(first);
    const secondLuminance = luminance(second);
    const lightest = Math.max(firstLuminance, secondLuminance);
    const darkest = Math.min(firstLuminance, secondLuminance);

    return (lightest + 0.05) / (darkest + 0.05);
}

function bestContrast(color: string, candidates: string[]): string {
    let best = candidates[0] ?? color;
    let bestRatio = -1;

    for (const candidate of candidates) {
        const ratio = contrastRatio(color, candidate);

        if (ratio > bestRatio) {
            best = candidate;
            bestRatio = ratio;
        }
    }

    return best;
}

function mix(base: string, basePercentage: number, other: string): string {
    return `color-mix(in oklch, ${base} ${basePercentage}%, ${other} ${100 - basePercentage}%)`;
}

function normalizeTokenOverrides(
    overrides: ThemeTokenOverrides | null | undefined,
): Partial<ThemeBaseTokens> {
    if (!overrides) {
        return {};
    }

    const normalized: Partial<ThemeBaseTokens> = {};

    if (
        typeof overrides.primary === 'string' &&
        isHexColor(overrides.primary)
    ) {
        normalized.primary = overrides.primary;
    }

    if (typeof overrides.accent === 'string' && isHexColor(overrides.accent)) {
        normalized.accent = overrides.accent;
    }

    if (
        typeof overrides.background === 'string' &&
        isHexColor(overrides.background)
    ) {
        normalized.background = overrides.background;
    }

    if (
        typeof overrides.radius === 'number' &&
        Number.isInteger(overrides.radius) &&
        overrides.radius >= 0 &&
        overrides.radius <= 20
    ) {
        normalized.radius = overrides.radius;
    }

    return normalized;
}

function hasTokenOverrides(
    overrides: ThemeTokenOverrides | null | undefined,
): boolean {
    return Object.keys(normalizeTokenOverrides(overrides)).length > 0;
}

export function baseTokensFromVariables(
    variables: ThemeVariables,
    fallbackRadius = 10,
): ThemeBaseTokens {
    const radius = Number.parseInt(variables['--radius'] ?? '', 10);

    return {
        primary: variables['--primary'] ?? '',
        accent: variables['--accent'] ?? '',
        background: variables['--background'] ?? '',
        radius: Number.isFinite(radius) ? radius : fallbackRadius,
    };
}

function baseTokensFromPreset(preset: ThemePreset): {
    light: ThemeBaseTokens;
    dark: ThemeBaseTokens;
} {
    return {
        light: baseTokensFromVariables(preset.light),
        dark: baseTokensFromVariables(preset.dark),
    };
}

type CreateThemePaletteParams = {
    presets: ThemePreset[];
    themePreset: string | null;
    themeOverrides?: ThemeOverrides | null;
    allowInherit?: boolean;
    fallbackPreset?: string | null;
    inheritTheme?: ResolvedTheme | null;
};

export function createThemePalette({
    presets,
    themePreset,
    themeOverrides,
    allowInherit = false,
    fallbackPreset = null,
    inheritTheme = null,
}: CreateThemePaletteParams): ThemePaletteValue {
    const fallbackPresetKey = fallbackPreset ?? presets[0]?.key ?? '';
    const basePresetKey = themePreset ?? fallbackPresetKey;
    const basePreset =
        presets.find((preset) => preset.key === basePresetKey) ?? presets[0];

    const baseTokens = basePreset
        ? baseTokensFromPreset(basePreset)
        : {
              light: {
                  primary: '',
                  accent: '',
                  background: '',
                  radius: 10,
              },
              dark: {
                  primary: '',
                  accent: '',
                  background: '',
                  radius: 10,
              },
          };

    const inheritTokens = inheritTheme
        ? {
              light: baseTokensFromVariables(inheritTheme.light),
              dark: baseTokensFromVariables(inheritTheme.dark),
          }
        : baseTokens;

    const lightOverrides = normalizeTokenOverrides(themeOverrides?.light);
    const darkOverrides = normalizeTokenOverrides(themeOverrides?.dark);
    const hasOverrides =
        hasTokenOverrides(themeOverrides?.light) ||
        hasTokenOverrides(themeOverrides?.dark);

    if (hasOverrides) {
        return {
            selection: CUSTOM_THEME_PALETTE,
            preset: basePresetKey,
            light: { ...baseTokens.light, ...lightOverrides },
            dark: { ...baseTokens.dark, ...darkOverrides },
        };
    }

    if (allowInherit && themePreset === null) {
        return {
            selection: null,
            preset: basePresetKey,
            light: inheritTokens.light,
            dark: inheritTokens.dark,
        };
    }

    return {
        selection: basePresetKey,
        preset: basePresetKey,
        light: baseTokens.light,
        dark: baseTokens.dark,
    };
}

export function selectThemePalette(
    value: ThemePaletteValue,
    selection: string | null,
    presets: ThemePreset[],
    inheritTheme?: ResolvedTheme | null,
): ThemePaletteValue {
    if (selection === value.selection) {
        return value;
    }

    if (selection === null || selection === CUSTOM_THEME_PALETTE) {
        if (selection === null && inheritTheme) {
            return {
                ...value,
                selection: null,
                light: baseTokensFromVariables(inheritTheme.light),
                dark: baseTokensFromVariables(inheritTheme.dark),
            };
        }

        return { ...value, selection };
    }

    const preset = presets.find((item) => item.key === selection);

    if (!preset) {
        return value;
    }

    const tokens = baseTokensFromPreset(preset);

    return {
        selection,
        preset: selection,
        light: tokens.light,
        dark: tokens.dark,
    };
}

function updateBaseToken(
    base: ThemeBaseTokens,
    token: keyof ThemeBaseTokens,
    tokenValue: string | number,
): ThemeBaseTokens {
    if (token === 'radius') {
        return { ...base, radius: Number(tokenValue) };
    }

    return { ...base, [token]: String(tokenValue) };
}

export function updatePaletteToken(
    value: ThemePaletteValue,
    mode: ThemeMode,
    token: keyof ThemeBaseTokens,
    tokenValue: string | number,
): ThemePaletteValue {
    const light =
        mode === 'light'
            ? updateBaseToken(value.light, token, tokenValue)
            : value.light;
    const dark =
        mode === 'dark'
            ? updateBaseToken(value.dark, token, tokenValue)
            : value.dark;

    return { ...value, light, dark };
}

export function toThemeFormData(value: ThemePaletteValue): ThemeFormData {
    if (value.selection === null) {
        return { theme_preset: null, theme_overrides: null };
    }

    if (value.selection === CUSTOM_THEME_PALETTE) {
        return {
            theme_preset: value.preset,
            theme_overrides: {
                light: { ...value.light },
                dark: { ...value.dark },
            },
        };
    }

    return { theme_preset: value.selection, theme_overrides: null };
}

export function resolveThemeVariables(
    base: ThemeBaseTokens,
    mode: ThemeMode,
    config: ThemeDerivationConfig,
): ThemeVariables {
    const isDark = mode === 'dark';
    const foreground = bestContrast(base.background, config.contrastCandidates);
    const primaryForeground = bestContrast(
        base.primary,
        config.contrastCandidates,
    );
    const accentForeground = bestContrast(
        base.accent,
        config.contrastCandidates,
    );
    const destructive = config.destructive[mode];
    const destructiveForeground = bestContrast(
        destructive,
        config.contrastCandidates,
    );

    const card = mix(base.background, isDark ? 90 : 55, config.surface);
    const popover = mix(base.background, isDark ? 86 : 35, config.surface);
    const sidebar = mix(base.background, isDark ? 93 : 45, config.surface);
    const muted = mix(base.background, isDark ? 76 : 93, foreground);
    const border = mix(base.background, isDark ? 82 : 86, foreground);
    const secondary = mix(base.accent, 70, base.background);
    const mutedForeground = mix(foreground, 65, muted);

    return {
        '--radius': `${base.radius}px`,
        '--background': base.background,
        '--foreground': foreground,
        '--card': card,
        '--card-foreground': foreground,
        '--popover': popover,
        '--popover-foreground': foreground,
        '--primary': base.primary,
        '--primary-foreground': primaryForeground,
        '--secondary': secondary,
        '--secondary-foreground': accentForeground,
        '--muted': muted,
        '--muted-foreground': mutedForeground,
        '--accent': base.accent,
        '--accent-foreground': accentForeground,
        '--destructive': destructive,
        '--destructive-foreground': destructiveForeground,
        '--border': border,
        '--input': border,
        '--ring': base.primary,
        '--chart-1': base.primary,
        '--chart-2': mix(base.primary, 70, foreground),
        '--chart-3': mix(base.primary, 55, base.background),
        '--chart-4': destructive,
        '--chart-5': mix(base.accent, 60, foreground),
        '--sidebar': sidebar,
        '--sidebar-foreground': foreground,
        '--sidebar-primary': base.primary,
        '--sidebar-primary-foreground': primaryForeground,
        '--sidebar-accent': mix(base.accent, 75, base.background),
        '--sidebar-accent-foreground': accentForeground,
        '--sidebar-border': border,
        '--sidebar-ring': base.primary,
    };
}
