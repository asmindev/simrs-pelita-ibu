import { Check, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useLocale } from '@/shared/hooks/use-locale';
import type { Locale } from '@/shared/locales/types';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

type Props = {
    className?: string;
    align?: 'start' | 'center' | 'end';
};

export function LocaleSwitcher({ className, align = 'end' }: Props) {
    const { locale, updateLocale } = useLocale();
    const { t } = useTranslation('common');

    const options: Array<{ value: Locale; label: string; short: string }> = [
        { value: 'id', label: t('locale.id'), short: 'ID' },
        { value: 'en', label: t('locale.en'), short: 'EN' },
    ];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className={className}
                    aria-label={t('locale.label')}
                >
                    <Languages className="size-4" />
                    <span className="text-xs font-medium uppercase">
                        {locale}
                    </span>
                    <span className="sr-only">{t('locale.srOnly')}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={align} className="min-w-40">
                {options.map((option) => {
                    const isActive = locale === option.value;

                    return (
                        <DropdownMenuItem
                            key={option.value}
                            onSelect={() => updateLocale(option.value)}
                            className="flex cursor-pointer items-center justify-between"
                        >
                            <span>{option.label}</span>
                            {isActive && (
                                <Check className="size-3.5 text-primary" />
                            )}
                        </DropdownMenuItem>
                    );
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
