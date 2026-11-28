import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { UnitForm } from '../components/unit-form';
import type { Unit } from '../types/unit';

type Props = {
    unit: Unit;
};

export default function UnitEdit({ unit }: Props) {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head title={t('units.editHeadTitle', { name: unit.name })} />
            <UnitForm unit={unit} />
        </div>
    );
}
