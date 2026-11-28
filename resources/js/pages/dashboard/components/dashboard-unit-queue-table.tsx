import { Building2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
    DataTable,
    type DataTableColumn,
} from '@/shared/components/data-table';
import { TableToolbar } from '@/shared/components/table-toolbar';
import { Badge } from '@/shared/ui/badge';
import { Input } from '@/shared/ui/input';

import type { UnitQueueSummary } from '../types/dashboard';

interface Props {
    items: UnitQueueSummary[];
}

export function DashboardUnitQueueTable({ items }: Props) {
    const { t } = useTranslation('dashboard');
    const [search, setSearch] = useState('');

    const filteredItems = useMemo(() => {
        if (!search.trim()) return items;
        const q = search.toLowerCase();
        return items.filter(
            (item) =>
                item.unit_name.toLowerCase().includes(q) ||
                item.unit_code.toLowerCase().includes(q) ||
                item.doctor_name.toLowerCase().includes(q),
        );
    }, [items, search]);

    const columns: DataTableColumn<UnitQueueSummary>[] = useMemo(
        () => [
            {
                key: 'unit',
                header: t('unitQueue.columns.unit'),
                className: 'font-medium',
                render: (item) => (
                    <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-foreground">
                            {item.unit_name}
                        </span>
                        <Badge variant="outline" className="text-[10px]">
                            {item.unit_code}
                        </Badge>
                    </div>
                ),
            },
            {
                key: 'doctor',
                header: t('unitQueue.columns.doctor'),
                className: 'text-muted-foreground',
                render: (item) => item.doctor_name,
            },
            {
                key: 'waiting',
                header: t('unitQueue.columns.waiting'),
                className: 'text-center',
                render: (item) =>
                    item.waiting > 0 ? (
                        <Badge
                            variant="secondary"
                            className="font-mono text-xs font-semibold"
                        >
                            {item.waiting}
                        </Badge>
                    ) : (
                        <span className="text-muted-foreground">-</span>
                    ),
            },
            {
                key: 'serving',
                header: t('unitQueue.columns.serving'),
                className: 'text-center',
                render: (item) =>
                    item.serving > 0 ? (
                        <Badge variant="default" className="font-mono text-xs">
                            {item.serving}
                        </Badge>
                    ) : (
                        <span className="text-muted-foreground">-</span>
                    ),
            },
            {
                key: 'completed',
                header: t('unitQueue.columns.completed'),
                className: 'text-center font-mono text-muted-foreground',
                render: (item) => item.completed,
            },
            {
                key: 'total',
                header: t('unitQueue.columns.total'),
                className: 'text-right font-mono font-semibold text-foreground',
                render: (item) => item.total,
            },
        ],
        [t],
    );

    return (
        <DataTable<UnitQueueSummary>
            columns={columns}
            rows={filteredItems}
            rowKey={(item) => item.id}
            empty={t('unitQueue.empty')}
            toolbar={
                <TableToolbar
                    title={t('unitQueue.title')}
                    description={t('unitQueue.description')}
                    icon={Building2}
                    current={filteredItems.length}
                    total={items.length}
                >
                    <div className="relative min-w-44 sm:w-60">
                        <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder={t('unitQueue.searchPlaceholder')}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="h-8 bg-background pl-8 text-xs"
                        />
                    </div>
                </TableToolbar>
            }
        />
    );
}
