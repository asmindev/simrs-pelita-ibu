import type { TFunction } from 'i18next';
import { Receipt, Search } from 'lucide-react';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import {
    DataTable,
    type DataTableColumn,
} from '@/shared/components/data-table';
import { TableToolbar } from '@/shared/components/table-toolbar';
import { formatCurrency, formatDateTime } from '@/shared/lib/format';
import { Input } from '@/shared/ui/input';

import type { Payment } from '../../../types/cashier';

interface PaymentTableProps {
    payments?: Payment[];
}

function getPaymentMethodLabel(method: string, t: TFunction<'cashier'>) {
    switch (method) {
        case 'cash':
            return t('methods.cash');
        case 'qris':
            return t('methods.qris');
        case 'bank_transfer':
            return t('methods.bank_transfer');
        case 'debit_card':
            return t('methods.debit_card');
        case 'credit_card':
            return t('methods.credit_card');
        default:
            return method;
    }
}

export function PaymentTable({ payments = [] }: PaymentTableProps) {
    const { t } = useTranslation('cashier');
    const [search, setSearch] = useState('');

    const resolveMethodLabel = useCallback(
        (method: string) => getPaymentMethodLabel(method, t),
        [t],
    );

    const filteredPayments = useMemo(() => {
        if (!search.trim()) return payments;
        const q = search.toLowerCase();
        return payments.filter(
            (p) =>
                p.payment_number.toLowerCase().includes(q) ||
                (p.reference_number &&
                    p.reference_number.toLowerCase().includes(q)) ||
                (p.notes && p.notes.toLowerCase().includes(q)) ||
                (p.received_by?.name &&
                    p.received_by.name.toLowerCase().includes(q)) ||
                resolveMethodLabel(p.method).toLowerCase().includes(q),
        );
    }, [payments, search, resolveMethodLabel]);

    const columns = useMemo<DataTableColumn<Payment>[]>(
        () => [
            {
                key: 'index',
                header: t('payments.table.columns.no'),
                className: 'w-12 text-center',
                render: (_, index) => (
                    <span className="font-mono text-xs text-muted-foreground">
                        {(index ?? 0) + 1}
                    </span>
                ),
            },
            {
                key: 'payment_number',
                header: t('payments.table.columns.paymentNumber'),
                render: (pay) => (
                    <span className="font-mono text-xs font-semibold text-foreground">
                        {pay.payment_number}
                    </span>
                ),
            },
            {
                key: 'paid_at',
                header: t('payments.table.columns.paidAt'),
                render: (pay) => (
                    <span className="text-xs text-muted-foreground">
                        {formatDateTime(pay.paid_at)}
                    </span>
                ),
            },
            {
                key: 'method',
                header: t('payments.table.columns.method'),
                render: (pay) => (
                    <span className="text-xs font-medium">
                        {resolveMethodLabel(pay.method)}
                    </span>
                ),
            },
            {
                key: 'reference_number',
                header: t('payments.table.columns.reference'),
                render: (pay) => (
                    <span className="font-mono text-xs text-muted-foreground">
                        {pay.reference_number || '-'}
                    </span>
                ),
            },
            {
                key: 'amount',
                header: t('payments.table.columns.amount'),
                className: 'text-right',
                render: (pay) => (
                    <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                        {formatCurrency(pay.amount)}
                    </span>
                ),
            },
            {
                key: 'change_amount',
                header: t('payments.table.columns.changeAmount'),
                className: 'text-right',
                render: (pay) => (
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {formatCurrency(pay.change_amount)}
                    </span>
                ),
            },
            {
                key: 'received_by',
                header: t('payments.table.columns.cashier'),
                render: (pay) => (
                    <span className="text-xs text-foreground">
                        {pay.received_by?.name ?? '-'}
                    </span>
                ),
            },
            {
                key: 'notes',
                header: t('payments.table.columns.notes'),
                render: (pay) => (
                    <span className="max-w-[180px] truncate text-xs text-muted-foreground">
                        {pay.notes || '-'}
                    </span>
                ),
            },
        ],
        [t, resolveMethodLabel],
    );

    return (
        <DataTable<Payment>
            columns={columns}
            rows={filteredPayments}
            rowKey={(pay) => pay.id}
            empty={t('payments.table.empty')}
            toolbar={
                <TableToolbar
                    title={t('payments.table.title')}
                    description={t('payments.table.description')}
                    icon={Receipt}
                    current={filteredPayments.length}
                    total={payments.length}
                >
                    <div className="relative min-w-48 sm:w-64">
                        <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            placeholder={t('payments.table.searchPlaceholder')}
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
