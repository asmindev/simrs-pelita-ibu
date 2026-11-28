import {
    ArrowLeftRight,
    CalendarClock,
    Search,
    SlidersHorizontal,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Can } from '@/shared/components/can';
import {
    DataTable,
    type DataTableColumn,
} from '@/shared/components/data-table';
import { TableToolbar } from '@/shared/components/table-toolbar';
import { formatCurrency, formatDate } from '@/shared/lib/format';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';

import type { ProductBatch, StockQuant } from '../../../types/inventory';
import { getExpiryBadge } from '../../components/stock-item-columns';

type Props = {
    quants: StockQuant[];
    unitOfMeasure: string;
    onTransfer: (quant: StockQuant) => void;
    onAdjust: (batch: ProductBatch) => void;
};

export function StockExpiryTable({
    quants,
    unitOfMeasure,
    onTransfer,
    onAdjust,
}: Props) {
    const { t } = useTranslation('inventory');
    const [search, setSearch] = useState('');

    const filtered = useMemo(() => {
        if (!search.trim()) return quants;
        const q = search.toLowerCase();
        return quants.filter((item) => {
            const exp = item.product_batch?.expiry_date
                ? formatDate(item.product_batch.expiry_date).toLowerCase()
                : '';
            const price = String(item.product_batch?.buy_price ?? '');
            return exp.includes(q) || price.includes(q);
        });
    }, [quants, search]);

    const columns = useMemo<DataTableColumn<StockQuant>[]>(
        () => [
            {
                key: 'expiry_date',
                header: t('stock.show.expiryTable.columns.expiryDate'),
                className: 'py-1.5',
                render: (quant) =>
                    quant.product_batch?.expiry_date ? (
                        getExpiryBadge(quant.product_batch.expiry_date, t)
                    ) : (
                        <span className="text-xs text-muted-foreground">-</span>
                    ),
            },
            {
                key: 'buy_price',
                header: t('stock.show.expiryTable.columns.buyPrice'),
                className: 'py-1.5 text-right',
                render: (quant) => (
                    <span className="font-mono text-xs text-foreground tabular-nums">
                        {formatCurrency(quant.product_batch?.buy_price ?? 0)}
                    </span>
                ),
            },
            {
                key: 'quantity',
                header: t('stock.show.expiryTable.columns.remainingStock'),
                className: 'py-1.5 text-right',
                render: (quant) => (
                    <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                        {quant.quantity.toLocaleString('id-ID')}{' '}
                        <span className="font-normal text-muted-foreground">
                            {unitOfMeasure}
                        </span>
                    </span>
                ),
            },
            {
                key: 'value',
                header: t('stock.show.expiryTable.columns.stockValue'),
                className: 'py-1.5 text-right',
                render: (quant) => {
                    const price = quant.product_batch?.buy_price ?? 0;
                    return (
                        <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                            {formatCurrency(quant.quantity * price)}
                        </span>
                    );
                },
            },
            {
                key: 'actions',
                header: '',
                className: 'w-44 py-1.5 text-right',
                render: (quant) => (
                    <Can permission="pharmacy.stock.adjust">
                        <div className="flex justify-end gap-1.5">
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => onTransfer(quant)}
                                className="h-6 gap-1 bg-background px-2 text-[11px]"
                            >
                                <ArrowLeftRight className="size-3" />
                                {t('stock.show.expiryTable.actions.transfer')}
                            </Button>
                            {quant.product_batch && (
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="default"
                                    onClick={() =>
                                        quant.product_batch &&
                                        onAdjust(quant.product_batch)
                                    }
                                    className="h-6 gap-1 px-2 text-[11px]"
                                >
                                    <SlidersHorizontal className="size-3" />
                                    {t('stock.show.expiryTable.actions.opname')}
                                </Button>
                            )}
                        </div>
                    </Can>
                ),
            },
        ],
        [t, unitOfMeasure, onTransfer, onAdjust],
    );

    return (
        <DataTable<StockQuant>
            columns={columns}
            rows={filtered}
            rowKey={(quant) => quant.id}
            empty={t('stock.show.expiryTable.empty')}
            toolbar={
                <TableToolbar
                    title={t('stock.show.expiryTable.title')}
                    description={t('stock.show.expiryTable.description')}
                    icon={CalendarClock}
                    current={filtered.length}
                    total={quants.length}
                >
                    <div className="relative w-full sm:w-56">
                        <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={t(
                                'stock.show.expiryTable.searchPlaceholder',
                            )}
                            className="h-8 bg-background pl-8 text-xs"
                            aria-label={t('stock.show.expiryTable.searchAria')}
                        />
                    </div>
                </TableToolbar>
            }
        />
    );
}
