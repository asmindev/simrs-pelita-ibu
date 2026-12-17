import type { Locale } from '@/shared/locales/types';
import type { AppearanceMode, ResolvedTheme } from '@/shared/types/theme';
import type { Auth } from '@/types/auth';
import type { Flash } from '@/types/flash';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            flash: Flash;
            sidebarOpen: boolean;
            locale: Locale;
            appearance?: AppearanceMode;
            theme?: ResolvedTheme;
            [key: string]: unknown;
        };
    }
}
