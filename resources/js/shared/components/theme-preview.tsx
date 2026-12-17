import type { CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';

import type { ThemeVariables } from '@/shared/types/theme';

type Props = {
    light: ThemeVariables;
    dark: ThemeVariables;
};

function toPreviewStyle(variables: ThemeVariables): CSSProperties {
    const style: Record<string, string> = {};

    for (const [key, value] of Object.entries(variables)) {
        if (key.startsWith('--')) {
            style[key] = value;
        }
    }

    return style as CSSProperties;
}

function PreviewPanel({
    label,
    variables,
}: {
    label: string;
    variables: ThemeVariables;
}) {
    const { t } = useTranslation('appearance');

    return (
        <div className="space-y-2">
            <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                {label}
            </p>
            <div
                style={toPreviewStyle(variables)}
                className="rounded-xl border border-border bg-background p-3 text-foreground"
            >
                <div className="grid grid-cols-[84px_1fr] overflow-hidden rounded-lg border border-border">
                    <aside className="space-y-1 border-r border-border bg-sidebar p-2 text-sidebar-foreground">
                        <div className="mb-2 flex items-center gap-1.5">
                            <span className="size-4 rounded-md bg-sidebar-primary" />
                            <span className="h-1.5 w-10 rounded-full bg-sidebar-foreground/25" />
                        </div>
                        <div className="rounded-md bg-sidebar-primary px-1.5 py-1 text-[10px] font-medium text-sidebar-primary-foreground">
                            {t('preview.navDashboard')}
                        </div>
                        <div className="px-1.5 py-1 text-[10px] text-sidebar-foreground/70">
                            {t('preview.navPatients')}
                        </div>
                        <div className="px-1.5 py-1 text-[10px] text-sidebar-foreground/70">
                            {t('preview.navSettings')}
                        </div>
                    </aside>

                    <div className="space-y-2 bg-background p-2">
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <p className="text-xs font-semibold">
                                    {t('preview.sampleTitle')}
                                </p>
                                <p className="text-[10px] text-muted-foreground">
                                    {t('preview.sampleDescription')}
                                </p>
                            </div>
                            <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-accent-foreground">
                                {t('preview.sampleBadge')}
                            </span>
                        </div>

                        <div className="rounded-lg border border-border bg-card p-2">
                            <p className="text-[10px] text-muted-foreground">
                                {t('preview.sampleLabel')}
                            </p>
                            <p className="text-xs font-medium text-card-foreground">
                                {t('preview.sampleValue')}
                            </p>
                            <div className="mt-2 flex items-center gap-1.5">
                                <span className="inline-flex h-6 items-center rounded-md bg-primary px-2 text-[10px] font-medium text-primary-foreground">
                                    {t('preview.sampleAction')}
                                </span>
                                <span className="inline-flex h-6 items-center rounded-md bg-secondary px-2 text-[10px] font-medium text-secondary-foreground">
                                    {t('preview.sampleSecondary')}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function ThemePreview({ light, dark }: Props) {
    const { t } = useTranslation('appearance');

    return (
        <section className="space-y-3">
            <div className="space-y-1">
                <h3 className="text-sm font-medium text-foreground">
                    {t('preview.title')}
                </h3>
                <p className="text-xs text-muted-foreground">
                    {t('preview.description')}
                </p>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
                <PreviewPanel label={t('preview.light')} variables={light} />
                <PreviewPanel label={t('preview.dark')} variables={dark} />
            </div>
        </section>
    );
}
