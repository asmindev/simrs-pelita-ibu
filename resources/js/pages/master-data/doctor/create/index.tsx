import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { DoctorForm } from '../components/doctor-form';

export default function DoctorCreate() {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head title={t('doctors.createHeadTitle')} />
            <DoctorForm />
        </div>
    );
}
