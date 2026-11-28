import { Link } from '@inertiajs/react';
import type { TFunction } from 'i18next';
import { Calendar, Edit2, MoreHorizontal, UserX } from 'lucide-react';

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

import type { Doctor } from '../../types/doctor';

type CreateDoctorColumnsOptions = {
    canManage: boolean;
    onEdit: (doctor: Doctor) => void;
    onDeactivate: (doctor: Doctor) => void;
    t: TFunction<['masterData', 'common']>;
};

export function createDoctorColumns({
    canManage,
    onEdit,
    onDeactivate,
    t,
}: CreateDoctorColumnsOptions): DataTableColumn<Doctor>[] {
    return [
        {
            key: 'code',
            header: t('doctors.columns.code', { ns: 'masterData' }),
            className: 'py-1',
            render: (doctor) => (
                <span className="font-mono text-xs font-semibold text-foreground">
                    {doctor.code}
                </span>
            ),
        },
        {
            key: 'name',
            header: t('doctors.columns.name', { ns: 'masterData' }),
            className: 'py-1',
            render: (doctor) => (
                <button
                    type="button"
                    onClick={() => onEdit(doctor)}
                    className="cursor-pointer text-left text-xs font-semibold text-foreground transition-colors hover:text-primary"
                >
                    {doctor.name}
                </button>
            ),
        },
        {
            key: 'specialization',
            header: t('doctors.columns.specialization', { ns: 'masterData' }),
            className: 'py-1',
            render: (doctor) => (
                <Badge variant="secondary" className="text-[10px]">
                    {doctor.specialization ??
                        t('doctors.generalDoctorFallback', {
                            ns: 'masterData',
                        })}
                </Badge>
            ),
        },
        {
            key: 'license_number',
            header: t('doctors.columns.licenseNumber', { ns: 'masterData' }),
            className: 'py-1',
            render: (doctor) => (
                <span className="font-mono text-xs text-muted-foreground">
                    {doctor.license_number ?? '-'}
                </span>
            ),
        },
        {
            key: 'phone',
            header: t('doctors.columns.phone', { ns: 'masterData' }),
            className: 'py-1',
            render: (doctor) => (
                <span className="text-xs text-muted-foreground">
                    {doctor.phone ?? '-'}
                </span>
            ),
        },
        {
            key: 'is_active',
            header: t('doctors.columns.status', { ns: 'masterData' }),
            className: 'py-1',
            render: (doctor) => (
                <Badge
                    variant={doctor.is_active ? 'default' : 'outline'}
                    className="text-[10px]"
                >
                    {doctor.is_active
                        ? t('status.active', { ns: 'common' })
                        : t('status.inactive', { ns: 'common' })}
                </Badge>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 py-1 text-right',
            render: (doctor) => {
                if (!canManage) {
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
                                <DropdownMenuItem
                                    onClick={() => onEdit(doctor)}
                                >
                                    <Edit2 className="mr-2 size-3.5" />
                                    {t('doctors.actions.editProfile', {
                                        ns: 'masterData',
                                    })}
                                </DropdownMenuItem>
                                <DropdownMenuItem asChild>
                                    <Link
                                        href={route(
                                            'master-data.doctors.edit',
                                            doctor.id,
                                        )}
                                    >
                                        <Calendar className="mr-2 size-3.5" />
                                        {t('doctors.actions.schedules', {
                                            ns: 'masterData',
                                        })}
                                    </Link>
                                </DropdownMenuItem>
                                {doctor.is_active && (
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={() => onDeactivate(doctor)}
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
