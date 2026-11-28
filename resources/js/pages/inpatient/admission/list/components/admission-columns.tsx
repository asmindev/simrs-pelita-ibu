import { Link } from '@inertiajs/react';
import type { TFunction } from 'i18next';
import { BedDouble, Eye, MoreHorizontal } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { formatDateTime } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { Admission } from '../../../types/inpatient';
import { AdmissionStatusBadge } from './admission-status-badge';

export function getAdmissionColumns(
    t: TFunction<'inpatient'>,
): DataTableColumn<Admission>[] {
    return [
        {
            key: 'admission_info',
            header: t('admissions.list.columns.admissionInfo'),
            render: (adm: Admission) => (
                <div>
                    <div className="font-semibold text-foreground">
                        {adm.admission_number}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {formatDateTime(adm.admitted_at)}
                    </div>
                </div>
            ),
        },
        {
            key: 'patient',
            header: t('admissions.list.columns.patient'),
            render: (adm: Admission) => (
                <div>
                    <div className="font-medium text-foreground">
                        {adm.patient?.name ?? '-'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {t('admissions.list.columns.mrnPrefix', {
                            mrn: adm.patient?.medical_record_number ?? '-',
                        })}
                    </div>
                </div>
            ),
        },
        {
            key: 'current_bed',
            header: t('admissions.list.columns.roomAndBed'),
            render: (adm: Admission) => {
                const bed = adm.current_assignment?.bed;
                if (!bed) {
                    return (
                        <span className="text-xs text-muted-foreground">
                            {t('admissions.list.columns.unallocatedBed')}
                        </span>
                    );
                }
                return (
                    <div>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                            <BedDouble className="size-3.5 text-muted-foreground" />
                            {t('admissions.list.columns.bedRoomDisplay', {
                                room: bed.room_name,
                                number: bed.bed_number,
                            })}
                        </div>
                        <div className="text-xs text-muted-foreground uppercase">
                            {t(`bedClasses.${bed.class}`, {
                                defaultValue: bed.class.replace('_', ' '),
                            })}
                        </div>
                    </div>
                );
            },
        },
        {
            key: 'doctor',
            header: t('admissions.list.columns.doctor'),
            render: (adm: Admission) => (
                <div className="text-xs">
                    {adm.doctor?.name ??
                        adm.doctor?.user?.name ??
                        t('admissions.list.columns.dutyDoctorFallback')}
                </div>
            ),
        },
        {
            key: 'initial_diagnosis',
            header: t('admissions.list.columns.initialDiagnosis'),
            render: (adm: Admission) => (
                <div className="max-w-xs truncate text-xs text-muted-foreground">
                    {adm.initial_diagnosis || '-'}
                </div>
            ),
        },
        {
            key: 'status',
            header: t('admissions.list.columns.status'),
            render: (adm: Admission) => (
                <AdmissionStatusBadge status={adm.status} />
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 text-right',
            render: (adm: Admission) => (
                <div className="flex justify-end">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                size="sm"
                                variant="ghost"
                                className="size-8 p-0"
                            >
                                <MoreHorizontal className="size-4" />
                                <span className="sr-only">
                                    {t('admissions.list.columns.openActions')}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem asChild>
                                <Link
                                    href={route(
                                        'inpatient.admissions.show',
                                        adm.id,
                                    )}
                                >
                                    <Eye className="mr-2 size-3.5" />
                                    {t('admissions.list.columns.detailLink')}
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ];
}
