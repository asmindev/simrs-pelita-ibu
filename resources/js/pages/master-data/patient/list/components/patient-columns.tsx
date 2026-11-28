import type { TFunction } from 'i18next';
import { Edit2, MoreHorizontal, UserX } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { formatDate } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { Patient } from '../../types/patient';

type CreatePatientColumnsOptions = {
    canUpdate: boolean;
    canDelete: boolean;
    onEdit: (patient: Patient) => void;
    onDeactivate: (patient: Patient) => void;
    t: TFunction<['masterData', 'common']>;
};

export function createPatientColumns({
    canUpdate,
    canDelete,
    onEdit,
    onDeactivate,
    t,
}: CreatePatientColumnsOptions): DataTableColumn<Patient>[] {
    return [
        {
            key: 'medical_record_number',
            header: t('patients.columns.mrn'),
            className: 'py-1',
            render: (patient) => (
                <span className="font-mono text-xs font-bold text-primary tabular-nums">
                    {patient.medical_record_number}
                </span>
            ),
        },
        {
            key: 'nik',
            header: t('patients.columns.nik'),
            className: 'py-1',
            render: (patient) => (
                <span className="font-mono text-xs text-muted-foreground">
                    {patient.nik ?? '-'}
                </span>
            ),
        },
        {
            key: 'name',
            header: t('patients.columns.name'),
            className: 'py-1',
            render: (patient) => (
                <button
                    type="button"
                    onClick={() => onEdit(patient)}
                    className="cursor-pointer text-left text-xs font-semibold text-foreground transition-colors hover:text-primary"
                >
                    {patient.name}
                </button>
            ),
        },
        {
            key: 'gender',
            header: t('patients.columns.gender'),
            className: 'py-1 text-xs',
            render: (patient) =>
                t(`enums.gender.${patient.gender}`, {
                    ns: 'common',
                    defaultValue: patient.gender,
                }),
        },
        {
            key: 'birth_date',
            header: t('patients.columns.birthDate'),
            className: 'py-1 text-xs',
            render: (patient) => formatDate(patient.birth_date),
        },
        {
            key: 'is_active',
            header: t('patients.columns.status'),
            className: 'py-1',
            render: (patient) => (
                <Badge
                    variant={patient.is_active ? 'default' : 'outline'}
                    className="text-[10px]"
                >
                    {patient.is_active
                        ? t('status.active', { ns: 'common' })
                        : t('status.inactive', { ns: 'common' })}
                </Badge>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 py-1 text-right',
            render: (patient) => {
                if (!canUpdate && (!canDelete || !patient.is_active)) {
                    return null;
                }

                return (
                    <div className="flex justify-end">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    className="size-7 p-0"
                                >
                                    <MoreHorizontal className="size-3.5" />
                                    <span className="sr-only">
                                        {t('actions.openMenu', {
                                            ns: 'common',
                                        })}
                                    </span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                                {canUpdate && (
                                    <DropdownMenuItem
                                        onClick={() => onEdit(patient)}
                                    >
                                        <Edit2 className="mr-2 size-3.5" />
                                        {t('patients.editData')}
                                    </DropdownMenuItem>
                                )}
                                {canDelete && patient.is_active && (
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={() => onDeactivate(patient)}
                                    >
                                        <UserX className="mr-2 size-3.5" />
                                        {t('actions.deactivate', {
                                            ns: 'common',
                                        })}
                                    </DropdownMenuItem>
                                )}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
