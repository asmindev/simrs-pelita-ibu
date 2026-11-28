import { Building2, Key, ShieldAlert, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

type Props = {
    statistics: {
        total_users: number;
        total_roles: number;
        total_units: number;
        total_super_admins: number;
    };
};

export function UserStatistics({ statistics }: Props) {
    const { t } = useTranslation('rbac');

    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('users.statistics.totalUsers')}
                    </CardTitle>
                    <Users className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.total_users}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('users.statistics.totalUsersDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('users.statistics.totalRoles')}
                    </CardTitle>
                    <Key className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.total_roles}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('users.statistics.totalRolesDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('users.statistics.totalUnits')}
                    </CardTitle>
                    <Building2 className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.total_units}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('users.statistics.totalUnitsDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('users.statistics.superAdmins')}
                    </CardTitle>
                    <ShieldAlert className="size-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.total_super_admins}
                    </div>
                    <p className="text-[11px] text-muted-foreground">
                        {t('users.statistics.superAdminsDesc')}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
