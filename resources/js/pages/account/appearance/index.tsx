import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import type { ResolvedTheme, ThemePreset } from '@/shared/types/theme';

import { AppearanceForm } from './components/appearance-form';

type Props = {
    themePreset: string | null;
    globalThemePreset: string | null;
    globalTheme: ResolvedTheme;
    presets: ThemePreset[];
};

export default function AccountAppearanceIndex({
    themePreset,
    globalThemePreset,
    globalTheme,
    presets,
}: Props) {
    const { t } = useTranslation('appearance');

    return (
        <div className="space-y-4">
            <Head title={t('account.headTitle')} />
            <div className="space-y-1">
                <h1 className="text-lg font-semibold text-foreground">
                    {t('account.title')}
                </h1>
                <p className="text-sm text-muted-foreground">
                    {t('account.description')}
                </p>
            </div>
            <AppearanceForm
                themePreset={themePreset}
                globalThemePreset={globalThemePreset}
                globalTheme={globalTheme}
                presets={presets}
            />
        </div>
    );
}
