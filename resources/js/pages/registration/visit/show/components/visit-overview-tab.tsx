import { useTranslation } from 'react-i18next';

import { formatDate, formatDateTime } from '@/shared/lib/format';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

import type { Encounter } from '../../../types/registration';

type Props = {
    encounter: Encounter;
};

type KeyValueRow = {
    label: string;
    value: string;
    mono?: boolean;
};

function DetailList({ rows }: { rows: KeyValueRow[] }) {
    return (
        <dl className="divide-y divide-border/60 text-xs">
            {rows.map((row) => (
                <div
                    key={row.label}
                    className="flex items-start justify-between gap-3 py-1.5 first:pt-0 last:pb-0"
                >
                    <dt className="shrink-0 text-muted-foreground">
                        {row.label}
                    </dt>
                    <dd
                        className={
                            row.mono
                                ? 'text-right font-mono font-medium text-foreground tabular-nums'
                                : 'text-right font-medium text-foreground'
                        }
                    >
                        {row.value}
                    </dd>
                </div>
            ))}
        </dl>
    );
}

export function VisitOverviewTab({ encounter }: Props) {
    const { t } = useTranslation(['registration', 'common']);
    const patient = encounter.patient;
    const queue = encounter.queue;

    const patientRows: KeyValueRow[] = [
        { label: t('show.overview.fullName'), value: patient?.name ?? '-' },
        {
            label: t('show.overview.mrn'),
            value: patient?.medical_record_number ?? '-',
            mono: true,
        },
        {
            label: t('show.overview.nik'),
            value: patient?.nik ?? '-',
            mono: true,
        },
        {
            label: t('show.overview.birthDate'),
            value: patient?.birth_date ? formatDate(patient.birth_date) : '-',
        },
        {
            label: t('show.overview.phone'),
            value: patient?.phone ?? '-',
            mono: true,
        },
        { label: t('show.overview.address'), value: patient?.address ?? '-' },
        {
            label: t('show.overview.guarantor'),
            value:
                encounter.guarantor?.name ??
                t('show.overview.guarantorFallback'),
        },
    ];

    if (encounter.insurance_coverage?.card_number) {
        patientRows.push({
            label: t('show.overview.cardNumber'),
            value: encounter.insurance_coverage.card_number,
            mono: true,
        });
    }

    if (encounter.insurance_coverage?.claim_number) {
        patientRows.push({
            label: t('show.overview.claimNumber'),
            value: encounter.insurance_coverage.claim_number,
            mono: true,
        });
    }

    const adminRows: KeyValueRow[] = [
        {
            label: t('show.overview.encounterNumber'),
            value: encounter.encounter_number,
            mono: true,
        },
        {
            label: t('show.overview.visitType'),
            value:
                encounter.type === 'emergency'
                    ? t('enums.encounterType.emergency', { ns: 'common' })
                    : t('enums.encounterType.outpatient', { ns: 'common' }),
        },
        {
            label: t('show.overview.unit'),
            value: encounter.unit
                ? `${encounter.unit.name} (${encounter.unit.code})`
                : '-',
        },
        {
            label: t('show.overview.doctor'),
            value: encounter.doctor?.name ?? t('show.overview.doctorFallback'),
        },
        {
            label: t('show.overview.queueNumber'),
            value: queue?.queue_code
                ? `${queue.queue_code} (#${queue.queue_number})`
                : '-',
            mono: true,
        },
        {
            label: t('show.overview.arrivedAt'),
            value: formatDateTime(encounter.arrived_at),
        },
        {
            label: t('show.overview.startedAt'),
            value: encounter.consultation_started_at
                ? formatDateTime(encounter.consultation_started_at)
                : '-',
        },
        {
            label: t('show.overview.endedAt'),
            value: encounter.consultation_ended_at
                ? formatDateTime(encounter.consultation_ended_at)
                : '-',
        },
        {
            label: t('show.overview.createdBy'),
            value: encounter.created_by?.name ?? '-',
        },
    ];

    if (queue?.called_by) {
        adminRows.push({
            label: t('show.overview.calledBy'),
            value: queue.called_by.name,
        });
    }

    return (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <Card className="gap-0 border-border bg-card py-0 shadow-xs">
                <CardHeader className="border-b border-border px-3.5 py-2.5 [.border-b]:pb-2.5">
                    <CardTitle className="text-xs font-semibold tracking-wide text-foreground uppercase">
                        {t('show.overview.patientCardTitle')}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-3.5">
                    <DetailList rows={patientRows} />
                </CardContent>
            </Card>

            <div className="space-y-3">
                <Card className="gap-0 border-border bg-card py-0 shadow-xs">
                    <CardHeader className="border-b border-border px-3.5 py-2.5 [.border-b]:pb-2.5">
                        <CardTitle className="text-xs font-semibold tracking-wide text-foreground uppercase">
                            {t('show.overview.adminCardTitle')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-3.5">
                        <DetailList rows={adminRows} />
                    </CardContent>
                </Card>

                {encounter.notes && (
                    <Card className="gap-0 border-border bg-card py-0 shadow-xs">
                        <CardHeader className="border-b border-border px-3.5 py-2.5 [.border-b]:pb-2.5">
                            <CardTitle className="text-xs font-semibold tracking-wide text-foreground uppercase">
                                {t('show.overview.notesCardTitle')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-3.5 text-xs leading-relaxed text-foreground">
                            {encounter.notes}
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
