import { useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ThemePaletteEditor } from '@/shared/components/theme-palette-editor';
import { route } from '@/shared/lib/route';
import { createThemePalette, toThemeFormData } from '@/shared/lib/theme';
import type {
    ResolvedTheme,
    ThemeDerivationConfig,
    ThemeFormData,
    ThemeOverrides,
    ThemePaletteValue,
    ThemePreset,
} from '@/shared/types/theme';
import { Button } from '@/shared/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from '@/shared/ui/card';

import { AppearanceModePicker } from './appearance-mode-picker';

type Props = {
    themePreset: string | null;
    themeOverrides: ThemeOverrides;
    globalThemePreset: string | null;
    globalTheme: ResolvedTheme;
    presets: ThemePreset[];
    themeDerivation: ThemeDerivationConfig;
};

export function AppearanceForm({
    themePreset,
    themeOverrides,
    globalThemePreset,
    globalTheme,
    presets,
    themeDerivation,
}: Props) {
    const { t } = useTranslation(['appearance', 'common']);
    const [palette, setPalette] = useState<ThemePaletteValue>(() =>
        createThemePalette({
            presets,
            themePreset,
            themeOverrides,
            allowInherit: true,
            fallbackPreset: globalThemePreset,
            inheritTheme: globalTheme,
        }),
    );
    const { setData, post, processing, errors } = useForm<ThemeFormData>(
        toThemeFormData(palette),
    );

    const globalPreset = presets.find(
        (preset) => preset.key === globalThemePreset,
    );
    const globalLabel =
        globalPreset?.label ?? globalThemePreset ?? t('presets.inherit');

    function handlePaletteChange(next: ThemePaletteValue) {
        setPalette(next);
        setData(toThemeFormData(next));
    }

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        post(route('account.appearance.update'), {
            preserveScroll: true,
        });
    }

    return (
        <div className="space-y-4">
            <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border pb-3">
                    <CardTitle className="text-sm font-semibold text-foreground">
                        {t('account.modeTitle')}
                    </CardTitle>
                    <CardDescription>
                        {t('account.modeDescription')}
                    </CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                    <AppearanceModePicker />
                </CardContent>
            </Card>

            <form onSubmit={handleSubmit} className="space-y-4">
                <Card className="border-border bg-card shadow-xs">
                    <CardHeader className="border-b border-border pb-3">
                        <CardTitle className="text-sm font-semibold text-foreground">
                            {t('account.cardTitle')}
                        </CardTitle>
                        <CardDescription>
                            {t('account.cardDescription')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-5 pt-4">
                        <ThemePaletteEditor
                            legend={t('account.paletteTitle')}
                            description={t('account.paletteDescription')}
                            presets={presets}
                            value={palette}
                            onChange={handlePaletteChange}
                            derivation={themeDerivation}
                            allowInherit
                            inheritLabel={t('presets.inherit')}
                            inheritDescription={t('account.inheritHint', {
                                preset: globalLabel,
                            })}
                            inheritTheme={globalTheme}
                            errors={
                                errors as Record<string, string | undefined>
                            }
                        />
                    </CardContent>
                    <CardFooter className="justify-end">
                        <Button type="submit" disabled={processing}>
                            <Save className="size-4" />
                            {processing
                                ? t('actions.saving', { ns: 'common' })
                                : t('account.submit')}
                        </Button>
                    </CardFooter>
                </Card>
            </form>
        </div>
    );
}
