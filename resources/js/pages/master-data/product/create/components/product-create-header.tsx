import { Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ChevronRight,
    Loader2,
    PackagePlus,
    Save,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';

type Props = {
    processing: boolean;
};

export function ProductCreateHeader({ processing }: Props) {
    const { t } = useTranslation(['masterData', 'common']);

    return (
        <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
                <Button
                    asChild
                    variant="outline"
                    size="icon"
                    className="mt-1 size-9 shrink-0 bg-card"
                >
                    <Link
                        href={route('master-data.products.index')}
                        aria-label={t('products.create.back')}
                    >
                        <ArrowLeft className="size-4" />
                    </Link>
                </Button>

                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                        <span>{t('products.title')}</span>
                        <ChevronRight className="size-3" />
                        <span className="text-foreground">
                            {t('products.create.title')}
                        </span>
                    </div>

                    <div className="mt-1.5 flex items-center gap-2.5">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-xs">
                            <PackagePlus className="size-5" />
                        </div>
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                            {t('products.create.title')}
                        </h1>
                    </div>

                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {t('products.create.description')}
                    </p>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:pt-1">
                <Button asChild variant="outline" className="h-9 bg-card px-3">
                    <Link href={route('master-data.products.index')}>
                        {t('actions.cancel', { ns: 'common' })}
                    </Link>
                </Button>
                <Button
                    type="submit"
                    disabled={processing}
                    className="h-9 gap-1.5 px-3.5"
                >
                    {processing ? (
                        <Loader2 className="size-4 animate-spin" />
                    ) : (
                        <Save className="size-4" />
                    )}
                    {processing
                        ? t('actions.saving', { ns: 'common' })
                        : t('products.create.save')}
                </Button>
            </div>
        </header>
    );
}
