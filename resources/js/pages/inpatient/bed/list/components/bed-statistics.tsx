import { BedDouble, CheckCircle2, Users, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

type Props = {
    statistics: {
        total_beds: number;
        available_beds: number;
        occupied_beds: number;
        maintenance_beds: number;
    };
};

export function BedStatistics({ statistics }: Props) {
    const { t } = useTranslation('inpatient');

    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('beds.statistics.totalLabel')}
                    </CardTitle>
                    <BedDouble className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.total_beds}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('beds.statistics.totalDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('beds.statistics.availableLabel')}
                    </CardTitle>
                    <CheckCircle2 className="size-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.available_beds}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('beds.statistics.availableDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('beds.statistics.occupiedLabel')}
                    </CardTitle>
                    <Users className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.occupied_beds}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('beds.statistics.occupiedDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('beds.statistics.maintenanceLabel')}
                    </CardTitle>
                    <Wrench className="size-4 text-destructive" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.maintenance_beds}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('beds.statistics.maintenanceDesc')}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
