import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent } from '@/shared/ui/card';

import { TariffForm } from '../components/tariff-form';
import type { Tariff, UnitOption } from '../types/tariff';

type Props = {
    tariff: Tariff;
    units: UnitOption[];
};

export default function TariffEdit({ tariff, units }: Props) {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head title={t('tariffs.editHeadTitle', { name: tariff.name })} />

            <Card>
                <CardContent className="pt-6">
                    <TariffForm tariff={tariff} units={units} />
                </CardContent>
            </Card>
        </div>
    );
}
