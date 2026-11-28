import { router } from '@inertiajs/react';
import { ClipboardList, Search } from 'lucide-react';
import { type FormEvent, type ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FilterPopover } from '@/shared/components/filter-popover';
import { TableToolbar } from '@/shared/components/table-toolbar';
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

import type { EncounterFilters as Filters } from '../../../types/registration';

type Props = {
    filters: Filters;
    units: Array<{ id: number; name: string; code: string }>;
    current: number;
    total: number;
    actions?: ReactNode;
};

export function EncounterFiltersComponent({
    filters,
    units,
    current,
    total,
    actions,
}: Props) {
    const { t } = useTranslation(['registration', 'common']);
    const today = new Date().toISOString().slice(0, 10);
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'all');
    const [unitId, setUnitId] = useState<string>(
        filters.unit_id ? String(filters.unit_id) : 'all',
    );
    const [date, setDate] = useState(filters.date || today);

    const activeFilterCount =
        (status !== 'all' ? 1 : 0) +
        (unitId !== 'all' ? 1 : 0) +
        (date !== today ? 1 : 0);

    function executeFilter(nextParams?: {
        search?: string;
        status?: string;
        unitId?: string;
        date?: string;
    }) {
        const s = nextParams?.search !== undefined ? nextParams.search : search;
        const st =
            nextParams?.status !== undefined ? nextParams.status : status;
        const u = nextParams?.unitId !== undefined ? nextParams.unitId : unitId;
        const d = nextParams?.date !== undefined ? nextParams.date : date;

        router.get(
            route('registration.visits.index'),
            {
                search: s || undefined,
                status: st === 'all' ? undefined : st,
                unit_id: u === 'all' ? undefined : u,
                date: d || undefined,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function handleSearchSubmit(event: FormEvent) {
        event.preventDefault();
        executeFilter();
    }

    function applyPopoverFilter() {
        executeFilter();
    }

    function resetPopoverFilters() {
        setStatus('all');
        setUnitId('all');
        setDate(today);
        executeFilter({ status: 'all', unitId: 'all', date: today });
    }

    function resetAll() {
        setSearch('');
        setStatus('all');
        setUnitId('all');
        setDate(today);

        router.get(
            route('registration.visits.index'),
            { date: today },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <TableToolbar
            title={t('list.filters.title')}
            description={t('list.filters.description')}
            icon={ClipboardList}
            current={current}
            total={total}
            actions={actions}
        >
            <form
                onSubmit={handleSearchSubmit}
                className="flex w-full flex-wrap items-center gap-2 sm:w-auto"
            >
                <div className="relative min-w-48 flex-1 sm:w-64 sm:flex-none">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={t('list.filters.searchPlaceholder')}
                        className="h-8 bg-background pl-8 text-xs"
                        aria-label={t('list.filters.searchAria')}
                    />
                </div>

                <Button
                    type="submit"
                    size="sm"
                    className="h-8 shrink-0 text-xs"
                >
                    {t('actions.search', { ns: 'common' })}
                </Button>

                <FilterPopover
                    title={t('list.filters.popoverTitle')}
                    activeCount={activeFilterCount}
                    onApply={applyPopoverFilter}
                    onReset={resetPopoverFilters}
                >
                    <div className="space-y-1.5">
                        <Label
                            htmlFor="reg-filter-date"
                            className="text-xs font-medium"
                        >
                            {t('list.filters.dateLabel')}
                        </Label>
                        <Input
                            id="reg-filter-date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="h-8 bg-background text-xs"
                            aria-label={t('list.filters.dateAria')}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <Label
                            htmlFor="reg-filter-unit"
                            className="text-xs font-medium"
                        >
                            {t('list.filters.unitLabel')}
                        </Label>
                        <Select value={unitId} onValueChange={setUnitId}>
                            <SelectTrigger
                                id="reg-filter-unit"
                                className="h-8 bg-background text-xs"
                                aria-label={t('list.filters.unitAria')}
                            >
                                <SelectValue
                                    placeholder={t('status.allUnits', {
                                        ns: 'common',
                                    })}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    {t('status.allUnits', { ns: 'common' })}
                                </SelectItem>
                                {units.map((unit) => (
                                    <SelectItem
                                        key={unit.id}
                                        value={String(unit.id)}
                                    >
                                        {unit.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-1.5">
                        <Label
                            htmlFor="reg-filter-status"
                            className="text-xs font-medium"
                        >
                            {t('list.filters.statusLabel')}
                        </Label>
                        <Select value={status} onValueChange={setStatus}>
                            <SelectTrigger
                                id="reg-filter-status"
                                className="h-8 bg-background text-xs"
                                aria-label={t('list.filters.statusAria')}
                            >
                                <SelectValue
                                    placeholder={t('status.allStatus', {
                                        ns: 'common',
                                    })}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">
                                    {t('status.allStatus', { ns: 'common' })}
                                </SelectItem>
                                <SelectItem value="arrived">
                                    {t('enums.encounterStatus.arrived', {
                                        ns: 'common',
                                    })}
                                </SelectItem>
                                <SelectItem value="in_consultation">
                                    {t('enums.queueStatus.serving', {
                                        ns: 'common',
                                    })}
                                </SelectItem>
                                <SelectItem value="finished">
                                    {t('enums.encounterStatus.finished', {
                                        ns: 'common',
                                    })}
                                </SelectItem>
                                <SelectItem value="cancelled">
                                    {t('enums.encounterStatus.cancelled', {
                                        ns: 'common',
                                    })}
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </FilterPopover>

                {(activeFilterCount > 0 || search !== '') && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 shrink-0 text-xs text-muted-foreground hover:text-foreground"
                        onClick={resetAll}
                    >
                        {t('actions.reset', { ns: 'common' })}
                    </Button>
                )}
            </form>
        </TableToolbar>
    );
}
