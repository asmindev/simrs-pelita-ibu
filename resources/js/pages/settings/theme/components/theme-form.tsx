import { useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import { type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { ThemePresetPicker } from '@/shared/components/theme-preset-picker';
import { ThemePreview } from '@/shared/components/theme-preview';
import { route } from '@/shared/lib/route';
import type { ThemePreset } from '@/shared/types/theme';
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
    presets: ThemePreset[];
};

export function ThemeForm({ themePreset, presets }: Props) {
    const { t } = useTranslation(['appearance', 'common']);
    const initialPreset = themePreset ?? presets[0]?.key ?? '';
    const { data, setData, post, processing, errors } = useForm({
        theme_preset: initialPreset,
    });

    const selectedPreset =
        presets.find((preset) => preset.key === data.theme_preset) ??
        presets[0];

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
                    <ThemePresetPicker
                        name="theme_preset"
                        legend={t('presets.title')}
                        description={t('presets.description')}
                        presets={presets}
                        value={data.theme_preset || null}
                        onChange={(value) =>
                            setData('theme_preset', value ?? '')
                        }
                        error={errors.theme_preset}
                    />
                    {selectedPreset && (
                        <ThemePreview
                            light={selectedPreset.light}
                            dark={selectedPreset.dark}
                        />
                    )}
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
