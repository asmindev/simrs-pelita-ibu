import {
    Activity,
    CheckCircle2,
    Clock,
    Microscope,
    Radiation,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/shared/ui/badge';

import type {
    DiagnosticOrderStatus,
    DiagnosticOrderType,
} from '../../types/diagnostics';

export function DiagnosticTypeBadge({ type }: { type: DiagnosticOrderType }) {
    const { t } = useTranslation('diagnostics');

    switch (type) {
        case 'laboratory':
            return (
                <Badge variant="outline" className="text-xs">
                    <Microscope className="mr-1 size-3 text-primary" />
                    {t('types.laboratory')}
                </Badge>
            );
        case 'radiology':
            return (
                <Badge variant="secondary" className="text-xs">
                    <Radiation className="mr-1 size-3" />
                    {t('types.radiology')}
                </Badge>
            );
    }
}

export function DiagnosticStatusBadge({
    status,
}: {
    status: DiagnosticOrderStatus;
}) {
    const { t } = useTranslation('diagnostics');

    switch (status) {
        case 'ordered':
            return (
                <Badge variant="secondary" className="text-xs">
                    <Clock className="mr-1 size-3 text-muted-foreground" />
                    {t('statuses.ordered')}
                </Badge>
            );
        case 'in_progress':
            return (
                <Badge
                    variant="outline"
                    className="border-primary/50 text-xs text-primary"
                >
                    <Activity className="mr-1 size-3" />
                    {t('statuses.in_progress')}
                </Badge>
            );
        case 'completed':
            return (
                <Badge variant="default" className="text-xs">
                    <CheckCircle2 className="mr-1 size-3" />
                    {t('statuses.completed')}
                </Badge>
            );
        case 'cancelled':
            return (
                <Badge variant="destructive" className="text-xs">
                    {t('statuses.cancelled')}
                </Badge>
            );
    }
}
