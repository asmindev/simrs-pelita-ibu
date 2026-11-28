import { router } from '@inertiajs/react';
import { Search, ShieldAlert } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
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

type Props = {
    filters: {
        search: string;
        status: string;
    };
    current: number;
    total: number;
    actions?: ReactNode;
};

export function BreakGlassFilters({ filters, current, total, actions }: Props) {
    const { t } = useTranslation('rbac');
    const [search, setSearch] = useState(filters.search || '');
    const [status, setStatus] = useState(filters.status || 'all');

    const activeFilterCount = status !== 'all' && status !== '' ? 1 : 0;

    function executeFilter(nextParams?: { search?: string; status?: string }) {
        const queryParams: Record<string, string> = {};

        const s =
            nextParams && 'search' in nextParams ? nextParams.search : search;
        const st =
            nextParams && 'status' in nextParams ? nextParams.status : status;

        if (s) queryParams.search = s;
        if (st && st !== 'all') queryParams.status = st;

        router.get(route('rbac.break-glass.index'), queryParams, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }

    function handleSearchSubmit(e: FormEvent) {
        e.preventDefault();
        executeFilter();
    }

    function handleReset() {
        setSearch('');
        setStatus('all');
        router.get(
            route('rbac.break-glass.index'),
            {},
            {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            },
        );
    }

    return (
        <TableToolbar
            title={t('breakGlass.filters.title')}
            description={t('breakGlass.filters.description')}
            icon={ShieldAlert}
            current={current}
            total={total}
            actions={actions}
        >
            <form
                onSubmit={handleSearchSubmit}
                className="flex w-full flex-wrap items-center gap-2 sm:w-auto"
            >
                <div className="relative min-w-48 flex-1 sm:w-64 sm:flex-none">
                    <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder={t('breakGlass.filters.searchPlaceholder')}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-8 bg-background pl-8 text-xs"
                    />
                </div>
                <Button
                    type="submit"
                    size="sm"
                    variant="secondary"
                    className="h-8 text-xs"
                >
                    {t('breakGlass.filters.searchButton')}
                </Button>
                <FilterPopover
                    activeCount={activeFilterCount}
                    onReset={handleReset}
                >
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="status-filter">
                                {t('breakGlass.filters.statusLabel')}
                            </Label>
                            <Select
                                value={status}
                                onValueChange={(val) => {
                                    setStatus(val);
                                    executeFilter({ status: val });
                                }}
                            >
                                <SelectTrigger
                                    id="status-filter"
                                    className="bg-background text-xs"
                                >
                                    <SelectValue
                                        placeholder={t(
                                            'breakGlass.filters.statusPlaceholder',
                                        )}
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        {t('breakGlass.filters.allStatuses')}
                                    </SelectItem>
                                    <SelectItem value="active">
                                        {t('breakGlass.filters.statusActive')}
                                    </SelectItem>
                                    <SelectItem value="pending_review">
                                        {t('breakGlass.filters.statusPending')}
                                    </SelectItem>
                                    <SelectItem value="reviewed">
                                        {t('breakGlass.filters.statusReviewed')}
                                    </SelectItem>
                                    <SelectItem value="revoked">
                                        {t('breakGlass.filters.statusRevoked')}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </FilterPopover>
            </form>
        </TableToolbar>
    );
}
