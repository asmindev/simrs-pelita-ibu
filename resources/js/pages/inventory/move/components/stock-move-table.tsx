import { router } from '@inertiajs/react';
import type { TFunction } from 'i18next';
import {
    ArrowDownRight,
    ArrowLeftRight,
    ArrowRight,
    ArrowUpRight,
    Plus,
    RotateCcw,
    Search,
    SlidersHorizontal,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Can } from '@/shared/components/can';
import {
    DataTable,
    type DataTableColumn,
} from '@/shared/components/data-table';
import { FilterPopover } from '@/shared/components/filter-popover';
import { Pagination } from '@/shared/components/pagination';
import { TableToolbar } from '@/shared/components/table-toolbar';
import { formatCurrency, formatDateTime } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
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

import type {
    PaginatedData,
    StockLocation,
    StockMovement,
    StockMovementType,
} from '../../types/inventory';

type Props = {
    movements: PaginatedData<StockMovement>;
    locations: StockLocation[];
    filters: {
        search: string;
        type: string;
        location_id: string;
    };
    onCreateMoveClick: () => void;
};

function getMovementTypeBadge(
    type: StockMovementType,
    t: TFunction<'inventory'>,
) {
    switch (type) {
        case 'in':
            return (
                <Badge
                    variant="default"
                    className="gap-1 px-1.5 py-0 text-[11px] leading-5"
                >
                    <ArrowDownRight className="size-3" />
                    {t('moveTypes.in')}
                </Badge>
            );
        case 'out':
        case 'dispensing':
            return (
                <Badge
                    variant="destructive"
                    className="gap-1 px-1.5 py-0 text-[11px] leading-5"
                >
                    <ArrowUpRight className="size-3" />
                    {type === 'dispensing'
                        ? t('moveTypes.dispensing')
                        : t('moveTypes.out')}
                </Badge>
            );
        case 'transfer':
            return (
                <Badge
                    variant="secondary"
                    className="gap-1 px-1.5 py-0 text-[11px] leading-5"
                >
                    <ArrowLeftRight className="size-3" />
                    {t('moveTypes.transfer')}
                </Badge>
            );
        case 'adjustment':
        case 'opname':
            return (
                <Badge
                    variant="outline"
                    className="gap-1 px-1.5 py-0 text-[11px] leading-5"
                >
                    <SlidersHorizontal className="size-3" />
                    {t('moveTypes.opname')}
                </Badge>
            );
        case 'return':
            return (
                <Badge
                    variant="secondary"
                    className="gap-1 px-1.5 py-0 text-[11px] leading-5"
                >
                    <RotateCcw className="size-3" />
                    {t('moveTypes.return')}
                </Badge>
            );
    }
}

export function StockMoveTable({
    movements,
    locations,
    filters,
    onCreateMoveClick,
}: Props) {
    const { t } = useTranslation('inventory');
    const [search, setSearch] = useState(filters.search || '');
    const [moveType, setMoveType] = useState(filters.type || 'all');
    const [locationId, setLocationId] = useState(filters.location_id || 'all');

    const activeFilterCount =
        (moveType !== 'all' ? 1 : 0) + (locationId !== 'all' ? 1 : 0);

    function executeFilter(next?: {
        search?: string;
        moveType?: string;
        locationId?: string;
    }) {
        const s = next?.search !== undefined ? next.search : search;
        const t = next?.moveType !== undefined ? next.moveType : moveType;
        const loc =
            next?.locationId !== undefined ? next.locationId : locationId;

        router.get(
            route('inventory.moves.index'),
            {
                search: s || undefined,
                type: t === 'all' ? undefined : t,
                location_id: loc === 'all' ? undefined : loc,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function handleSearchSubmit(event: FormEvent) {
        event.preventDefault();
        executeFilter();
    }

    function resetFilters() {
        setMoveType('all');
        setLocationId('all');
        executeFilter({ moveType: 'all', locationId: 'all' });
    }

    const columns: DataTableColumn<StockMovement>[] = [
        {
            key: 'reference',
            header: t('moves.table.columns.reference'),
            className: 'py-1.5',
            render: (move) => (
                <span className="font-mono text-xs font-semibold text-foreground">
                    {move.reference_number ?? `MOV-${move.id}`}
                </span>
            ),
        },
        {
            key: 'origin',
            header: t('moves.table.columns.origin'),
            className: 'py-1.5',
            render: (move) =>
                move.origin ? (
                    <span className="font-mono text-xs text-primary">
                        {move.origin}
                    </span>
                ) : (
                    <span className="text-xs text-muted-foreground">-</span>
                ),
        },
        {
            key: 'created_at',
            header: t('moves.table.columns.time'),
            className: 'py-1.5',
            render: (move) => (
                <span className="text-xs text-muted-foreground">
                    {formatDateTime(move.created_at)}
                </span>
            ),
        },
        {
            key: 'type',
            header: t('moves.table.columns.operation'),
            className: 'py-1.5',
            render: (move) => getMovementTypeBadge(move.type, t),
        },
        {
            key: 'product',
            header: t('moves.table.columns.product'),
            className: 'max-w-52 py-1.5',
            render: (move) => (
                <span
                    className="block truncate text-xs font-medium text-foreground"
                    title={move.product?.name ?? undefined}
                >
                    {move.product?.name ?? '-'}
                </span>
            ),
        },
        {
            key: 'locations',
            header: t('moves.table.columns.location'),
            className: 'py-1.5',
            render: (move) => (
                <div className="flex items-center gap-1 text-xs">
                    <Badge
                        variant="outline"
                        className="px-1.5 py-0 text-[10px] font-normal"
                    >
                        {move.source_location?.name ??
                            t('moves.table.externalLocation')}
                    </Badge>
                    <ArrowRight className="size-3 shrink-0 text-muted-foreground" />
                    <Badge
                        variant="outline"
                        className="px-1.5 py-0 text-[10px] font-normal"
                    >
                        {move.destination_location?.name ??
                            t('moves.table.externalLocation')}
                    </Badge>
                </div>
            ),
        },
        {
            key: 'quantity',
            header: t('moves.table.columns.quantity'),
            className: 'py-1.5 text-right',
            render: (move) => {
                const isPositive = move.quantity > 0;
                const isTransfer = move.type === 'transfer';

                return (
                    <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                            isTransfer
                                ? 'text-foreground'
                                : isPositive
                                  ? 'text-primary'
                                  : 'text-destructive'
                        }`}
                    >
                        {isTransfer
                            ? move.quantity
                            : isPositive
                              ? `+${move.quantity}`
                              : move.quantity}{' '}
                        {move.product?.unit_of_measure ?? ''}
                    </span>
                );
            },
        },
        {
            key: 'balance',
            header: t('moves.table.columns.balance'),
            className: 'py-1.5 text-right',
            render: (move) => (
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {move.balance_before} &rarr; {move.balance_after}
                </span>
            ),
        },
        {
            key: 'unit_cost',
            header: t('moves.table.columns.unitCost'),
            className: 'py-1.5 text-right',
            render: (move) => (
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    {formatCurrency(move.unit_cost)}
                </span>
            ),
        },
        {
            key: 'value',
            header: t('moves.table.columns.value'),
            className: 'py-1.5 text-right',
            render: (move) => (
                <span className="font-mono text-xs font-semibold text-foreground tabular-nums">
                    {formatCurrency(move.total_value)}
                </span>
            ),
        },
        {
            key: 'user',
            header: t('moves.table.columns.officer'),
            className: 'py-1.5',
            render: (move) => (
                <span className="text-xs font-medium text-foreground">
                    {move.user?.name ?? t('moves.table.systemUser')}
                </span>
            ),
        },
        {
            key: 'reason',
            header: t('moves.table.columns.notes'),
            className: 'max-w-44 py-1.5',
            render: (move) => (
                <span
                    className="block truncate text-xs text-muted-foreground"
                    title={move.reason ?? undefined}
                >
                    {move.reason ?? '-'}
                </span>
            ),
        },
    ];

    return (
        <DataTable<StockMovement>
            columns={columns}
            rows={movements.data}
            rowKey={(move) => move.id}
            empty={t('moves.table.empty')}
            toolbar={
                <TableToolbar
                    title={t('moves.table.title')}
                    description={t('moves.table.description')}
                    icon={ArrowLeftRight}
                    current={movements.data.length}
                    total={movements.total}
                    actions={
                        <Can permission="pharmacy.stock.adjust">
                            <Button
                                size="sm"
                                onClick={onCreateMoveClick}
                                className="h-8 gap-1.5 text-xs font-medium"
                            >
                                <Plus className="size-3.5" />
                                {t('moves.table.recordMove')}
                            </Button>
                        </Can>
                    }
                >
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex w-full flex-wrap items-center gap-2 sm:w-auto"
                    >
                        <div className="relative min-w-44 flex-1 sm:w-56 sm:flex-none">
                            <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                id="move-search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={t('moves.table.searchPlaceholder')}
                                className="h-8 bg-background pl-8 text-xs"
                                aria-label={t('moves.table.searchAria')}
                            />
                        </div>

                        <Button
                            type="submit"
                            size="sm"
                            className="h-8 shrink-0 text-xs"
                        >
                            {t('moves.table.searchButton')}
                        </Button>

                        <FilterPopover
                            title={t('moves.table.filterTitle')}
                            activeCount={activeFilterCount}
                            onApply={() => executeFilter()}
                            onReset={resetFilters}
                        >
                            <div className="space-y-3">
                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">
                                        {t('moves.table.operationType')}
                                    </Label>
                                    <Select
                                        value={moveType}
                                        onValueChange={setMoveType}
                                    >
                                        <SelectTrigger className="h-8 bg-background text-xs">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">
                                                {t('moves.table.allOperations')}
                                            </SelectItem>
                                            <SelectItem value="in">
                                                {t('moves.table.typeIn')}
                                            </SelectItem>
                                            <SelectItem value="out">
                                                {t('moves.table.typeOut')}
                                            </SelectItem>
                                            <SelectItem value="transfer">
                                                {t('moves.table.typeTransfer')}
                                            </SelectItem>
                                            <SelectItem value="dispensing">
                                                {t(
                                                    'moves.table.typeDispensing',
                                                )}
                                            </SelectItem>
                                            <SelectItem value="adjustment">
                                                {t(
                                                    'moves.table.typeAdjustment',
                                                )}
                                            </SelectItem>
                                            <SelectItem value="return">
                                                {t('moves.table.typeReturn')}
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1.5">
                                    <Label className="text-xs font-medium">
                                        {t('moves.table.locationFilter')}
                                    </Label>
                                    <Select
                                        value={locationId}
                                        onValueChange={setLocationId}
                                    >
                                        <SelectTrigger className="h-8 bg-background text-xs">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="all">
                                                {t('moves.table.allLocations')}
                                            </SelectItem>
                                            {locations.map((loc) => (
                                                <SelectItem
                                                    key={loc.id}
                                                    value={String(loc.id)}
                                                >
                                                    {loc.name} ({loc.code})
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </FilterPopover>
                    </form>
                </TableToolbar>
            }
            footer={
                <Pagination
                    links={movements.links}
                    from={movements.from}
                    to={movements.to}
                    total={movements.total}
                />
            }
        />
    );
}
