import { CheckCircle2, Clock, DollarSign, Receipt } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { formatCurrency } from '@/shared/lib/format';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

type Props = {
    statistics: {
        total_today: number;
        draft: number;
        paid: number;
        revenue_today: number;
    };
};

export function InvoiceStatistics({ statistics }: Props) {
    const { t } = useTranslation('cashier');

    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('invoices.statistics.totalToday')}
                    </CardTitle>
                    <Receipt className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.total_today}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('invoices.statistics.totalTodayDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('invoices.statistics.draft')}
                    </CardTitle>
                    <Clock className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{statistics.draft}</div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('invoices.statistics.draftDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('invoices.statistics.paidToday')}
                    </CardTitle>
                    <CheckCircle2 className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{statistics.paid}</div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('invoices.statistics.paidTodayDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('invoices.statistics.revenueToday')}
                    </CardTitle>
                    <DollarSign className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="font-mono text-xl font-bold">
                        {formatCurrency(statistics.revenue_today)}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('invoices.statistics.revenueTodayDesc')}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
