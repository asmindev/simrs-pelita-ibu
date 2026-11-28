import { CheckCircle2, Clock, Pill, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';

type Props = {
    statistics: {
        total_today: number;
        submitted: number;
        verified: number;
        dispensed: number;
    };
};

export function PrescriptionStatistics({ statistics }: Props) {
    const { t } = useTranslation('pharmacy');

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="border-border bg-card">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        {t('prescriptions.statistics.today')}
                    </CardTitle>
                    <Pill className="size-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                        {statistics.total_today}
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {t('prescriptions.statistics.todayDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card className="border-border bg-card">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        {t('prescriptions.statistics.submitted')}
                    </CardTitle>
                    <Clock className="size-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                        {statistics.submitted}
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {t('prescriptions.statistics.submittedDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card className="border-border bg-card">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        {t('prescriptions.statistics.verified')}
                    </CardTitle>
                    <ShieldCheck className="size-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                        {statistics.verified}
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {t('prescriptions.statistics.verifiedDesc')}
                    </p>
                </CardContent>
            </Card>

            <Card className="border-border bg-card">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                        {t('prescriptions.statistics.dispensed')}
                    </CardTitle>
                    <CheckCircle2 className="size-4 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold text-foreground">
                        {statistics.dispensed}
                    </div>
                    <p className="text-xs text-muted-foreground">
                        {t('prescriptions.statistics.dispensedDesc')}
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
