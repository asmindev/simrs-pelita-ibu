import { router } from '@inertiajs/react';
import { Building2, Search } from 'lucide-react';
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

import { UNIT_TYPE_VALUES, type UnitFilters as Filters } from '../types/unit';

type Props = {
    filters: Filters;
    current: number;
    total: number;
    actions?: ReactNode;
};

export function UnitFilters({ filters, current, total, actions }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const [search, setSearch] = useState(filters.search);
    const [type, setType] = useState(filters.type || 'all');
    const [status, setStatus] = useState(filters.status || 'all');

    function submit(event: FormEvent) {
        event.preventDefault();

        router.get(
            route('master-data.units.index'),
            {
                search: search || undefined,
                type: type === 'all' ? undefined : type,
                status: status === 'all' ? undefined : status,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function reset() {
        setSearch('');
        setType('all');
        setStatus('all');

        router.get(
            route('master-data.units.index'),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <TableToolbar
            title={t('units.title', { ns: 'masterData' })}
            description={t('units.description', { ns: 'masterData' })}
            icon={Building2}
            current={current}
            total={total}
            actions={actions}
        >
            <form
                onSubmit={submit}
                className="flex w-full flex-wrap items-center gap-2 sm:w-auto"
            >
                <div className="relative min-w-48 flex-1 sm:w-64 sm:flex-none">
                    <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        id="unit-search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder={t('units.searchPlaceholder', {
                            ns: 'masterData',
                        })}
                        className="h-8 bg-background pl-8 text-xs"
                        aria-label={t('units.searchAria', { ns: 'masterData' })}
                    />
                </div>

                <Select value={type} onValueChange={setType}>
                    <SelectTrigger
                        id="unit-type"
                        className="h-8 w-36 bg-background text-xs"
                        aria-label={t('units.typeAria', { ns: 'masterData' })}
                    >
                        <SelectValue
                            placeholder={t('status.allTypes', { ns: 'common' })}
                        />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">
                            {t('status.allTypes', { ns: 'common' })}
                        </SelectItem>
                        {UNIT_TYPE_VALUES.map((typeValue) => (
                            <SelectItem key={typeValue} value={typeValue}>
                                {t(`enums.unitType.${typeValue}`, {
                                    ns: 'common',
                                })}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger
                        id="unit-status"
                        className="h-8 w-36 bg-background text-xs"
                        aria-label={t('units.statusAria', { ns: 'masterData' })}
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
                        <SelectItem value="active">
                            {t('status.active', { ns: 'common' })}
                        </SelectItem>
                        <SelectItem value="inactive">
                            {t('status.inactive', { ns: 'common' })}
                        </SelectItem>
                    </SelectContent>
                </Select>

                <Button
                    type="submit"
                    size="sm"
                    className="h-8 shrink-0 text-xs"
                >
                    {t('actions.search', { ns: 'common' })}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 shrink-0 text-xs"
                    onClick={reset}
                >
                    {t('actions.reset', { ns: 'common' })}
                </Button>
            </form>
        </TableToolbar>
    );
}
