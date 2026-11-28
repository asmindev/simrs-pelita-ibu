import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { UnitForm } from '../components/unit-form';

export default function UnitCreate() {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head title={t('units.createHeadTitle')} />
            <UnitForm />
        </div>
    );
}
