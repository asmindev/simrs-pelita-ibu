import { Link } from '@inertiajs/react';
import type { TFunction } from 'i18next';
import { Eye, MoreHorizontal } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { Prescription } from '../../../types/pharmacy';
import { PrescriptionStatusBadge } from '../../components/prescription-status-badge';

export function getPrescriptionColumns(
    t: TFunction<'pharmacy'>,
): DataTableColumn<Prescription>[] {
    return [
        {
            key: 'prescription_number',
            header: t('prescriptions.columns.prescriptionNumber'),
            className: 'w-36',
            render: (rx) => (
                <div className="space-y-0.5">
                    <span className="font-mono text-xs font-semibold text-foreground tabular-nums">
                        {rx.prescription_number}
                    </span>
                    {rx.encounter?.queue?.queue_code && (
                        <div className="text-[11px] text-muted-foreground">
                            {t('prescriptions.columns.queuePrefix', {
                                code: rx.encounter.queue.queue_code,
                            })}
                        </div>
                    )}
                </div>
            ),
        },
        {
            key: 'patient',
            header: t('prescriptions.columns.patient'),
            render: (rx) => (
                <div>
                    <div className="font-medium text-foreground">
                        {rx.patient?.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {t('prescriptions.columns.mrnPrefix', {
                            mrn: rx.patient?.medical_record_number ?? '-',
                        })}{' '}
                        •{' '}
                        {rx.patient?.gender === 'male'
                            ? t('prescriptions.columns.genderMaleShort')
                            : t('prescriptions.columns.genderFemaleShort')}
                    </div>
                </div>
            ),
        },
        {
            key: 'doctor_unit',
            header: t('prescriptions.columns.doctorUnit'),
            render: (rx) => (
                <div>
                    <div className="text-sm font-medium text-foreground">
                        {rx.unit?.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                        {rx.doctor?.name || '-'}
                    </div>
                </div>
            ),
        },
        {
            key: 'items',
            header: t('prescriptions.columns.items'),
            render: (rx) => {
                const items = rx.items || [];
                return (
                    <div className="flex max-w-md flex-wrap gap-1">
                        {items.slice(0, 3).map((item) => (
                            <Badge
                                key={item.id}
                                variant="outline"
                                className="text-[11px] font-normal"
                            >
                                {item.product?.name} ({item.quantity})
                            </Badge>
                        ))}
                        {items.length > 3 && (
                            <Badge
                                variant="secondary"
                                className="text-[11px] font-normal"
                            >
                                {t('prescriptions.columns.moreItems', {
                                    count: items.length - 3,
                                })}
                            </Badge>
                        )}
                    </div>
                );
            },
        },
        {
            key: 'status',
            header: t('prescriptions.columns.status'),
            render: (rx) => <PrescriptionStatusBadge status={rx.status} />,
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 text-right',
            render: (rx) => (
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
                                    {t('prescriptions.columns.openActions')}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem asChild>
                                <Link
                                    href={route(
                                        'pharmacy.prescriptions.show',
                                        rx.id,
                                    )}
                                >
                                    <Eye className="mr-2 size-3.5" />
                                    {t('prescriptions.columns.openDetail')}
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ];
}
