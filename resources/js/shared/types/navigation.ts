import type { LucideIcon } from 'lucide-react';

import type { navigation } from '@/shared/locales/id/navigation';
import type { PermissionName } from '@/types/permissions';

export type NavigationSectionKey =
    `sections.${keyof typeof navigation.sections}`;
export type NavigationItemKey = `items.${keyof typeof navigation.items}`;

export type NavSubItem = {
    titleKey: NavigationItemKey;
    routeName: string;
    permission?: PermissionName | readonly PermissionName[];
};

export type NavItem = {
    titleKey: NavigationItemKey;
    routeName: string;
    icon?: LucideIcon;
    permission?: PermissionName | readonly PermissionName[];
    items?: NavSubItem[];
};

export type NavSection = {
    labelKey: NavigationSectionKey;
    items: NavItem[];
};
