import { useTranslation } from 'react-i18next';

type Props = {
    appName: string;
};

export function LoginFooter({ appName }: Props) {
    const { t } = useTranslation('auth');

    return (
        <p className="text-sm text-muted-foreground">
            {t('login.copyright', {
                year: new Date().getFullYear(),
                app: appName,
            })}
        </p>
    );
}
