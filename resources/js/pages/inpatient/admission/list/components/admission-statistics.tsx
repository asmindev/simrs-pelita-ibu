import { BedDouble, LogOut, Percent, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

type Props = {
    statistics: {
        active_patients: number;
        discharged_today: number;
        available_beds: number;
        bed_occupancy_rate: number;
    };
};

export function AdmissionStatistics({ statistics }: Props) {
    const { t } = useTranslation('inpatient');

    return (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('admissions.list.statistics.activeLabel')}
                    </CardTitle>
                    <Users className="size-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.active_patients}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('admissions.list.statistics.activeDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('admissions.list.statistics.availableBedsLabel')}
                    </CardTitle>
                    <BedDouble className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.available_beds}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('admissions.list.statistics.availableBedsDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('admissions.list.statistics.borLabel')}
                    </CardTitle>
                    <Percent className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.bed_occupancy_rate}%
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('admissions.list.statistics.borDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-xs font-medium text-muted-foreground">
                        {t('admissions.list.statistics.dischargedTodayLabel')}
                    </CardTitle>
                    <LogOut className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">
                        {statistics.discharged_today}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                        {t('admissions.list.statistics.dischargedTodayDesc')}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
