import type { TFunction } from 'i18next';

import type { DataTableColumn } from '@/shared/components/data-table';
import { formatDateTime } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';

import type { PatientAccessLog } from '../../../types/audit';

export function getPatientAccessColumns(
    t: TFunction<'audit'>,
): DataTableColumn<PatientAccessLog>[] {
    return [
        {
            key: 'time',
            header: t('patientAccess.columns.time'),
            className: 'w-40',
            render: (log) => (
                <div className="font-mono text-xs text-foreground">
                    {formatDateTime(log.accessed_at)}
                </div>
            ),
        },
        {
            key: 'patient',
            header: t('patientAccess.columns.patient'),
            render: (log) => (
                <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-foreground">
                        {log.patient?.name ??
                            t('patientAccess.columns.fallbackPatient')}
                    </div>
                    <div className="font-mono text-[11px] text-muted-foreground">
                        {t('patientAccess.columns.mrnPrefix', {
                            mrn: log.patient?.medical_record_number ?? '-',
                        })}
                    </div>
                </div>
            ),
        },
        {
            key: 'user',
            header: t('patientAccess.columns.user'),
            render: (log) => (
                <div className="space-y-0.5">
                    <div className="text-xs font-medium text-foreground">
                        {log.user?.name ??
                            t('patientAccess.columns.anonymousUser')}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                        {log.unit?.name
                            ? t('patientAccess.columns.unitPrefix', {
                                  unit: log.unit.name,
                              })
                            : log.user?.email}
                    </div>
                </div>
            ),
        },
        {
            key: 'action',
            header: t('patientAccess.columns.action'),
            render: (log) => {
                if (log.action === 'break_glass') {
                    return (
                        <Badge variant="destructive" className="text-[11px]">
                            {t('patientAccess.columns.actionBreakGlass')}
                        </Badge>
                    );
                }
                if (log.action === 'export') {
                    return (
                        <Badge variant="outline" className="text-[11px]">
                            {t('patientAccess.columns.actionExport')}
                        </Badge>
                    );
                }
                return (
                    <Badge variant="secondary" className="text-[11px]">
                        {t('patientAccess.columns.actionView')}
                    </Badge>
                );
            },
        },
        {
            key: 'network',
            header: t('patientAccess.columns.network'),
            className: 'w-44',
            render: (log) => (
                <div className="space-y-0.5 font-mono text-[11px] text-muted-foreground">
                    <div>{log.ip_address ?? '-'}</div>
                    <div
                        className="line-clamp-1 truncate text-[10px]"
                        title={log.user_agent ?? ''}
                    >
                        {log.user_agent ?? ''}
                    </div>
                </div>
            ),
        },
    ];
}
