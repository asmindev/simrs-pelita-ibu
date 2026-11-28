import { createInertiaApp } from '@inertiajs/react';
import { I18nextProvider } from 'react-i18next';

import AppLayout from '@/shared/layouts/app-layout';
import { createI18nInstance, i18n, resolveLocale } from '@/shared/lib/i18n';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: (name) => {
        if (name.startsWith('welcome/') || name.startsWith('auth/')) {
            return null;
        }

        return AppLayout;
    },
    withApp: (app, { ssr, page }) => {
        const locale = resolveLocale(page.props.locale);

        if (ssr) {
            return (
                <I18nextProvider i18n={createI18nInstance(locale)}>
                    {app}
                </I18nextProvider>
            );
        }

        if (i18n.language !== locale) {
            void i18n.changeLanguage(locale);
        }

        return <I18nextProvider i18n={i18n}>{app}</I18nextProvider>;
    },
    strictMode: true,
    progress: {
        color: '#0c366f',
    },
});
