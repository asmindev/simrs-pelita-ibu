import { router } from '@inertiajs/react';
import { Receipt, Search } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { TableToolbar } from '@/shared/components/table-toolbar';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';

import {
    TARIFF_CATEGORY_VALUES,
    type TariffFilters as Filters,
    type UnitOption,
} from '../types/tariff';

type Props = {
    filters: Filters;
    units: UnitOption[];
    current: number;
    total: number;
    actions?: ReactNode;
};

export function TariffFilters({
    filters,
    units,
    current,
    total,
    actions,
}: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const [search, setSearch] = useState(filters.search);
    const [category, setCategory] = useState(filters.category || 'all');
    const [unitId, setUnitId] = useState(filters.unit_id || 'all');
    const [status, setStatus] = useState(filters.status || 'all');

    function submit(event: FormEvent) {
        event.preventDefault();

        router.get(
            route('master-data.tariffs.index'),
            {
                search: search || undefined,
                category: category === 'all' ? undefined : category,
                unit_id: unitId === 'all' ? undefined : unitId,
                status: status === 'all' ? undefined : status,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function reset() {
        setSearch('');
        setCategory('all');
        setUnitId('all');
        setStatus('all');

        router.get(
            route('master-data.tariffs.index'),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <TableToolbar
            title={t('tariffs.title')}
            description={t('tariffs.description')}
            icon={Receipt}
            current={current}
            total={total}
            actions={
                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={reset}
                        className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
                    >
                        {t('actions.reset', { ns: 'common' })}
                    </Button>
                    {actions}
                </div>
            }
        >
            <form
                onSubmit={submit}
                className="flex flex-1 flex-wrap items-center gap-2"
            >
                <div className="relative min-w-44 flex-1 sm:max-w-xs">
                    <Search className="absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder={t('tariffs.searchPlaceholder')}
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        className="h-8 bg-background pl-8 text-xs"
                    />
                </div>

                <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="h-8 w-36 bg-background text-xs">
                        <SelectValue
                            placeholder={t('status.allCategories', {
                                ns: 'common',
                            })}
                        />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">
                            {t('status.allCategories', { ns: 'common' })}
                        </SelectItem>
                        {TARIFF_CATEGORY_VALUES.map((value) => (
                            <SelectItem key={value} value={value}>
                                {t(`enums.tariffCategory.${value}`, {
                                    ns: 'common',
                                })}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={unitId} onValueChange={setUnitId}>
                    <SelectTrigger className="h-8 w-36 bg-background text-xs">
                        <SelectValue
                            placeholder={t('status.allUnits', { ns: 'common' })}
                        />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">
                            {t('status.allUnits', { ns: 'common' })}
                        </SelectItem>
                        {units.map((unit) => (
                            <SelectItem key={unit.id} value={String(unit.id)}>
                                {unit.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="h-8 w-32 bg-background text-xs">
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
                        <SelectItem value="active">
                            {t('status.active', { ns: 'common' })}
                        </SelectItem>
                        <SelectItem value="inactive">
                            {t('status.inactive', { ns: 'common' })}
                        </SelectItem>
                    </SelectContent>
                </Select>

                <Button type="submit" size="sm" className="h-8 text-xs">
                    {t('actions.apply', { ns: 'common' })}
                </Button>
            </form>
        </TableToolbar>
    );
}
