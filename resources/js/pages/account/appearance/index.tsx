import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import type {
    ResolvedTheme,
    ThemeDerivationConfig,
    ThemeOverrides,
    ThemePreset,
} from '@/shared/types/theme';

import { AppearanceForm } from './components/appearance-form';

type Props = {
    themePreset: string | null;
    themeOverrides: ThemeOverrides;
    globalThemePreset: string | null;
    globalTheme: ResolvedTheme;
    presets: ThemePreset[];
    themeDerivation: ThemeDerivationConfig;
};

export default function AccountAppearanceIndex({
    themePreset,
    themeOverrides,
    globalThemePreset,
    globalTheme,
    presets,
    themeDerivation,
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
                themeOverrides={themeOverrides}
                globalThemePreset={globalThemePreset}
                globalTheme={globalTheme}
                presets={presets}
                themeDerivation={themeDerivation}
            />
        </div>
    );
}
