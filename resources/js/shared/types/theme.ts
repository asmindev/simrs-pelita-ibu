export type AppearanceMode = 'light' | 'dark' | 'system';

export type ThemeMode = 'light' | 'dark';

export type ThemeVariables = Record<string, string>;

export type ThemePreset = {
    key: string;
    label: string;
    light: ThemeVariables;
    dark: ThemeVariables;
};

export type ResolvedTheme = {
    preset: string | null;
    light: ThemeVariables;
    dark: ThemeVariables;
};

export type ThemeBaseTokens = {
    primary: string;
    accent: string;
    background: string;
    radius: number;
};

export type ThemeTokenOverrides = {
    primary?: string | null;
    accent?: string | null;
    background?: string | null;
    radius?: number | null;
};

export type ThemeOverrides = {
    light?: ThemeTokenOverrides | null;
    dark?: ThemeTokenOverrides | null;
};

export type ThemeFormData = {
    theme_preset: string | null;
    theme_overrides: ThemeOverrides | null;
};

export type ThemePaletteValue = {
    selection: string | null;
    preset: string;
    light: ThemeBaseTokens;
    dark: ThemeBaseTokens;
};

export type ThemeDerivationConfig = {
    contrastCandidates: string[];
    surface: string;
    destructive: Record<ThemeMode, string>;
};
