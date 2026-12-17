import i18n, { type i18n as I18nInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { en } from '@/shared/locales/en';
import { id } from '@/shared/locales/id';
import {
    DEFAULT_LOCALE,
    SUPPORTED_LOCALES,
    type Locale,
} from '@/shared/locales/types';

export function resolveLocale(value: unknown): Locale {
    return typeof value === 'string' &&
        (SUPPORTED_LOCALES as readonly string[]).includes(value)
        ? (value as Locale)
        : DEFAULT_LOCALE;
}

function getInitialCookieLocale(): Locale {
    if (typeof document === 'undefined') {
        return DEFAULT_LOCALE;
    }

    const match = document.cookie
        .split('; ')
        .find((row) => row.startsWith('locale='));

    if (!match) {
        return DEFAULT_LOCALE;
    }

    return resolveLocale(match.slice('locale='.length));
}

function buildInitOptions(locale: Locale) {
    return {
        resources: {
            id,
            en,
        },
        lng: locale,
        fallbackLng: DEFAULT_LOCALE,
        supportedLngs: [...SUPPORTED_LOCALES],
        defaultNS: 'common',
        ns: [
            'common',
            'navigation',
            'auth',
            'welcome',
            'errors',
            'appearance',
            'settings',
            'dashboard',
            'masterData',
            'registration',
            'medicalRecord',
            'inpatient',
            'diagnostics',
            'pharmacy',
            'inventory',
            'cashier',
            'rbac',
            'audit',
        ],
        interpolation: {
            escapeValue: false,
        },
        react: {
            useSuspense: false,
        },
    };
}

export function createI18nInstance(locale: Locale): I18nInstance {
    const instance = i18n.createInstance();
    void instance.use(initReactI18next).init(buildInitOptions(locale));

    return instance;
}

if (!i18n.isInitialized) {
    void i18n
        .use(initReactI18next)
        .init(buildInitOptions(getInitialCookieLocale()));
}

export { i18n };
