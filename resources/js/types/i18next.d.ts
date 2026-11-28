import type { id } from '@/shared/locales/id';

declare module 'i18next' {
    interface CustomTypeOptions {
        defaultNS: 'common';
        resources: typeof id;
    }
}
