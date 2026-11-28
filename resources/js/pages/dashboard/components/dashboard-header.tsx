import {
    CalendarDays,
    LayoutDashboard,
    ShieldCheck,
    Wallet,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { formatCurrency, formatDate } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';

const KNOWN_ROLES = new Set([
    'super-admin',
    'admin',
    'registration',
    'doctor',
    'nurse',
    'pharmacist',
    'cashier',
    'lab-analyst',
    'radiographer',
    'management',
    'auditor',
]);

interface Props {
    assignedRoles: string[];
    isSuperAdmin: boolean;
    todayRevenue: number;
}

export function DashboardHeader({
    assignedRoles,
    isSuperAdmin,
    todayRevenue,
}: Props) {
    const { t } = useTranslation('dashboard');

    const roleLabels = assignedRoles.map((role) =>
        KNOWN_ROLES.has(role)
            ? t(
                  `roles.${role}` as `roles.${
                      | 'super-admin'
                      | 'admin'
                      | 'registration'
                      | 'doctor'
                      | 'nurse'
                      | 'pharmacist'
                      | 'cashier'
                      | 'lab-analyst'
                      | 'radiographer'
                      | 'management'
                      | 'auditor'}`,
              )
            : role,
    );

    return (
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
                <div className="hidden size-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs sm:flex">
                    <LayoutDashboard className="size-4" />
                </div>
                <div className="min-w-0">
                    <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                        {t('header.title')}
                    </h1>
                    <p className="text-xs text-muted-foreground">
                        {t('header.subtitle')}
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
                <Badge
                    variant="outline"
                    className="gap-1.5 bg-card font-medium text-muted-foreground"
                >
                    <CalendarDays className="size-3.5" />
                    {formatDate(new Date())}
                </Badge>

                <div className="flex h-5 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-xs font-medium">
                    <Wallet className="size-3.5 text-muted-foreground" />
                    <span className="text-muted-foreground">
                        {t('header.revenue')}
                    </span>
                    <span className="font-mono font-semibold text-foreground tabular-nums">
                        {formatCurrency(todayRevenue)}
                    </span>
                </div>

                {isSuperAdmin ? (
                    <Badge variant="default" className="gap-1.5">
                        <ShieldCheck className="size-3.5" />
                        {t('header.fullAccess')}
                    </Badge>
                ) : (
                    roleLabels.map((label) => (
                        <Badge key={label} variant="secondary">
                            {label}
                        </Badge>
                    ))
                )}
            </div>
        </div>
    );
}
