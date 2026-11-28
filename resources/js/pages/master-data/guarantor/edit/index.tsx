import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { Card, CardContent } from '@/shared/ui/card';

import { GuarantorForm } from '../components/guarantor-form';
import type { Guarantor } from '../types/guarantor';

type Props = {
    guarantor: Guarantor;
};

export default function GuarantorEdit({ guarantor }: Props) {
    const { t } = useTranslation('masterData');

    return (
        <div className="space-y-4">
            <Head
                title={t('guarantors.editHeadTitle', { name: guarantor.name })}
            />

            <Card>
                <CardContent className="pt-6">
                    <GuarantorForm guarantor={guarantor} />
                </CardContent>
            </Card>
        </div>
    );
}
