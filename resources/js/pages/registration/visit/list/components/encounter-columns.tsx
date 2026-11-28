import type { TFunction } from 'i18next';

import type { DataTableColumn } from '@/shared/components/data-table';

import type { Encounter } from '../../../types/registration';
import { EncounterStatusBadge } from './encounter-status-badge';

export function getEncounterColumns(
    t: TFunction<['registration', 'common']>,
): DataTableColumn<Encounter>[] {
    return [
        {
            key: 'queue',
            header: t('list.columns.queue'),
            className: 'w-24 py-1.5',
            render: (encounter) => (
                <span className="font-mono text-xs font-bold text-primary tabular-nums">
                    {encounter.queue?.queue_code ?? '-'}
                </span>
            ),
        },
        {
            key: 'encounter_number',
            header: t('list.columns.encounterNumber'),
            className: 'py-1.5',
            render: (encounter) => (
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {encounter.encounter_number}
                </span>
            ),
        },
        {
            key: 'patient',
            header: t('list.columns.patient'),
            className: 'py-1.5',
            render: (encounter) => (
                <span className="text-xs font-medium text-foreground">
                    {encounter.patient?.name}
                </span>
            ),
        },
        {
            key: 'unit',
            header: t('list.columns.unit'),
            className: 'py-1.5',
            render: (encounter) => (
                <span className="text-xs font-medium">
                    {encounter.unit?.name}
                </span>
            ),
        },
        {
            key: 'doctor',
            header: t('list.columns.doctor'),
            className: 'py-1.5',
            render: (encounter) => (
                <span className="text-xs">
                    {encounter.doctor?.name ?? t('list.doctorFallback')}
                </span>
            ),
        },
        {
            key: 'guarantor',
            header: t('list.columns.guarantor'),
            className: 'py-1.5',
            render: (encounter) => (
                <span className="text-xs">{encounter.guarantor?.name}</span>
            ),
        },
        {
            key: 'status',
            header: t('list.columns.status'),
            className: 'py-1.5',
            render: (encounter) => (
                <EncounterStatusBadge status={encounter.status} />
            ),
        },
    ];
}
