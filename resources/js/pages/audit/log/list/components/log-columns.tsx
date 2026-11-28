import type { TFunction } from 'i18next';
import { Eye, MoreHorizontal } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { formatDateTime } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { ActivityLog } from '../../../types/audit';

type ColumnOptions = {
    onViewDetail: (log: ActivityLog) => void;
    t: TFunction<'audit'>;
};

export function getLogColumns({
    onViewDetail,
    t,
}: ColumnOptions): DataTableColumn<ActivityLog>[] {
    return [
        {
            key: 'time',
            header: t('logs.columns.time'),
            className: 'w-40',
            render: (log) => (
                <div className="space-y-0.5">
                    <div className="font-mono text-xs text-foreground">
                        {formatDateTime(log.created_at)}
                    </div>
                    {log.log_name && (
                        <Badge variant="outline" className="text-[10px]">
                            {log.log_name}
                        </Badge>
                    )}
                </div>
            ),
        },
        {
            key: 'causer',
            header: t('logs.columns.causer'),
            className: 'w-48',
            render: (log) => (
                <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-foreground">
                        {log.causer?.name ?? t('logs.columns.systemCauser')}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                        {log.causer?.email ?? t('logs.columns.automaticEmail')}
                    </div>
                </div>
            ),
        },
        {
            key: 'description',
            header: t('logs.columns.description'),
            render: (log) => (
                <div className="text-xs font-medium text-foreground">
                    {log.description}
                </div>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 text-right',
            render: (log) => (
                <div className="flex justify-end">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                size="sm"
                                variant="ghost"
                                className="size-8 p-0"
                            >
                                <MoreHorizontal className="size-4" />
                                <span className="sr-only">
                                    {t('logs.columns.openActions')}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-36">
                            <DropdownMenuItem onClick={() => onViewDetail(log)}>
                                <Eye className="mr-2 size-3.5" />
                                {t('logs.columns.viewDetail')}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ];
}
