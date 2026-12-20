import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import { AppBreadcrumb } from '@/shared/components/app-breadcrumb';
import { HeaderUserMenu } from '@/shared/components/header-user-menu';
import { Separator } from '@/shared/ui/separator';
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from '@/shared/ui/sidebar';
import type { Auth } from '@/types/auth';
import type { Flash } from '@/types/flash';

import { AppSidebar } from './app-sidebar';

type Props = {
    children: ReactNode;
};

export default function AppLayout({ children }: Props) {
    const { auth, name, setting, flash, sidebarOpen } = usePage<{
        auth?: Auth;
        name: string;
        setting?: {
            app_name: string;
            app_tagline?: string | null;
            logo_url?: string | null;
            favicon_url?: string | null;
        };
        flash: Flash;
        sidebarOpen?: boolean;
    }>().props;

    const appName = setting?.app_name || name || 'SIMRS';

    return (
        <SidebarProvider defaultOpen={sidebarOpen ?? true}>
            <AppSidebar
                name={appName}
                logoUrl={setting?.logo_url}
                tagline={setting?.app_tagline}
                user={auth?.user}
            />

            <SidebarInset className="flex min-w-0 flex-col">
                <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center gap-2.5 border-b bg-background/95 px-2 shadow-xs backdrop-blur supports-backdrop-filter:bg-background/60">
                    <SidebarTrigger className="-ml-1" />
                    <Separator
                        orientation="vertical"
                        className="mr-1 h-4 self-center"
                    />
                    <AppBreadcrumb />
                    <div className="flex-1" />
                    <HeaderUserMenu />
                </header>

                <main className="flex min-w-0 flex-1 flex-col gap-4 overflow-auto p-2">
                    {flash?.success && (
                        <div
                            role="status"
                            className="rounded-lg border border-border bg-secondary px-3 py-2 text-sm text-secondary-foreground"
                        >
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div
                            role="alert"
                            className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                        >
                            {flash.error}
                        </div>
                    )}
                    {children}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}
