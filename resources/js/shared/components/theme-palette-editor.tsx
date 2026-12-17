import { useTranslation } from 'react-i18next';

import { ThemeColorEditor } from '@/shared/components/theme-color-editor';
import { ThemePresetPicker } from '@/shared/components/theme-preset-picker';
import { ThemePreview } from '@/shared/components/theme-preview';
import {
    CUSTOM_THEME_PALETTE,
    resolveThemeVariables,
    selectThemePalette,
    updatePaletteToken,
} from '@/shared/lib/theme';
import type {
    ResolvedTheme,
    ThemeBaseTokens,
    ThemeDerivationConfig,
    ThemeMode,
    ThemePaletteValue,
    ThemePreset,
} from '@/shared/types/theme';

type Props = {
    legend: string;
    description?: string;
    presets: ThemePreset[];
    value: ThemePaletteValue;
    onChange: (value: ThemePaletteValue) => void;
    derivation: ThemeDerivationConfig;
    allowInherit?: boolean;
    inheritLabel?: string;
    inheritDescription?: string;
    inheritTheme?: ResolvedTheme | null;
    errors?: Record<string, string | undefined>;
};

export function ThemePaletteEditor({
    legend,
    description,
    presets,
    value,
    onChange,
    derivation,
    allowInherit = false,
    inheritLabel,
    inheritDescription,
    inheritTheme = null,
    errors,
}: Props) {
    const { t } = useTranslation('appearance');

    const customLight = resolveThemeVariables(value.light, 'light', derivation);
    const customDark = resolveThemeVariables(value.dark, 'dark', derivation);

    const selectedPreset = value.selection
        ? presets.find((preset) => preset.key === value.selection)
        : undefined;
    const previewLight =
        value.selection === null
            ? (inheritTheme?.light ?? customLight)
            : value.selection === CUSTOM_THEME_PALETTE
              ? customLight
              : (selectedPreset?.light ?? customLight);
    const previewDark =
        value.selection === null
            ? (inheritTheme?.dark ?? customDark)
            : value.selection === CUSTOM_THEME_PALETTE
              ? customDark
              : (selectedPreset?.dark ?? customDark);

    const overridesError =
        errors?.theme_overrides ??
        errors?.['theme_overrides.light'] ??
        errors?.['theme_overrides.dark'];

    function handleSelection(selection: string | null) {
        onChange(selectThemePalette(value, selection, presets, inheritTheme));
    }

    function handleTokenChange(
        mode: ThemeMode,
        token: keyof ThemeBaseTokens,
        tokenValue: string | number,
    ) {
        onChange(updatePaletteToken(value, mode, token, tokenValue));
    }

    return (
        <div className="space-y-5">
            <ThemePresetPicker
                name="theme_palette"
                legend={legend}
                description={description}
                presets={presets}
                value={value.selection}
                onChange={handleSelection}
                allowInherit={allowInherit}
                inheritLabel={inheritLabel}
                inheritDescription={inheritDescription}
                allowCustom
                customLabel={t('custom.optionLabel')}
                customDescription={t('custom.optionDescription')}
                customLight={customLight}
                customDark={customDark}
                error={errors?.theme_preset}
            />

            {value.selection === CUSTOM_THEME_PALETTE && (
                <>
                    <ThemeColorEditor
                        light={value.light}
                        dark={value.dark}
                        onChange={handleTokenChange}
                        errors={errors}
                    />
                    {overridesError && (
                        <p className="text-xs text-destructive">
                            {overridesError}
                        </p>
                    )}
                </>
            )}

            <ThemePreview light={previewLight} dark={previewDark} />
        </div>
    );
}
