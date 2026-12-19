import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Download,
    Hospital,
    PlayCircle,
    Receipt,
    Stethoscope,
    UserPlus,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { LocaleSwitcher } from '@/shared/components/locale-switcher';
import { ThemeSwitcher } from '@/shared/components/theme-switcher';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/shared/ui/card';

type PageProps = {
    name: string;
    setting?: {
        app_name: string;
        logo_url: string | null;
    };
};

const TUTORIAL_VIDEO_URL =
    '/storage/tutorials/simrs-alur-pasien-3-role-narasi.mp4';

export default function AuthTutorial() {
    const { t } = useTranslation('auth');
    const { name, setting } = usePage<PageProps>().props;
    const appName = setting?.app_name || name || 'SIMRS';

    const steps = [
        {
            icon: UserPlus,
            title: t('tutorial.step1Title'),
            description: t('tutorial.step1Desc'),
        },
        {
            icon: Stethoscope,
            title: t('tutorial.step2Title'),
            description: t('tutorial.step2Desc'),
        },
        {
            icon: Receipt,
            title: t('tutorial.step3Title'),
            description: t('tutorial.step3Desc'),
        },
    ];

    return (
        <>
            <Head title={t('tutorial.headTitle')} />
            <main className="min-h-svh bg-muted/40 p-4 sm:p-6 lg:p-10">
                <div className="mx-auto max-w-5xl space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                            {setting?.logo_url ? (
                                <img
                                    src={setting.logo_url}
                                    alt={appName}
                                    className="size-9 rounded-lg border border-border bg-card object-contain p-1"
                                />
                            ) : (
                                <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                    <Hospital className="size-5" />
                                </div>
                            )}
                            <span className="text-sm font-semibold text-foreground">
                                {appName}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <LocaleSwitcher />
                            <ThemeSwitcher />
                            <Button variant="outline" size="sm" asChild>
                                <Link href={route('login')}>
                                    <ArrowLeft className="size-4" />
                                    {t('tutorial.backToLogin')}
                                </Link>
                            </Button>
                        </div>
                    </div>

                    <Card className="overflow-hidden border-border bg-card shadow-sm">
                        <CardHeader className="space-y-3 border-b border-border pb-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Badge variant="secondary" className="gap-1.5">
                                    <PlayCircle className="size-3.5 text-primary" />
                                    {t('tutorial.badge')}
                                </Badge>
                                <Badge variant="outline">
                                    {t('tutorial.durationBadge')}
                                </Badge>
                            </div>
                            <div>
                                <CardTitle className="text-2xl font-bold tracking-tight">
                                    {t('tutorial.title')}
                                </CardTitle>
                                <CardDescription className="mt-1.5 max-w-3xl text-sm">
                                    {t('tutorial.description')}
                                </CardDescription>
                            </div>
                        </CardHeader>

                        <CardContent className="space-y-6 pt-6">
                            <div className="overflow-hidden rounded-xl border border-border bg-foreground/5">
                                <video
                                    controls
                                    autoPlay
                                    playsInline
                                    preload="metadata"
                                    className="aspect-video w-full bg-background"
                                    src={TUTORIAL_VIDEO_URL}
                                >
                                    {t('tutorial.unsupportedVideo')}
                                </video>
                            </div>

                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h2 className="text-sm font-semibold text-foreground">
                                        {t('tutorial.stepsTitle')}
                                    </h2>
                                    <Button variant="outline" size="sm" asChild>
                                        <a
                                            href={TUTORIAL_VIDEO_URL}
                                            download="SIMRS-Alur-Pasien-3-Role-Narasi.mp4"
                                        >
                                            <Download className="size-4" />
                                            {t('tutorial.downloadLabel')}
                                        </a>
                                    </Button>
                                </div>

                                <div className="grid gap-3 md:grid-cols-3">
                                    {steps.map((step) => {
                                        const Icon = step.icon;
                                        return (
                                            <div
                                                key={step.title}
                                                className="rounded-xl border border-border bg-muted/30 p-4"
                                            >
                                                <div className="mb-2 flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                    <Icon className="size-4" />
                                                </div>
                                                <h3 className="text-sm font-semibold text-foreground">
                                                    {step.title}
                                                </h3>
                                                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                                                    {step.description}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </main>
        </>
    );
}
