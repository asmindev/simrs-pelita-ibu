import { Link, router, usePage } from '@inertiajs/react';
import {
    ChevronDown,
    Languages,
    LogOut,
    Monitor,
    Moon,
    Paintbrush,
    Palette,
    Sun,
    SunMoon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useAppearance, type Appearance } from '@/shared/hooks/use-appearance';
import { useLocale } from '@/shared/hooks/use-locale';
import { usePermissions } from '@/shared/hooks/use-permissions';
import { route } from '@/shared/lib/route';
import type { Locale } from '@/shared/locales/types';
import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';
import type { Auth } from '@/types/auth';

function getInitials(name: string): string {
    return name
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join('')
        .toUpperCase();
}

export function HeaderUserMenu() {
    const { auth } = usePage<{ auth?: Auth }>().props;
    const { can } = usePermissions();
    const { locale, updateLocale } = useLocale();
    const { appearance, updateAppearance } = useAppearance();
    const { t } = useTranslation(['common', 'navigation']);
    const user = auth?.user;

    const appearanceOptions: Array<{
        value: Appearance;
        label: string;
        icon: typeof Sun;
    }> = [
        { value: 'light', label: t('theme.light'), icon: Sun },
        { value: 'dark', label: t('theme.dark'), icon: Moon },
        { value: 'system', label: t('theme.system'), icon: Monitor },
    ];

    function logout() {
        router.post(route('logout'));
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-8 gap-2 px-1.5"
                    aria-label={t('userMenu.label')}
                >
                    {user && (
                        <Avatar className="size-7 rounded-lg">
                            <AvatarFallback className="rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
                                {getInitials(user.name)}
                            </AvatarFallback>
                        </Avatar>
                    )}
                    <span className="hidden max-w-36 truncate text-sm font-medium sm:inline">
                        {user?.name ?? t('userMenu.label')}
                    </span>
                    <ChevronDown className="size-3.5 text-muted-foreground" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
                {user && (
                    <>
                        <DropdownMenuLabel className="p-1.5 font-normal">
                            <div className="flex items-center gap-2">
                                <Avatar className="size-8 rounded-lg">
                                    <AvatarFallback className="rounded-lg bg-primary text-xs font-semibold text-primary-foreground">
                                        {getInitials(user.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold text-foreground">
                                        {user.name}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">
                                        {user.email}
                                    </p>
                                </div>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                    </>
                )}

                <DropdownMenuLabel className="flex items-center gap-1.5">
                    <Languages className="size-3.5" />
                    {t('locale.section')}
                </DropdownMenuLabel>
                <DropdownMenuRadioGroup
                    value={locale}
                    onValueChange={(value) => updateLocale(value as Locale)}
                >
                    <DropdownMenuRadioItem value="id">
                        {t('locale.id')}
                    </DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="en">
                        {t('locale.en')}
                    </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>

                <DropdownMenuSeparator />

                <DropdownMenuLabel className="flex items-center gap-1.5">
                    <SunMoon className="size-3.5" />
                    {t('theme.section')}
                </DropdownMenuLabel>
                <DropdownMenuRadioGroup
                    value={appearance}
                    onValueChange={(value) =>
                        updateAppearance(value as Appearance)
                    }
                >
                    {appearanceOptions.map((option) => {
                        const Icon = option.icon;

                        return (
                            <DropdownMenuRadioItem
                                key={option.value}
                                value={option.value}
                            >
                                <Icon className="size-4 text-muted-foreground" />
                                {option.label}
                            </DropdownMenuRadioItem>
                        );
                    })}
                </DropdownMenuRadioGroup>

                <DropdownMenuSeparator />

                {user && can('rbac.setting.theme') && (
                    <DropdownMenuItem asChild>
                        <Link
                            href={route('settings.theme.edit')}
                            className="cursor-pointer"
                        >
                            <Paintbrush className="size-4 text-muted-foreground" />
                            {t('items.themeSettings', { ns: 'navigation' })}
                        </Link>
                    </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                    <Link
                        href={route('account.appearance.edit')}
                        className="cursor-pointer"
                    >
                        <Palette className="size-4 text-muted-foreground" />
                        {t('actions.appearance')}
                    </Link>
                </DropdownMenuItem>

                {user && (
                    <>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            variant="destructive"
                            onSelect={logout}
                            className="cursor-pointer"
                        >
                            <LogOut className="size-4" />
                            {t('actions.logout')}
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
