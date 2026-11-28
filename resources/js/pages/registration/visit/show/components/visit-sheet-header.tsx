import type { TFunction } from 'i18next';
import {
    Building2,
    MapPin,
    Phone,
    Pill,
    Receipt,
    Shield,
    Stethoscope,
    Ticket,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { usePermissions } from '@/shared/hooks/use-permissions';
import { formatCurrency } from '@/shared/lib/format';
import { cn } from '@/shared/lib/utils';
import { Badge } from '@/shared/ui/badge';
import { Card, CardContent } from '@/shared/ui/card';

import type { Encounter } from '../../../types/registration';

export type VisitShowTab = 'overview' | 'prescriptions' | 'billing';

type Props = {
    encounter: Encounter;
    activeTab: VisitShowTab;
    onSelectTab: (tab: VisitShowTab) => void;
};

function getInitials(name?: string): string {
    if (!name) return 'PS';
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('');
}

function getAgeYears(
    birthDate: string | undefined,
    t: TFunction<['registration', 'common']>,
): string {
    if (!birthDate) return '-';
    const dob = new Date(birthDate);
    if (Number.isNaN(dob.getTime())) return '-';
    const diff = Date.now() - dob.getTime();
    return t('show.header.ageYears', {
        years: Math.abs(new Date(diff).getUTCFullYear() - 1970),
    });
}

function getQueueLabel(
    status: string | undefined,
    t: TFunction<['registration', 'common']>,
): string {
    switch (status) {
        case 'waiting':
            return t('enums.queueStatus.waiting', { ns: 'common' });
        case 'calling':
            return t('enums.queueStatus.calling', { ns: 'common' });
        case 'serving':
            return t('enums.queueStatus.serving', { ns: 'common' });
        case 'completed':
            return t('enums.queueStatus.completed', { ns: 'common' });
        case 'skipped':
            return t('enums.queueStatus.skipped', { ns: 'common' });
        case 'cancelled':
            return t('enums.queueStatus.cancelled', { ns: 'common' });
        default:
            return t('enums.queueStatus.none', { ns: 'common' });
    }
}

function getInvoiceStatusLabel(
    status: string | undefined,
    t: TFunction<['registration', 'common']>,
): string {
    switch (status) {
        case 'paid':
            return t('enums.invoiceStatus.paid', { ns: 'common' });
        case 'partially_paid':
            return t('enums.invoiceStatus.partiallyPaidShort', {
                ns: 'common',
            });
        case 'finalized':
            return t('enums.invoiceStatus.finalizedWaiting', { ns: 'common' });
        case 'void':
            return t('enums.invoiceStatus.void', { ns: 'common' });
        default:
            return t('enums.invoiceStatus.draftFull', { ns: 'common' });
    }
}

export function VisitSheetHeader({ encounter, activeTab, onSelectTab }: Props) {
    const { t } = useTranslation(['registration', 'common']);
    const { can } = usePermissions();
    const canViewPrescriptions = can('pharmacy.prescription.view');

    const patient = encounter.patient;
    const activeInvoice = encounter.invoices?.[0];
    const prescriptions = encounter.prescriptions ?? [];

    return (
        <Card className="gap-0 border-border bg-card py-0 shadow-xs">
            <CardContent className="space-y-3 p-3.5">
                {/* Identity & Clinical Assignment Row */}
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">
                            {getInitials(patient?.name)}
                        </div>
                        <div className="space-y-0.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <h1 className="text-base font-bold tracking-tight text-foreground">
                                    {patient?.name ??
                                        t('show.header.patientFallback')}
                                </h1>
                                <Badge
                                    variant="secondary"
                                    className="font-mono text-[11px] font-semibold"
                                >
                                    {patient?.medical_record_number ?? '-'}
                                </Badge>
                                <Badge
                                    variant="outline"
                                    className="text-[11px]"
                                >
                                    {patient?.gender
                                        ? t(`enums.gender.${patient.gender}`, {
                                              ns: 'common',
                                              defaultValue: patient.gender,
                                          })
                                        : '-'}{' '}
                                    · {getAgeYears(patient?.birth_date, t)}
                                </Badge>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-muted-foreground">
                                <span className="font-mono">
                                    {t('show.overview.nik')}:{' '}
                                    {patient?.nik ?? '-'}
                                </span>
                                {patient?.phone && (
                                    <span className="inline-flex items-center gap-1">
                                        <Phone className="size-3" />
                                        {patient.phone}
                                    </span>
                                )}
                                {patient?.address && (
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="size-3" />
                                        {patient.address}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs lg:justify-end">
                        <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2 py-1 text-[11px] font-medium text-foreground">
                            <Building2 className="size-3 text-primary" />
                            <span>{encounter.unit?.name ?? '-'}</span>
                        </div>
                        <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted/40 px-2 py-1 text-[11px] font-medium text-foreground">
                            <Stethoscope className="size-3 text-primary" />
                            <span>
                                {encounter.doctor?.name ??
                                    t('show.header.dutyDoctor')}
                            </span>
                        </div>
                        <Badge
                            variant={
                                encounter.type === 'emergency'
                                    ? 'destructive'
                                    : 'outline'
                            }
                            className="text-[11px]"
                        >
                            {encounter.type === 'emergency'
                                ? t('enums.encounterType.emergencyShort', {
                                      ns: 'common',
                                  })
                                : t('enums.encounterType.outpatient', {
                                      ns: 'common',
                                  })}
                        </Badge>
                    </div>
                </div>

                {/* 4 Interactive Smart Summary Tiles */}
                <div
                    className={cn(
                        'grid grid-cols-2 gap-2 border-t border-border pt-3',
                        canViewPrescriptions
                            ? 'lg:grid-cols-4'
                            : 'lg:grid-cols-3',
                    )}
                >
                    <button
                        type="button"
                        onClick={() => onSelectTab('overview')}
                        className={cn(
                            'flex cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                            activeTab === 'overview'
                                ? 'border-primary/40 bg-primary/5'
                                : 'border-border bg-background hover:bg-muted/40',
                        )}
                    >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <Ticket className="size-3.5" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[10px] font-medium text-muted-foreground">
                                {t('show.header.queueTile')}
                            </div>
                            <div className="truncate font-mono text-xs font-bold text-foreground tabular-nums">
                                {encounter.queue?.queue_code ?? '-'}
                            </div>
                            <div className="truncate text-[10px] text-muted-foreground">
                                {getQueueLabel(encounter.queue?.status, t)}
                            </div>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => onSelectTab('overview')}
                        className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-background px-2.5 py-2 text-left transition-colors duration-200 hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                            <Shield className="size-3.5" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[10px] font-medium text-muted-foreground">
                                {t('show.header.guarantorTile')}
                            </div>
                            <div className="truncate text-xs font-semibold text-foreground">
                                {encounter.guarantor?.name ??
                                    t('show.header.guarantorFallback')}
                            </div>
                            <div className="truncate text-[10px] text-muted-foreground uppercase">
                                {encounter.guarantor?.type
                                    ? t(
                                          `enums.guarantorType.${encounter.guarantor.type}`,
                                          {
                                              ns: 'common',
                                              defaultValue:
                                                  encounter.guarantor.type,
                                          },
                                      )
                                    : t('enums.guarantorType.general', {
                                          ns: 'common',
                                      })}
                            </div>
                        </div>
                    </button>

                    {canViewPrescriptions && (
                        <button
                            type="button"
                            onClick={() => onSelectTab('prescriptions')}
                            className={cn(
                                'flex cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                                activeTab === 'prescriptions'
                                    ? 'border-primary/40 bg-primary/5'
                                    : 'border-border bg-background hover:bg-muted/40',
                            )}
                        >
                            <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                                <Pill className="size-3.5" />
                            </div>
                            <div className="min-w-0">
                                <div className="text-[10px] font-medium text-muted-foreground">
                                    {t('show.header.prescriptionsTile')}
                                </div>
                                <div className="truncate text-xs font-bold text-foreground tabular-nums">
                                    {t('show.header.prescriptionsCount', {
                                        count: prescriptions.length,
                                    })}
                                </div>
                                <div className="truncate text-[10px] text-muted-foreground">
                                    {prescriptions[0]?.prescription_number ??
                                        t('show.header.noPrescriptions')}
                                </div>
                            </div>
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={() => onSelectTab('billing')}
                        className={cn(
                            'flex cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none',
                            activeTab === 'billing'
                                ? 'border-primary/40 bg-primary/5'
                                : 'border-border bg-background hover:bg-muted/40',
                        )}
                    >
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                            <Receipt className="size-3.5" />
                        </div>
                        <div className="min-w-0">
                            <div className="text-[10px] font-medium text-muted-foreground">
                                {t('show.header.billingTile')}
                            </div>
                            <div className="truncate font-mono text-xs font-bold text-foreground tabular-nums">
                                {activeInvoice
                                    ? formatCurrency(
                                          Number(activeInvoice.total_amount),
                                      )
                                    : 'Rp 0'}
                            </div>
                            <div className="truncate text-[10px] text-muted-foreground">
                                {activeInvoice
                                    ? getInvoiceStatusLabel(
                                          activeInvoice.status,
                                          t,
                                      )
                                    : t('show.header.noInvoices')}
                            </div>
                        </div>
                    </button>
                </div>
            </CardContent>
        </Card>
    );
}
