import { CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/shared/ui/badge';

export type PrescriptionStatusValue =
    | 'draft'
    | 'submitted'
    | 'verified'
    | 'dispensed'
    | 'cancelled';

export function PrescriptionStatusBadge({
    status,
}: {
    status: PrescriptionStatusValue;
}) {
    const { t } = useTranslation('common');

    switch (status) {
        case 'submitted':
            return (
                <Badge variant="secondary" className="text-xs">
                    <Clock className="mr-1 size-3" />
                    {t('prescriptionStatus.submitted')}
                </Badge>
            );
        case 'verified':
            return (
                <Badge variant="default" className="text-xs">
                    <ShieldCheck className="mr-1 size-3" />
                    {t('prescriptionStatus.verified')}
                </Badge>
            );
        case 'dispensed':
            return (
                <Badge variant="outline" className="border-border text-xs">
                    <CheckCircle2 className="mr-1 size-3" />
                    {t('prescriptionStatus.dispensed')}
                </Badge>
            );
        case 'cancelled':
            return (
                <Badge
                    variant="outline"
                    className="border-destructive text-xs text-destructive"
                >
                    {t('prescriptionStatus.cancelled')}
                </Badge>
            );
        default:
            return <Badge variant="outline">{status}</Badge>;
    }
}
