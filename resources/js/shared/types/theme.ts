export type AppearanceMode = 'light' | 'dark' | 'system';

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
