import { Link } from '@inertiajs/react';
import type { TFunction } from 'i18next';
import { Edit2, MoreHorizontal, Trash2 } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { formatCurrency } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { Tariff } from '../../types/tariff';

type CreateTariffColumnsOptions = {
    canManage: boolean;
    onDeactivate: (tariff: Tariff) => void;
    t: TFunction<['masterData', 'common']>;
};

export function createTariffColumns({
    canManage,
    onDeactivate,
    t,
}: CreateTariffColumnsOptions): DataTableColumn<Tariff>[] {
    return [
        {
            key: 'code',
            header: t('tariffs.columns.code'),
            className: 'py-1',
            render: (tariff) => (
                <span className="font-mono text-xs font-semibold text-foreground">
                    {tariff.code}
                </span>
            ),
        },
        {
            key: 'name',
            header: t('tariffs.columns.name'),
            className: 'py-1',
            render: (tariff) => (
                <Link
                    href={route('master-data.tariffs.edit', tariff.id)}
                    className="text-xs font-semibold text-foreground underline-offset-4 transition-colors hover:text-primary hover:underline"
                >
                    {tariff.name}
                </Link>
            ),
        },
        {
            key: 'category',
            header: t('tariffs.columns.category'),
            className: 'py-1',
            render: (tariff) => (
                <Badge variant="outline" className="text-[10px]">
                    {t(`enums.tariffCategory.${tariff.category}`, {
                        ns: 'common',
                        defaultValue: tariff.category,
                    })}
                </Badge>
            ),
        },
        {
            key: 'unit',
            header: t('tariffs.columns.unit'),
            className: 'py-1',
            render: (tariff) => (
                <span className="text-xs text-muted-foreground">
                    {tariff.unit?.name ?? t('tariffs.allUnitsOption')}
                </span>
            ),
        },
        {
            key: 'price',
            header: t('tariffs.columns.price'),
            className: 'py-1',
            render: (tariff) => (
                <span className="font-mono text-xs font-medium tabular-nums">
                    {formatCurrency(tariff.price)}
                </span>
            ),
        },
        {
            key: 'status',
            header: t('tariffs.columns.status'),
            className: 'py-1',
            render: (tariff) => (
                <Badge
                    variant={tariff.is_active ? 'default' : 'outline'}
                    className="text-[10px]"
                >
                    {tariff.is_active
                        ? t('status.active', { ns: 'common' })
                        : t('status.inactive', { ns: 'common' })}
                </Badge>
            ),
        },
        {
            key: 'action',
            header: '',
            className: 'w-12 py-1 text-right',
            render: (tariff) => {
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
                                <DropdownMenuItem asChild>
                                    <Link
                                        href={route(
                                            'master-data.tariffs.edit',
                                            tariff.id,
                                        )}
                                    >
                                        <Edit2 className="mr-2 size-3.5" />
                                        {t('actions.edit', { ns: 'common' })}
                                    </Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => onDeactivate(tariff)}
                                >
                                    <Trash2 className="mr-2 size-3.5" />
                                    {t('actions.delete', { ns: 'common' })}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                );
            },
        },
    ];
}
