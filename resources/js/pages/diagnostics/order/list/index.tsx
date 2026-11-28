import { Head } from '@inertiajs/react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { DataTable } from '@/shared/components/data-table';
import { Pagination } from '@/shared/components/pagination';

import { getDiagnosticOrderColumns } from './components/order-columns';
import { OrderFilters } from './components/order-filters';
import { DiagnosticOrderStatistics } from './components/order-statistics';
import type { DiagnosticOrder, PaginatedData } from '../../types/diagnostics';

type Props = {
    orders: PaginatedData<DiagnosticOrder>;
    filters: {
        search: string;
        type: string;
        status: string;
        date: string;
    };
    statistics: {
        total_today: number;
        lab_orders: number;
        radiology_orders: number;
        completed_today: number;
    };
};

export default function DiagnosticOrderListIndex({
    orders,
    filters,
    statistics,
}: Props) {
    const { t } = useTranslation('diagnostics');
    const columns = useMemo(() => getDiagnosticOrderColumns(t), [t]);

    return (
        <div className="space-y-4">
            <Head title={t('head.listTitle')} />

            <DiagnosticOrderStatistics statistics={statistics} />

            <DataTable<DiagnosticOrder>
                columns={columns}
                rows={orders.data}
                rowKey={(o) => o.id}
                empty={t('list.empty')}
                toolbar={
                    <OrderFilters
                        filters={filters}
                        current={orders.data.length}
                        total={orders.total}
                    />
                }
                footer={
                    <Pagination
                        links={orders.links}
                        from={orders.from}
                        to={orders.to}
                        total={orders.total}
                    />
                }
            />
        </div>
    );
}
