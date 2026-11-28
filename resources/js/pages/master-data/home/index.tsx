import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { Can } from '@/shared/components/can';
import { route } from '@/shared/lib/route';

export default function MasterDataIndex() {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head title={t('home.headTitle')} />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <Can permission="master-data.unit.view">
                    <Link
                        href={route('master-data.units.index')}
                        className="rounded-lg border p-4 hover:bg-muted/50"
                    >
                        <p className="font-medium">{t('home.unitsTitle')}</p>
                        <p className="text-sm text-muted-foreground">
                            {t('home.unitsDescription')}
                        </p>
                    </Link>
                </Can>

                <Can permission="master-data.doctor.view">
                    <Link
                        href={route('master-data.doctors.index')}
                        className="rounded-lg border p-4 hover:bg-muted/50"
                    >
                        <p className="font-medium">{t('home.doctorsTitle')}</p>
                        <p className="text-sm text-muted-foreground">
                            {t('home.doctorsDescription')}
                        </p>
                    </Link>
                </Can>

                <Link
                    href={route('master-data.patients.index')}
                    className="rounded-lg border p-4 hover:bg-muted/50"
                >
                    <p className="font-medium">{t('home.patientsTitle')}</p>
                    <p className="text-sm text-muted-foreground">
                        {t('home.patientsDescription')}
                    </p>
                </Link>

                <Can permission="master-data.guarantor.view">
                    <Link
                        href={route('master-data.guarantors.index')}
                        className="rounded-lg border p-4 hover:bg-muted/50"
                    >
                        <p className="font-medium">
                            {t('home.guarantorsTitle')}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {t('home.guarantorsDescription')}
                        </p>
                    </Link>
                </Can>

                <Can permission="master-data.tariff.view">
                    <Link
                        href={route('master-data.tariffs.index')}
                        className="rounded-lg border p-4 hover:bg-muted/50"
                    >
                        <p className="font-medium">{t('home.tariffsTitle')}</p>
                        <p className="text-sm text-muted-foreground">
                            {t('home.tariffsDescription')}
                        </p>
                    </Link>
                </Can>
            </div>
        </div>
    );
}
