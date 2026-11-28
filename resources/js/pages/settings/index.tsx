import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import { SettingForm } from './components/setting-form';
import type { HospitalSetting } from './types/setting';

type Props = {
    setting: HospitalSetting;
};

export default function SettingIndex({ setting }: Props) {
    const { t } = useTranslation('settings');

    return (
        <div className="space-y-4">
            <Head title={t('headTitle')} />
            <SettingForm setting={setting} />
        </div>
    );
}
