import { CheckCircle2, Users, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/shared/ui/badge';

import type { BedClass, BedStatus } from '../../../types/inpatient';

export function BedClassBadge({ bedClass }: { bedClass: BedClass }) {
    const { t } = useTranslation('inpatient');

    switch (bedClass) {
        case 'vip':
            return (
                <Badge variant="default" className="text-xs">
                    {t('bedClasses.vip')}
                </Badge>
            );
        case 'icu':
            return (
                <Badge variant="destructive" className="text-xs">
                    {t('bedClasses.icu')}
                </Badge>
            );
        case 'class_1':
            return (
                <Badge variant="secondary" className="text-xs">
                    {t('bedClasses.class_1')}
                </Badge>
            );
        case 'class_2':
            return (
                <Badge variant="outline" className="text-xs">
                    {t('bedClasses.class_2')}
                </Badge>
            );
        case 'class_3':
            return (
                <Badge
                    variant="outline"
                    className="text-xs text-muted-foreground"
                >
                    {t('bedClasses.class_3')}
                </Badge>
            );
        default:
            return (
                <Badge variant="outline" className="text-xs">
                    {bedClass}
                </Badge>
            );
    }
}

export function BedStatusBadge({ status }: { status: BedStatus }) {
    const { t } = useTranslation('inpatient');

    switch (status) {
        case 'available':
            return (
                <Badge variant="outline" className="text-xs">
                    <CheckCircle2 className="mr-1 size-3 text-primary" />
                    {t('beds.statusBadge.available')}
                </Badge>
            );
        case 'occupied':
            return (
                <Badge variant="secondary" className="text-xs">
                    <Users className="mr-1 size-3 text-foreground" />
                    {t('beds.statusBadge.occupied')}
                </Badge>
            );
        case 'maintenance':
            return (
                <Badge variant="destructive" className="text-xs">
                    <Wrench className="mr-1 size-3" />
                    {t('beds.statusBadge.maintenance')}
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
