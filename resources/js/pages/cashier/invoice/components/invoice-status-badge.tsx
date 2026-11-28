import { CheckCircle2, Clock, CreditCard, XCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/shared/ui/badge';

import type { InvoiceStatus } from '../../types/cashier';

type Props = {
    status: InvoiceStatus;
};

export function InvoiceStatusBadge({ status }: Props) {
    const { t } = useTranslation('cashier');

    switch (status) {
        case 'draft':
        case 'finalized':
            return (
                <Badge variant="secondary" className="text-xs">
                    <Clock className="mr-1 size-3 text-muted-foreground" />
                    {t('status.draft')}
                </Badge>
            );
        case 'partially_paid':
            return (
                <Badge
                    variant="outline"
                    className="border-primary/50 text-xs text-primary"
                >
                    <CreditCard className="mr-1 size-3" />
                    {t('status.partially_paid')}
                </Badge>
            );
        case 'paid':
            return (
                <Badge variant="default" className="text-xs">
                    <CheckCircle2 className="mr-1 size-3" />
                    {t('status.paid')}
                </Badge>
            );
        case 'voided':
            return (
                <Badge variant="destructive" className="text-xs">
                    <XCircle className="mr-1 size-3" />
                    {t('status.voided')}
                </Badge>
            );
    }
}
