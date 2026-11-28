import { AlertTriangle, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Badge } from '@/shared/ui/badge';

import type { BreakGlassGrant } from '../../../types/rbac';

export function BreakGlassStatusBadge({ grant }: { grant: BreakGlassGrant }) {
    const { t } = useTranslation('rbac');
    const isRevoked = Boolean(grant.revoked_at);
    const isReviewed = Boolean(grant.reviewed_at);
    const isExpired = new Date(grant.expires_at) < new Date();

    if (isRevoked) {
        return (
            <Badge variant="destructive" className="text-[11px]">
                <XCircle className="mr-1 size-3" />
                {t('breakGlass.status.revoked')}
            </Badge>
        );
    }

    if (!isExpired) {
        return (
            <Badge
                variant="outline"
                className="border-primary/50 text-[11px] text-primary"
            >
                <Clock className="mr-1 size-3" />
                {t('breakGlass.status.active')}
            </Badge>
        );
    }

    if (isReviewed) {
        return (
            <Badge variant="default" className="text-[11px]">
                <CheckCircle2 className="mr-1 size-3" />
                {t('breakGlass.status.reviewed')}
            </Badge>
        );
    }

    return (
        <Badge variant="secondary" className="text-[11px]">
            <AlertTriangle className="mr-1 size-3 text-muted-foreground" />
            {t('breakGlass.status.pending')}
        </Badge>
    );
}
