import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent } from '@/shared/ui/card';

import { GuarantorForm } from '../components/guarantor-form';

export default function GuarantorCreate() {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head title={t('guarantors.createHeadTitle')} />

            <Card>
                <CardContent className="pt-6">
                    <GuarantorForm />
                </CardContent>
            </Card>
        </div>
    );
}
