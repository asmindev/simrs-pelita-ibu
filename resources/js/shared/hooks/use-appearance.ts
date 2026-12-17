import { router, usePage } from '@inertiajs/react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { route } from '@/shared/lib/route';
import type { AppearanceMode } from '@/shared/types/theme';
import type { Auth } from '@/types/auth';

export type Appearance = AppearanceMode;

function applyTheme(appearance: Appearance) {
    if (typeof window === 'undefined') {
        return;
    }

    const isDark =
        appearance === 'dark' ||
        (appearance === 'system' &&
            window.matchMedia('(prefers-color-scheme: dark)').matches);

    document.documentElement.classList.toggle('dark', isDark);
}

function setCookie(name: string, value: string, days = 365) {
    if (typeof document === 'undefined') {
        return;
    }

    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${name}=${value};path=/;max-age=${maxAge};SameSite=Lax`;
}

export function useAppearance() {
    const { appearance: pageAppearanceValue, auth } = usePage<{
        appearance?: Appearance;
        auth?: Auth;
    }>().props;
    const pageAppearance = pageAppearanceValue ?? 'system';
    const isAuthenticated = Boolean(auth?.user);
    const [appearance, setAppearance] = useState<Appearance>(pageAppearance);
    const appearanceRef = useRef(appearance);
    appearanceRef.current = appearance;

    useEffect(() => {
        setAppearance(pageAppearance);
    }, [pageAppearance]);

    const updateAppearance = useCallback(
        (mode: Appearance) => {
            const previous = appearanceRef.current;

            setAppearance(mode);
            applyTheme(mode);

            if (isAuthenticated) {
                router.post(
                    route('account.appearance.update'),
                    { appearance: mode },
                    {
                        preserveScroll: true,
                        preserveState: true,
                        only: ['appearance', 'flash'],
                        onError: () => {
                            setAppearance(previous);
                            applyTheme(previous);
                        },
                    },
                );

                return;
            }

            setCookie('appearance', mode);
        },
        [isAuthenticated],
    );

    useEffect(() => {
        applyTheme(appearance);

        if (appearance !== 'system' || typeof window === 'undefined') {
            return;
        }

        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => applyTheme('system');

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [appearance]);

    return { appearance, updateAppearance };
}
