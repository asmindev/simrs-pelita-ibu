import {
    AlertTriangle,
    ArrowLeftRight,
    Boxes,
    Clock,
    Layers,
    PackageCheck,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { formatCurrency } from '@/shared/lib/format';
import { Card, CardContent } from '@/shared/ui/card';

type Props = {
    statistics: {
        total_items: number;
        active_stock: number;
        expiring_soon: number;
        expired: number;
        total_valuation: number;
        today_moves: number;
    };
};

export function StockStatistics({ statistics }: Props) {
    const { t } = useTranslation('inventory');

    return (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-6">
            <Card size="sm" className="[--card-spacing:--spacing(2.5)]">
                <CardContent className="space-y-1 px-3">
                    <div className="flex items-center justify-between gap-1.5">
                        <p className="truncate text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                            {t('stock.statistics.totalItems')}
                        </p>
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <Boxes className="size-3.5" />
                        </div>
                    </div>
                    <p className="text-xl leading-tight font-semibold text-foreground tabular-nums">
                        {statistics.total_items.toLocaleString('id-ID')}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                        {t('stock.statistics.totalItemsDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card size="sm" className="[--card-spacing:--spacing(2.5)]">
                <CardContent className="space-y-1 px-3">
                    <div className="flex items-center justify-between gap-1.5">
                        <p className="truncate text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                            {t('stock.statistics.activeStock')}
                        </p>
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <PackageCheck className="size-3.5" />
                        </div>
                    </div>
                    <p className="text-xl leading-tight font-semibold text-primary tabular-nums">
                        {statistics.active_stock.toLocaleString('id-ID')}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                        {t('stock.statistics.activeStockDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card size="sm" className="[--card-spacing:--spacing(2.5)]">
                <CardContent className="space-y-1 px-3">
                    <div className="flex items-center justify-between gap-1.5">
                        <p className="truncate text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                            {t('stock.statistics.totalValuation')}
                        </p>
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                            <Layers className="size-3.5" />
                        </div>
                    </div>
                    <p
                        className="truncate text-lg leading-tight font-semibold text-foreground tabular-nums"
                        title={formatCurrency(statistics.total_valuation)}
                    >
                        {formatCurrency(statistics.total_valuation)}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                        {t('stock.statistics.totalValuationDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card size="sm" className="[--card-spacing:--spacing(2.5)]">
                <CardContent className="space-y-1 px-3">
                    <div className="flex items-center justify-between gap-1.5">
                        <p className="truncate text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                            {t('stock.statistics.todayMoves')}
                        </p>
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                            <ArrowLeftRight className="size-3.5" />
                        </div>
                    </div>
                    <p className="text-xl leading-tight font-semibold text-foreground tabular-nums">
                        {statistics.today_moves.toLocaleString('id-ID')}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                        {t('stock.statistics.todayMovesDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card size="sm" className="[--card-spacing:--spacing(2.5)]">
                <CardContent className="space-y-1 px-3">
                    <div className="flex items-center justify-between gap-1.5">
                        <p className="truncate text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                            {t('stock.statistics.expiringSoon')}
                        </p>
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                            <Clock className="size-3.5" />
                        </div>
                    </div>
                    <p className="text-xl leading-tight font-semibold text-foreground tabular-nums">
                        {statistics.expiring_soon.toLocaleString('id-ID')}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                        {t('stock.statistics.expiringSoonDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card size="sm" className="[--card-spacing:--spacing(2.5)]">
                <CardContent className="space-y-1 px-3">
                    <div className="flex items-center justify-between gap-1.5">
                        <p className="truncate text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                            {t('stock.statistics.expired')}
                        </p>
                        <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-destructive/10 text-destructive">
                            <AlertTriangle className="size-3.5" />
                        </div>
                    </div>
                    <p className="text-xl leading-tight font-semibold text-destructive tabular-nums">
                        {statistics.expired.toLocaleString('id-ID')}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                        {t('stock.statistics.expiredDesc')}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
