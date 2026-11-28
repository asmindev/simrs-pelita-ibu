import type { TFunction } from 'i18next';
import {
    ArrowDownRight,
    ArrowLeftRight,
    ArrowUpRight,
    History,
    RotateCcw,
    Search,
    SlidersHorizontal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
    DataTable,
    type DataTableColumn,
} from '@/shared/components/data-table';
import { TableToolbar } from '@/shared/components/table-toolbar';
import { formatDateTime } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';
import { Input } from '@/shared/ui/input';

import type { Product } from '../../types/product';

type NonNullableMovement = NonNullable<Product['stock_movements']>[number];

interface ProductStockMovementTableProps {
    movements?: Product['stock_movements'];
    unitOfMeasure: string;
}

function getMovementTypeBadge(
    type: string,
    t: TFunction<['masterData', 'common']>,
) {
    switch (type) {
        case 'in':
            return (
                <Badge variant="default" className="gap-1 text-[10px]">
                    <ArrowDownRight className="size-3" />
                    {t('products.show.movements.badges.in')}
                </Badge>
            );
        case 'dispensing':
        case 'out':
            return (
                <Badge
                    variant="outline"
                    className="gap-1 border-destructive/40 text-[10px] text-destructive"
                >
                    <ArrowUpRight className="size-3" />
                    {t('products.show.movements.badges.out')}
                </Badge>
            );
        case 'transfer':
            return (
                <Badge variant="secondary" className="gap-1 text-[10px]">
                    <ArrowLeftRight className="size-3" />
                    {t('products.show.movements.badges.transfer')}
                </Badge>
            );
        case 'adjustment':
        case 'opname':
            return (
                <Badge variant="secondary" className="gap-1 text-[10px]">
                    <SlidersHorizontal className="size-3" />
                    {t('products.show.movements.badges.adjustment')}
                </Badge>
            );
        case 'return':
            return (
                <Badge variant="outline" className="gap-1 text-[10px]">
                    <RotateCcw className="size-3" />
                    {t('products.show.movements.badges.return')}
                </Badge>
            );
        default:
            return (
                <Badge variant="outline" className="text-[10px]">
                    {type}
                </Badge>
            );
    }
}

export function ProductStockMovementTable({
    movements = [],
    unitOfMeasure,
}: ProductStockMovementTableProps) {
    const { t } = useTranslation(['masterData', 'common']);
    const [search, setSearch] = useState('');

    const filteredMovements = useMemo(() => {
        if (!search.trim()) return movements;
        const q = search.toLowerCase();
        return movements.filter(
            (m) =>
                (m.product_batch?.batch_number &&
                    m.product_batch.batch_number.toLowerCase().includes(q)) ||
                (m.reference_number &&
                    m.reference_number.toLowerCase().includes(q)) ||
                (m.reason && m.reason.toLowerCase().includes(q)) ||
                (m.user?.name && m.user.name.toLowerCase().includes(q)) ||
                m.type.toLowerCase().includes(q),
        );
    }, [movements, search]);

    const columns = useMemo<DataTableColumn<NonNullableMovement>[]>(
        () => [
            {
                key: 'index',
                header: t('table.no', { ns: 'common' }),
                className: 'w-12 text-center',
                render: (_, index) => (
                    <span className="font-mono text-xs text-muted-foreground">
                        {(index ?? 0) + 1}
                    </span>
                ),
            },
            {
                key: 'created_at',
                header: t('products.show.movements.columns.dateTime'),
                render: (move) => (
                    <span className="text-xs text-muted-foreground">
                        {formatDateTime(move.created_at)}
                    </span>
                ),
            },
            {
                key: 'type',
                header: t('products.show.movements.columns.type'),
                render: (move) => getMovementTypeBadge(move.type, t),
            },
            {
                key: 'batch',
                header: t('products.show.movements.columns.batchLocation'),
                render: (move) => (
                    <div className="space-y-0.5">
                        <span className="font-mono text-xs text-foreground">
                            {move.product_batch?.batch_number ?? '-'}
                        </span>
                        {move.reference_number && (
                            <div className="font-mono text-[10px] text-muted-foreground">
                                {move.reference_number}
                            </div>
                        )}
                        {(move.source_location ||
                            move.destination_location) && (
                            <div className="text-[10px] text-muted-foreground">
                                {move.source_location?.code ?? '?'} &rarr;{' '}
                                {move.destination_location?.code ?? '?'}
                            </div>
                        )}
                    </div>
                ),
            },
            {
                key: 'quantity',
                header: t('products.show.movements.columns.quantity'),
                className: 'text-right',
                render: (move) => {
                    const isPositive = move.quantity > 0;
                    return (
                        <span
                            className={`font-mono text-xs font-bold tabular-nums ${
                                isPositive ? 'text-primary' : 'text-destructive'
                            }`}
                        >
                            {isPositive ? `+${move.quantity}` : move.quantity}{' '}
                            {unitOfMeasure}
                        </span>
                    );
                },
            },
            {
                key: 'balance_before',
                header: t('products.show.movements.columns.balanceBefore'),
                className: 'text-right',
                render: (move) => (
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {move.balance_before.toLocaleString('id-ID')}{' '}
                        {unitOfMeasure}
                    </span>
                ),
            },
            {
                key: 'balance_after',
                header: t('products.show.movements.columns.balanceAfter'),
                className: 'text-right',
                render: (move) => (
                    <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                        {move.balance_after.toLocaleString('id-ID')}{' '}
                        {unitOfMeasure}
                    </span>
                ),
            },
            {
                key: 'user',
                header: t('products.show.movements.columns.pic'),
                render: (move) => (
                    <span className="text-xs text-foreground">
                        {move.user?.name ?? '-'}
                    </span>
                ),
            },
            {
                key: 'reason',
                header: t('products.show.movements.columns.reason'),
                render: (move) => (
                    <span className="max-w-[200px] truncate text-xs text-muted-foreground">
                        {move.reason || '-'}
                    </span>
                ),
            },
        ],
        [unitOfMeasure, t],
    );

    return (
        <DataTable<NonNullableMovement>
            columns={columns}
            rows={filteredMovements}
            rowKey={(move) => move.id}
            empty={t('products.show.movements.empty')}
            toolbar={
                <TableToolbar
                    title={t('products.show.movements.title')}
                    description={t('products.show.movements.description')}
                    icon={History}
                    current={filteredMovements.length}
                    total={movements.length}
                >
                    <div className="relative min-w-48 sm:w-64">
                        <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder={t(
                                'products.show.movements.searchPlaceholder',
                            )}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="h-8 bg-background pl-8 text-xs"
                        />
                    </div>
                </TableToolbar>
            }
        />
    );
}
