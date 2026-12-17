import { useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { ThemePresetPicker } from '@/shared/components/theme-preset-picker';
import { ThemePreview } from '@/shared/components/theme-preview';
import { route } from '@/shared/lib/route';
import type { ResolvedTheme, ThemePreset } from '@/shared/types/theme';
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
    globalThemePreset: string | null;
    globalTheme: ResolvedTheme;
    presets: ThemePreset[];
};

export function AppearanceForm({
    themePreset,
    globalThemePreset,
    globalTheme,
    presets,
}: Props) {
    const { t } = useTranslation(['appearance', 'common']);
    const { data, setData, post, processing, errors } = useForm<{
        theme_preset: string | null;
    }>({
        theme_preset: themePreset,
    });

    const globalPreset = presets.find(
        (preset) => preset.key === globalThemePreset,
    );
    const globalLabel =
        globalPreset?.label ?? globalThemePreset ?? t('presets.inherit');

    const selectedPreset = data.theme_preset
        ? presets.find((preset) => preset.key === data.theme_preset)
        : null;

    const previewLight = selectedPreset?.light ?? globalTheme.light;
    const previewDark = selectedPreset?.dark ?? globalTheme.dark;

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
                        <ThemePresetPicker
                            name="theme_preset"
                            legend={t('account.paletteTitle')}
                            description={t('account.paletteDescription')}
                            presets={presets}
                            value={data.theme_preset}
                            onChange={(value) => setData('theme_preset', value)}
                            allowInherit
                            inheritLabel={t('presets.inherit')}
                            inheritDescription={t('account.inheritHint', {
                                preset: globalLabel,
                            })}
                            error={errors.theme_preset}
                        />
                        <ThemePreview light={previewLight} dark={previewDark} />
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
