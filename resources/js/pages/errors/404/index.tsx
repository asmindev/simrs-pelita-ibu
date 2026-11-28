import { useTranslation } from 'react-i18next';

import { ErrorPage } from '@/shared/components/error-page';

export default function NotFound() {
    const { t } = useTranslation('errors');

    return (
        <ErrorPage
            status={404}
            title={t('notFound.title')}
            description={t('notFound.description')}
        />
    );
}
