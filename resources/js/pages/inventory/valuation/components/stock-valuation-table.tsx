import { router } from '@inertiajs/react';
import { Layers, Search } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
    DataTable,
    type DataTableColumn,
} from '@/shared/components/data-table';
import { FilterPopover } from '@/shared/components/filter-popover';
import { Pagination } from '@/shared/components/pagination';
import { TableToolbar } from '@/shared/components/table-toolbar';
import { formatCurrency, formatDateTime } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';

import type { PaginatedData, StockValuationLayer } from '../../types/inventory';

type Props = {
    layers: PaginatedData<StockValuationLayer>;
    filters: {
        search: string;
        direction: string;
    };
};

export function StockValuationTable({ layers, filters }: Props) {
    const { t } = useTranslation('inventory');
    const [search, setSearch] = useState(filters.search || '');
    const [direction, setDirection] = useState(filters.direction || 'all');

    const activeFilterCount = direction !== 'all' ? 1 : 0;

    function executeFilter(next?: { search?: string; direction?: string }) {
        const s = next?.search !== undefined ? next.search : search;
        const d = next?.direction !== undefined ? next.direction : direction;

        router.get(
            route('inventory.valuation.index'),
            {
                search: s || undefined,
                direction: d === 'all' ? undefined : d,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function handleSearchSubmit(event: FormEvent) {
        event.preventDefault();
        executeFilter();
    }

    function resetFilters() {
        setDirection('all');
        executeFilter({ direction: 'all' });
    }

    const columns: DataTableColumn<StockValuationLayer>[] = [
        {
            key: 'reference',
            header: t('valuation.table.columns.reference'),
            className: 'py-1.5',
            render: (layer) => (
                <span className="font-mono text-xs font-semibold text-foreground">
                    {layer.reference ??
                        layer.stock_movement?.reference_number ??
                        `SVL-${layer.id}`}
                </span>
            ),
        },
        {
            key: 'created_at',
            header: t('valuation.table.columns.time'),
            className: 'py-1.5',
            render: (layer) => (
                <span className="text-xs text-muted-foreground">
                    {formatDateTime(layer.created_at)}
                </span>
            ),
        },
        {
            key: 'product',
            header: t('valuation.table.columns.product'),
            className: 'max-w-52 py-1.5',
            render: (layer) => (
                <span
                    className="block truncate text-xs font-medium text-foreground"
                    title={layer.product?.name ?? undefined}
                >
                    {layer.product?.name ?? '-'}
                </span>
            ),
        },
        {
            key: 'location',
            header: t('valuation.table.columns.location'),
            className: 'py-1.5',
            render: (layer) =>
                layer.location ? (
                    <span className="text-xs text-foreground">
                        {layer.location.name}
                    </span>
                ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                ),
        },
        {
            key: 'quantity',
            header: t('valuation.table.columns.layerQty'),
            className: 'py-1.5 text-right',
            render: (layer) => {
                const isPositive = layer.quantity > 0;
                return (
                    <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                            isPositive ? 'text-primary' : 'text-destructive'
                        }`}
                    >
                        {isPositive ? `+${layer.quantity}` : layer.quantity}{' '}
                        {layer.product?.unit_of_measure ?? ''}
                    </span>
                );
            },
        },
        {
            key: 'remaining_qty',
            header: t('valuation.table.columns.remainingQty'),
            className: 'py-1.5 text-right',
            render: (layer) => (
                <span className="font-mono text-xs font-medium text-foreground tabular-nums">
                    {layer.remaining_qty.toLocaleString('id-ID')}{' '}
                    {layer.product?.unit_of_measure ?? ''}
                </span>
            ),
        },
        {
            key: 'unit_cost',
            header: t('valuation.table.columns.unitCost'),
            className: 'py-1.5 text-right',
            render: (layer) => (
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {formatCurrency(layer.unit_cost)}
                </span>
            ),
        },
        {
            key: 'value',
            header: t('valuation.table.columns.layerValue'),
            className: 'py-1.5 text-right',
            render: (layer) => {
                const isPositive = layer.value >= 0;
                return (
                    <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                            isPositive ? 'text-foreground' : 'text-destructive'
                        }`}
                    >
                        {formatCurrency(layer.value)}
                    </span>
                );
            },
        },
        {
            key: 'remaining_value',
            header: t('valuation.table.columns.remainingValue'),
            className: 'py-1.5 text-right',
            render: (layer) => (
                <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                    {formatCurrency(layer.remaining_value)}
                </span>
            ),
        },
        {
            key: 'pic',
            header: t('valuation.table.columns.officer'),
            className: 'py-1.5',
            render: (layer) => (
                <span className="text-xs text-foreground">
                    {layer.user?.name ?? t('valuation.table.systemUser')}
                </span>
            ),
        },
        {
            key: 'description',
            header: t('valuation.table.columns.notes'),
            className: 'max-w-44 py-1.5',
            render: (layer) => (
                <span
                    className="block truncate text-xs text-muted-foreground"
                    title={layer.description ?? undefined}
                >
                    {layer.description ?? '-'}
                </span>
            ),
        },
    ];

    return (
        <DataTable<StockValuationLayer>
            columns={columns}
            rows={layers.data}
            rowKey={(layer) => layer.id}
            empty={t('valuation.table.empty')}
            toolbar={
                <TableToolbar
                    title={t('valuation.table.title')}
                    description={t('valuation.table.description')}
                    icon={Layers}
                    current={layers.data.length}
                    total={layers.total}
                >
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex w-full flex-wrap items-center gap-2 sm:w-auto"
                    >
                        <div className="relative min-w-44 flex-1 sm:w-56 sm:flex-none">
                            <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="layer-search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={t(
                                    'valuation.table.searchPlaceholder',
                                )}
                                className="h-8 bg-background pl-8 text-xs"
                                aria-label={t('valuation.table.searchAria')}
                            />
                        </div>

                        <Button
                            type="submit"
                            size="sm"
                            className="h-8 shrink-0 text-xs"
                        >
                            {t('valuation.table.searchButton')}
                        </Button>

                        <FilterPopover
                            title={t('valuation.table.filterTitle')}
                            activeCount={activeFilterCount}
                            onApply={() => executeFilter()}
                            onReset={resetFilters}
                        >
                            <div className="space-y-1.5">
                                <Label className="text-xs font-medium">
                                    {t('valuation.table.layerType')}
                                </Label>
                                <Select
                                    value={direction}
                                    onValueChange={setDirection}
                                >
                                    <SelectTrigger className="h-8 bg-background text-xs">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            {t('valuation.table.allLayers')}
                                        </SelectItem>
                                        <SelectItem value="remaining">
                                            {t('valuation.table.remainingOnly')}
                                        </SelectItem>
                                        <SelectItem value="in">
                                            {t('valuation.table.layerIn')}
                                        </SelectItem>
                                        <SelectItem value="out">
                                            {t('valuation.table.layerOut')}
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </FilterPopover>
                    </form>
                </TableToolbar>
            }
            footer={
                <Pagination
                    links={layers.links}
                    from={layers.from}
                    to={layers.to}
                    total={layers.total}
                />
            }
        />
    );
}
