import { Link, usePage } from '@inertiajs/react';
import { Home } from 'lucide-react';
import { Fragment, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { navigationSections } from '@/shared/config/navigation';
import { route, useCurrentRoute } from '@/shared/lib/route';
import type { NavigationSectionKey } from '@/shared/types/navigation';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/shared/ui/breadcrumb';

type BreadcrumbSegment = {
    title: string;
    routeName?: string;
    url?: string;
};

export function AppBreadcrumb() {
    const currentRoute = useCurrentRoute();
    const { url } = usePage();
    const { t } = useTranslation('navigation');

    const segments = useMemo<BreadcrumbSegment[]>(() => {
        const dashboardTitle = t('items.dashboard');

        if (!currentRoute || currentRoute === 'dashboard') {
            return [{ title: dashboardTitle }];
        }

        const items: BreadcrumbSegment[] = [
            { title: dashboardTitle, routeName: 'dashboard' },
        ];

        let matchedSectionKey: NavigationSectionKey | null = null;
        let matchedParentTitle: string | null = null;
        let matchedParentRoute: string | null = null;
        let matchedItemTitle: string | null = null;

        for (const section of navigationSections) {
            for (const navItem of section.items) {
                const navTitle = t(navItem.titleKey);

                if (navItem.routeName === currentRoute) {
                    matchedSectionKey = section.labelKey;
                    matchedItemTitle = navTitle;
                    break;
                }

                if (navItem.items) {
                    const subMatch = navItem.items.find(
                        (sub) => sub.routeName === currentRoute,
                    );
                    if (subMatch) {
                        matchedSectionKey = section.labelKey;
                        matchedParentTitle = navTitle;
                        matchedParentRoute = navItem.routeName;
                        matchedItemTitle = t(subMatch.titleKey);
                        break;
                    }
                }

                const baseRoute = navItem.routeName.endsWith('.index')
                    ? navItem.routeName.slice(0, -'.index'.length)
                    : navItem.routeName;

                if (currentRoute.startsWith(`${baseRoute}.`)) {
                    matchedSectionKey = section.labelKey;
                    matchedParentTitle = navTitle;
                    matchedParentRoute = navItem.routeName;

                    const actionPart = currentRoute.slice(baseRoute.length + 1);
                    if (actionPart === 'create') {
                        matchedItemTitle = t('breadcrumbs.createPrefix', {
                            title: navTitle,
                        });
                    } else if (actionPart === 'edit') {
                        matchedItemTitle = t('breadcrumbs.editPrefix', {
                            title: navTitle,
                        });
                    } else if (actionPart === 'show') {
                        matchedItemTitle = t('breadcrumbs.showPrefix', {
                            title: navTitle,
                        });
                    } else if (actionPart === 'payments.index') {
                        matchedItemTitle = t('breadcrumbs.paymentHistory');
                    } else {
                        matchedItemTitle = navTitle;
                    }
                    break;
                }
            }
            if (matchedItemTitle) break;
        }

        if (
            matchedParentTitle &&
            matchedItemTitle &&
            matchedParentTitle !== matchedItemTitle
        ) {
            items.push({
                title: matchedParentTitle,
                routeName: matchedParentRoute ?? undefined,
            });
            items.push({
                title: matchedItemTitle,
            });
        } else if (matchedItemTitle) {
            const sectionTitle = matchedSectionKey
                ? t(matchedSectionKey)
                : null;
            if (
                sectionTitle &&
                matchedSectionKey !== 'sections.main' &&
                sectionTitle !== matchedItemTitle
            ) {
                items.push({ title: sectionTitle });
            }
            items.push({ title: matchedItemTitle });
        } else {
            const pathParts = url.split('?')[0].split('/').filter(Boolean);
            pathParts.forEach((part, index) => {
                const isLast = index === pathParts.length - 1;
                const formatted = part
                    .split('-')
                    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                    .join(' ');

                items.push({
                    title: formatted,
                    url: isLast
                        ? undefined
                        : `/${pathParts.slice(0, index + 1).join('/')}`,
                });
            });
        }

        return items;
    }, [currentRoute, t, url]);

    return (
        <Breadcrumb className="hidden sm:flex">
            <BreadcrumbList className="text-xs">
                {segments.map((segment, index) => {
                    const isLast = index === segments.length - 1;

                    return (
                        <Fragment key={`${segment.title}-${index}`}>
                            {index > 0 && <BreadcrumbSeparator />}
                            <BreadcrumbItem>
                                {isLast ? (
                                    <BreadcrumbPage className="font-semibold text-foreground">
                                        {segment.title}
                                    </BreadcrumbPage>
                                ) : segment.routeName ? (
                                    <BreadcrumbLink asChild>
                                        <Link
                                            href={route(segment.routeName)}
                                            className="transition-colors hover:text-foreground"
                                        >
                                            {index === 0 && (
                                                <Home className="mr-1 inline-block size-3 -translate-y-0.5 text-muted-foreground" />
                                            )}
                                            {segment.title}
                                        </Link>
                                    </BreadcrumbLink>
                                ) : segment.url ? (
                                    <BreadcrumbLink asChild>
                                        <Link
                                            href={segment.url}
                                            className="transition-colors hover:text-foreground"
                                        >
                                            {segment.title}
                                        </Link>
                                    </BreadcrumbLink>
                                ) : (
                                    <span className="text-muted-foreground">
                                        {segment.title}
                                    </span>
                                )}
                            </BreadcrumbItem>
                        </Fragment>
                    );
                })}
            </BreadcrumbList>
        </Breadcrumb>
    );
}
