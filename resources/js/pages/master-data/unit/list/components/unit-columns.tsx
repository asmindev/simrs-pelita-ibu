import type { TFunction } from 'i18next';
import { Edit2, MoreHorizontal, PowerOff } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { Unit } from '../../types/unit';

type CreateUnitColumnsOptions = {
    canManage: boolean;
    onEdit: (unit: Unit) => void;
    onDeactivate: (unit: Unit) => void;
    t: TFunction<['masterData', 'common']>;
};

export function createUnitColumns({
    canManage,
    onEdit,
    onDeactivate,
    t,
}: CreateUnitColumnsOptions): DataTableColumn<Unit>[] {
    return [
        {
            key: 'code',
            header: t('units.columns.code', { ns: 'masterData' }),
            className: 'py-1',
            render: (unit) => (
                <span className="font-mono text-xs font-semibold text-foreground">
                    {unit.code}
                </span>
            ),
        },
        {
            key: 'name',
            header: t('units.columns.name', { ns: 'masterData' }),
            className: 'py-1',
            render: (unit) => (
                <button
                    type="button"
                    onClick={() => onEdit(unit)}
                    className="cursor-pointer text-left text-xs font-semibold text-foreground transition-colors hover:text-primary"
                >
                    {unit.name}
                </button>
            ),
        },
        {
            key: 'type',
            header: t('units.columns.type', { ns: 'masterData' }),
            className: 'py-1',
            render: (unit) => (
                <Badge
                    variant="secondary"
                    className="font-mono text-[10px] uppercase"
                >
                    {t(`enums.unitType.${unit.type}`, { ns: 'common' })}
                </Badge>
            ),
        },
        {
            key: 'description',
            header: t('units.columns.description', { ns: 'masterData' }),
            className: 'py-1',
            render: (unit) => (
                <span className="text-xs text-muted-foreground">
                    {unit.description ?? '-'}
                </span>
            ),
        },
        {
            key: 'is_active',
            header: t('units.columns.status', { ns: 'masterData' }),
            className: 'py-1',
            render: (unit) => (
                <Badge
                    variant={unit.is_active ? 'default' : 'outline'}
                    className="text-[10px]"
                >
                    {unit.is_active
                        ? t('status.active', { ns: 'common' })
                        : t('status.inactive', { ns: 'common' })}
                </Badge>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 py-1 text-right',
            render: (unit) => {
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
                            <DropdownMenuContent align="end" className="w-36">
                                <DropdownMenuItem onClick={() => onEdit(unit)}>
                                    <Edit2 className="mr-2 size-3.5" />
                                    {t('actions.edit', { ns: 'common' })}
                                </DropdownMenuItem>
                                {unit.is_active && (
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={() => onDeactivate(unit)}
                                    >
                                        <PowerOff className="mr-2 size-3.5" />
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
