import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import type { ThemePreset } from '@/shared/types/theme';

import { ThemeForm } from './components/theme-form';

type Props = {
    themePreset: string | null;
    presets: ThemePreset[];
};

export default function SettingThemeIndex({ themePreset, presets }: Props) {
    const { t } = useTranslation('appearance');

    return (
        <div className="space-y-4">
            <Head title={t('global.headTitle')} />
            <div className="space-y-1">
                <h1 className="text-lg font-semibold text-foreground">
                    {t('global.title')}
                </h1>
                <p className="text-sm text-muted-foreground">
                    {t('global.description')}
                </p>
            </div>
            <ThemeForm themePreset={themePreset} presets={presets} />
        </div>
    );
}
