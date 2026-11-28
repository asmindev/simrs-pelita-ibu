import {
    BedDouble,
    DollarSign,
    Microscope,
    Pill,
    Stethoscope,
    Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/shared/lib/utils';
import { Card, CardContent } from '@/shared/ui/card';

import type { DashboardPipeline } from '../types/dashboard';

interface Props {
    pipeline: DashboardPipeline;
}

interface PipelineStat {
    label: string;
    value: string;
    sub: string;
    icon: LucideIcon;
    critical?: boolean;
}

export function DashboardPipelineBar({ pipeline }: Props) {
    const { t } = useTranslation('dashboard');

    const stats: PipelineStat[] = [
        {
            label: t('pipeline.registration'),
            value: String(pipeline.registration_count),
            sub: t('pipeline.registrationSub'),
            icon: Users,
        },
        {
            label: t('pipeline.doctorQueue'),
            value: String(pipeline.waiting_consultations),
            sub: t('pipeline.doctorQueueSub', {
                count: pipeline.in_consultations,
            }),
            icon: Stethoscope,
        },
        {
            label: t('pipeline.diagnostics'),
            value: String(pipeline.pending_diagnostics),
            sub: t('pipeline.diagnosticsSub'),
            icon: Microscope,
        },
        {
            label: t('pipeline.pharmacy'),
            value: String(pipeline.pending_prescriptions),
            sub: t('pipeline.pharmacySub'),
            icon: Pill,
        },
        {
            label: t('pipeline.cashier'),
            value: String(pipeline.pending_invoices),
            sub: t('pipeline.cashierSub'),
            icon: DollarSign,
        },
        {
            label: t('pipeline.inpatient'),
            value: `${pipeline.bor_percentage}%`,
            sub: t('pipeline.inpatientSub', {
                occupied: pipeline.occupied_beds,
                total: pipeline.total_beds,
            }),
            icon: BedDouble,
            critical: pipeline.bor_percentage >= 85,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-6">
            {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                    <Card
                        key={stat.label}
                        size="sm"
                        className={cn(
                            'transition-colors [--card-spacing:--spacing(2.5)]',
                            stat.critical && 'ring-destructive/25',
                        )}
                    >
                        <CardContent className="space-y-1.5 px-3">
                            <div className="flex items-center justify-between gap-1.5">
                                <p className="truncate text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                                    {stat.label}
                                </p>

                                <div className="flex shrink-0 items-center gap-1.5">
                                    {stat.critical && (
                                        <span className="flex items-center gap-1 text-[10px] font-medium text-destructive">
                                            <span className="size-1.5 rounded-full bg-destructive" />
                                            {t('pipeline.critical')}
                                        </span>
                                    )}
                                    <div
                                        className={cn(
                                            'flex size-6 items-center justify-center rounded-md',
                                            stat.critical
                                                ? 'bg-destructive/10 text-destructive'
                                                : 'bg-primary/10 text-primary',
                                        )}
                                    >
                                        <Icon className="size-3.5" />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <p
                                    className="truncate text-xl leading-tight font-semibold tracking-tight text-foreground tabular-nums"
                                    title={stat.value}
                                >
                                    {stat.value}
                                </p>
                                <p className="truncate text-[11px] text-muted-foreground">
                                    {stat.sub}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                );
            })}
        </div>
    );
}
