import { ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function LoginBrandPanel() {
    const { t } = useTranslation('auth');

    const features = [
        {
            title: t('login.featureRecordsTitle'),
            description: t('login.featureRecordsDescription'),
        },
        {
            title: t('login.featureScheduleTitle'),
            description: t('login.featureScheduleDescription'),
        },
        {
            title: t('login.featureBillingTitle'),
            description: t('login.featureBillingDescription'),
        },
    ];

    return (
        <aside className="relative hidden overflow-hidden bg-primary p-12 text-primary-foreground lg:flex lg:flex-col lg:justify-between xl:p-16">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 size-56"
            >
                <div className="absolute top-1/2 left-0 h-14 w-full -translate-y-1/2 bg-primary-foreground/10" />
                <div className="absolute top-0 left-1/2 h-full w-14 -translate-x-1/2 bg-primary-foreground/10" />
            </div>

            <div className="relative max-w-xl">
                <h2 className="text-3xl leading-[1.15] font-semibold tracking-tight text-balance xl:text-[2.5rem]">
                    {t('login.brandTitle')}
                </h2>
                <p className="mt-4 max-w-lg text-base text-primary-foreground/75">
                    {t('login.brandDescription')}
                </p>
            </div>

            <ul className="relative max-w-xl border-t border-primary-foreground/15">
                {features.map((feature) => (
                    <li
                        key={feature.title}
                        className="border-b border-primary-foreground/15 py-4"
                    >
                        <p className="text-base font-medium">{feature.title}</p>
                        <p className="mt-1 text-sm text-primary-foreground/70">
                            {feature.description}
                        </p>
                    </li>
                ))}
            </ul>

            <p className="relative flex max-w-60 items-start gap-2 text-sm text-primary-foreground/70">
                <ShieldCheck className="mt-0.5 size-4 shrink-0" />
                {t('login.secureNote')}
            </p>
        </aside>
    );
}
