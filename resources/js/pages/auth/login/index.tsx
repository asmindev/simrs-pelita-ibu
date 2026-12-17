import { Head, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { LocaleSwitcher } from '@/shared/components/locale-switcher';
import { ThemeSwitcher } from '@/shared/components/theme-switcher';

import { LoginBrand } from './components/login-brand';
import { LoginBrandPanel } from './components/login-brand-panel';
import { LoginFooter } from './components/login-footer';
import { LoginForm } from './components/login-form';

type Props = {
    canResetPassword: boolean;
    status?: string;
};

type PageProps = {
    name: string;
    setting?: {
        app_name: string;
        logo_url: string | null;
    };
};

export default function Login({ canResetPassword, status }: Props) {
    const { t } = useTranslation('auth');
    const { name, setting } = usePage<PageProps>().props;
    const appName = setting?.app_name || name || 'SIMRS';

    return (
        <>
            <Head title={t('login.headTitle')} />
            <main className="flex min-h-svh items-center justify-center bg-muted/40 p-3 sm:p-6">
                <div className="grid w-full max-w-6xl overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:min-h-[calc(100svh-3rem)] lg:grid-cols-[1.05fr_0.95fr]">
                    <section className="flex flex-col p-6 sm:p-10 lg:p-14">
                        <div className="flex items-center justify-between gap-4">
                            <LoginBrand
                                name={appName}
                                logoUrl={setting?.logo_url}
                            />
                            <div className="flex items-center gap-1">
                                <LocaleSwitcher />
                                <ThemeSwitcher />
                            </div>
                        </div>

                        <div className="flex flex-1 items-center py-12">
                            <div className="w-full max-w-sm">
                                <LoginForm
                                    canResetPassword={canResetPassword}
                                    status={status}
                                />
                            </div>
                        </div>

                        <LoginFooter appName={appName} />
                    </section>

                    <LoginBrandPanel />
                </div>
            </main>
        </>
    );
}
