import { useTranslation } from 'react-i18next';

import { ErrorPage } from '@/shared/components/error-page';

export default function Forbidden() {
    const { t } = useTranslation('errors');

    return (
        <ErrorPage
            status={403}
            title={t('forbidden.title')}
            description={t('forbidden.description')}
        />
    );
}
