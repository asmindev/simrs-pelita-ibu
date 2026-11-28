import { useTranslation } from 'react-i18next';

import { ErrorPage } from '@/shared/components/error-page';

export default function ServerError() {
    const { t } = useTranslation('errors');

    return (
        <ErrorPage
            status={500}
            title={t('serverError.title')}
            description={t('serverError.description')}
        />
    );
}
