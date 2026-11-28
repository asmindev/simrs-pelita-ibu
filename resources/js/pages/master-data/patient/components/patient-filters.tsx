import { router } from '@inertiajs/react';
import { Search, Users } from 'lucide-react';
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

import type { PatientFilters as Filters } from '../types/patient';

type Props = {
    filters: Filters;
    current: number;
    total: number;
    actions?: ReactNode;
};

export function PatientFilters({ filters, current, total, actions }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const [search, setSearch] = useState(filters.search);
    const [status, setStatus] = useState(filters.status || 'all');

    function submit(event: FormEvent) {
        event.preventDefault();

        router.get(
            route('master-data.patients.index'),
            {
                search: search || undefined,
                status: status === 'all' ? undefined : status,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function reset() {
        setSearch('');
        setStatus('all');

        router.get(
            route('master-data.patients.index'),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <TableToolbar
            title={t('patients.title')}
            description={t('patients.description')}
            icon={Users}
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
                        id="patient-search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder={t('patients.searchPlaceholder')}
                        className="h-8 bg-background pl-8 text-xs"
                        aria-label={t('patients.searchAria')}
                    />
                </div>

                <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger
                        id="patient-status"
                        className="h-8 w-36 bg-background text-xs"
                        aria-label={t('patients.statusAria')}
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
