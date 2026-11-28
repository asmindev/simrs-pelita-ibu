import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { PatientForm } from '../components/patient-form';

export default function PatientCreate() {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head title={t('patients.createHeadTitle')} />
            <PatientForm />
        </div>
    );
}
