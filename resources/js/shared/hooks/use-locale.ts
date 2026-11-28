import { router, usePage } from '@inertiajs/react';
import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { resolveLocale } from '@/shared/lib/i18n';
import type { Locale } from '@/shared/locales/types';

function setCookie(name: string, value: string, days = 365): void {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
}

export function useLocale() {
    const pageLocale = resolveLocale(
        usePage<{ locale?: Locale }>().props.locale,
    );
    const { i18n } = useTranslation();

    useEffect(() => {
        if (i18n.language !== pageLocale) {
            void i18n.changeLanguage(pageLocale);
        }

        if (typeof document !== 'undefined') {
            document.documentElement.lang = pageLocale;
        }
    }, [i18n, pageLocale]);

    const updateLocale = useCallback(
        (nextLocale: Locale) => {
            if (nextLocale === pageLocale) {
                return;
            }

            setCookie('locale', nextLocale);
            void i18n.changeLanguage(nextLocale);

            if (typeof document !== 'undefined') {
                document.documentElement.lang = nextLocale;
            }

            router.reload();
        },
        [i18n, pageLocale],
    );

    return { locale: pageLocale, updateLocale };
}
