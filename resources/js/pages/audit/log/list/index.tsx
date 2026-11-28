import { Head, Link } from '@inertiajs/react';
import { UserCheck } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { DataTable } from '@/shared/components/data-table';
import { Pagination } from '@/shared/components/pagination';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';

import type { ActivityLog, PaginatedData } from '../../types/audit';
import { getLogColumns } from './components/log-columns';
import { LogDetailDialog } from './components/log-detail-dialog';
import { LogFilters } from './components/log-filters';

type Props = {
    logs: PaginatedData<ActivityLog>;
    filters: {
        search: string;
        log_name: string;
        date: string;
    };
    statistics: {
        total_logs: number;
        total_today: number;
    };
    availableLogNames: string[];
};

export default function ActivityLogListIndex({
    logs,
    filters,
    statistics: _statistics,
    availableLogNames,
}: Props) {
    const { t } = useTranslation('audit');
    const [detailOpen, setDetailOpen] = useState(false);
    const [selectedLog, setSelectedLog] = useState<ActivityLog | null>(null);

    function handleViewDetail(log: ActivityLog) {
        setSelectedLog(log);
        setDetailOpen(true);
    }

    const columns = useMemo(
        () => getLogColumns({ onViewDetail: handleViewDetail, t }),
        [t],
    );

    return (
        <div className="space-y-4">
            <Head title={t('logs.pageTitle')} />

            <DataTable<ActivityLog>
                columns={columns}
                rows={logs.data}
                rowKey={(l) => l.id}
                empty={t('logs.empty')}
                toolbar={
                    <LogFilters
                        filters={filters}
                        availableLogNames={availableLogNames}
                        current={logs.data.length}
                        total={logs.total}
                        actions={
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 gap-1.5 text-xs font-medium"
                                asChild
                            >
                                <Link
                                    href={route('audit.patient-access.index')}
                                >
                                    <UserCheck className="size-3.5" />
                                    {t('logs.patientAccessLink')}
                                </Link>
                            </Button>
                        }
                    />
                }
                footer={
                    <Pagination
                        links={logs.links}
                        from={logs.from}
                        to={logs.to}
                        total={logs.total}
                    />
                }
            />

            <LogDetailDialog
                log={selectedLog}
                open={detailOpen}
                onOpenChange={setDetailOpen}
            />
        </div>
    );
}
