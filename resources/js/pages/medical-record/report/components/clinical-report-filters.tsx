import { router } from '@inertiajs/react';
import { FileText, Search } from 'lucide-react';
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

type Props = {
    filters: {
        report_type: string;
        search: string;
    };
    current: number;
    total: number;
    actions?: ReactNode;
};

export function ClinicalReportFilters({
    filters,
    current,
    total,
    actions,
}: Props) {
    const { t } = useTranslation(['medicalRecord', 'common']);
    const [search, setSearch] = useState(filters.search || '');
    const [reportType, setReportType] = useState(filters.report_type || 'all');

    function submit(event: FormEvent) {
        event.preventDefault();

        router.get(
            route('medical-record.reports.index'),
            {
                search: search || undefined,
                report_type: reportType === 'all' ? undefined : reportType,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function reset() {
        setSearch('');
        setReportType('all');

        router.get(
            route('medical-record.reports.index'),
            {},
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    return (
        <TableToolbar
            title={t('reports.list.toolbarTitle')}
            description={t('reports.list.toolbarDescription')}
            icon={FileText}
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
                        id="report-search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={t('reports.list.searchPlaceholder')}
                        className="h-8 bg-background pl-8 text-xs"
                        aria-label={t('reports.list.searchAria')}
                    />
                </div>

                <Select value={reportType} onValueChange={setReportType}>
                    <SelectTrigger
                        id="report-type"
                        className="h-8 w-44 bg-background text-xs"
                        aria-label={t('reports.list.categoryAria')}
                    >
                        <SelectValue
                            placeholder={t('reports.list.allCategories')}
                        />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">
                            {t('reports.list.allCategories')}
                        </SelectItem>
                        <SelectItem value="surgery">
                            {t('reports.types.surgery')}
                        </SelectItem>
                        <SelectItem value="birth">
                            {t('reports.types.birth')}
                        </SelectItem>
                        <SelectItem value="death">
                            {t('reports.types.death')}
                        </SelectItem>
                    </SelectContent>
                </Select>

                <Button
                    type="submit"
                    size="sm"
                    className="h-8 shrink-0 text-xs"
                >
                    {t('common:actions.search')}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="h-8 shrink-0 text-xs"
                    onClick={reset}
                >
                    {t('common:actions.reset')}
                </Button>
            </form>
        </TableToolbar>
    );
}
