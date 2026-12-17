import { Link, usePage } from '@inertiajs/react';
import { Check, Monitor, Moon, Palette, Paintbrush, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useAppearance, type Appearance } from '@/shared/hooks/use-appearance';
import { usePermissions } from '@/shared/hooks/use-permissions';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import type { Auth } from '@/types/auth';

type Props = {
    className?: string;
    align?: 'start' | 'center' | 'end';
};

export function ThemeSwitcher({ className, align = 'end' }: Props) {
    const { appearance, updateAppearance } = useAppearance();
    const { can } = usePermissions();
    const { user } = usePage<{ auth?: Auth }>().props.auth ?? {};
    const { t } = useTranslation(['common', 'navigation']);

    const options: Array<{
        value: Appearance;
        label: string;
        icon: typeof Sun;
    }> = [
        { value: 'light', label: t('theme.light'), icon: Sun },
        { value: 'dark', label: t('theme.dark'), icon: Moon },
        { value: 'system', label: t('theme.system'), icon: Monitor },
    ];

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className={className}
                    aria-label={t('theme.label')}
                >
                    <Sun className="size-4 scale-100 rotate-0 transition-transform duration-200 dark:scale-0 dark:-rotate-90" />
                    <Moon className="absolute size-4 scale-0 rotate-90 transition-transform duration-200 dark:scale-100 dark:rotate-0" />
                    <span className="sr-only">{t('theme.srOnly')}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={align} className="min-w-48">
                {options.map((option) => {
                    const Icon = option.icon;
                    const isActive = appearance === option.value;

                    return (
                        <DropdownMenuItem
                            key={option.value}
                            onSelect={() => updateAppearance(option.value)}
                            className="flex cursor-pointer items-center justify-between"
                        >
                            <span className="flex items-center gap-2">
                                <Icon className="size-4 text-muted-foreground" />
                                <span>{option.label}</span>
                            </span>
                            {isActive && (
                                <Check className="size-3.5 text-primary" />
                            )}
                        </DropdownMenuItem>
                    );
                })}

                {user && (
                    <>
                        <DropdownMenuSeparator />
                        {can('rbac.setting.theme') && (
                            <DropdownMenuItem asChild>
                                <Link
                                    href={route('settings.theme.edit')}
                                    className="cursor-pointer"
                                >
                                    <Paintbrush className="size-4 text-muted-foreground" />
                                    <span>
                                        {t('items.themeSettings', {
                                            ns: 'navigation',
                                        })}
                                    </span>
                                </Link>
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuItem asChild>
                            <Link
                                href={route('account.appearance.edit')}
                                className="cursor-pointer"
                            >
                                <Palette className="size-4 text-muted-foreground" />
                                <span>{t('actions.appearance')}</span>
                            </Link>
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
