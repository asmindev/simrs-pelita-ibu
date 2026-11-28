import { LogOut, UserCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/shared/ui/badge';

import type { AdmissionStatus } from '../../../types/inpatient';

export function AdmissionStatusBadge({ status }: { status: AdmissionStatus }) {
    const { t } = useTranslation('inpatient');

    switch (status) {
        case 'active':
            return (
                <Badge variant="outline" className="text-xs">
                    <UserCheck className="mr-1 size-3 text-primary" />
                    {t('admissions.list.statusBadge.active')}
                </Badge>
            );
        case 'discharged':
            return (
                <Badge variant="secondary" className="text-xs">
                    <LogOut className="mr-1 size-3 text-muted-foreground" />
                    {t('admissions.list.statusBadge.discharged')}
                </Badge>
            );
        default:
            return (
                <Badge variant="outline" className="text-xs">
                    {status}
                </Badge>
            );
    }
}
