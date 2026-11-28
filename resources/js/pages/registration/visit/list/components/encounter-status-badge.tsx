import { useTranslation } from 'react-i18next';

import { Badge } from '@/shared/ui/badge';

import type { EncounterStatus } from '../../../types/registration';

export function EncounterStatusBadge({ status }: { status: EncounterStatus }) {
    const { t } = useTranslation('common');

    switch (status) {
        case 'arrived':
            return (
                <Badge variant="secondary" className="text-xs">
                    {t('enums.encounterStatus.arrived')}
                </Badge>
            );
        case 'in_consultation':
            return (
                <Badge variant="default" className="text-xs">
                    {t('enums.encounterStatus.in_consultation')}
                </Badge>
            );
        case 'finished':
            return (
                <Badge variant="outline" className="text-xs">
                    {t('enums.encounterStatus.finished')}
                </Badge>
            );
        case 'cancelled':
            return (
                <Badge
                    variant="outline"
                    className="border-destructive text-xs text-destructive"
                >
                    {t('enums.encounterStatus.cancelled')}
                </Badge>
            );
    }
}
