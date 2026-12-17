import { useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ThemePaletteEditor } from '@/shared/components/theme-palette-editor';
import { route } from '@/shared/lib/route';
import { createThemePalette, toThemeFormData } from '@/shared/lib/theme';
import type {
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

type Props = {
    themePreset: string | null;
    themeOverrides: ThemeOverrides;
    presets: ThemePreset[];
    themeDerivation: ThemeDerivationConfig;
};

export function ThemeForm({
    themePreset,
    themeOverrides,
    presets,
    themeDerivation,
}: Props) {
    const { t } = useTranslation(['appearance', 'common']);
    const [palette, setPalette] = useState<ThemePaletteValue>(() =>
        createThemePalette({ presets, themePreset, themeOverrides }),
    );
    const { setData, post, processing, errors } = useForm<ThemeFormData>(
        toThemeFormData(palette),
    );

    function handlePaletteChange(next: ThemePaletteValue) {
        setPalette(next);
        setData(toThemeFormData(next));
    }

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        post(route('settings.theme.update'), {
            preserveScroll: true,
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Card className="border-border bg-card shadow-xs">
                <CardHeader className="border-b border-border pb-3">
                    <CardTitle className="text-sm font-semibold text-foreground">
                        {t('global.cardTitle')}
                    </CardTitle>
                    <CardDescription>
                        {t('global.cardDescription')}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-5 pt-4">
                    <ThemePaletteEditor
                        legend={t('presets.title')}
                        description={t('presets.description')}
                        presets={presets}
                        value={palette}
                        onChange={handlePaletteChange}
                        derivation={themeDerivation}
                        errors={errors as Record<string, string | undefined>}
                    />
                </CardContent>
                <CardFooter className="justify-end">
                    <Button type="submit" disabled={processing}>
                        <Save className="size-4" />
                        {processing
                            ? t('actions.saving', { ns: 'common' })
                            : t('global.submit')}
                    </Button>
                </CardFooter>
            </Card>
        </form>
    );
}
