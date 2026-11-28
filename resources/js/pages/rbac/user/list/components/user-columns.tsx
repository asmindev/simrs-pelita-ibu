import { router } from '@inertiajs/react';
import type { TFunction } from 'i18next';
import { Edit2, MoreHorizontal, Trash2 } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { formatDate } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { User } from '../../../types/rbac';
import { UserRoleBadge } from './user-status-badge';

type ColumnOptions = {
    onEdit: (user: User) => void;
    t: TFunction<'rbac'>;
};

export function getUserColumns({
    onEdit,
    t,
}: ColumnOptions): DataTableColumn<User>[] {
    return [
        {
            key: 'user_info',
            header: t('users.columns.nameEmail'),
            render: (user) => (
                <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-foreground">
                        {user.name}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                        {user.email}
                    </div>
                </div>
            ),
        },
        {
            key: 'roles',
            header: t('users.columns.roles'),
            render: (user) => {
                const roles = user.roles || [];
                if (roles.length === 0) {
                    return (
                        <span className="text-xs text-muted-foreground italic">
                            {t('users.columns.noRole')}
                        </span>
                    );
                }
                return (
                    <div className="flex max-w-xs flex-wrap gap-1">
                        {roles.map((r) => (
                            <UserRoleBadge key={r.id} role={r.name} />
                        ))}
                    </div>
                );
            },
        },
        {
            key: 'units',
            header: t('users.columns.units'),
            render: (user) => {
                const units = user.units || [];
                if (units.length === 0) {
                    return (
                        <span className="text-xs text-muted-foreground italic">
                            {t('users.columns.allUnitsGlobal')}
                        </span>
                    );
                }
                return (
                    <div className="flex max-w-xs flex-wrap gap-1">
                        {units.map((u) => (
                            <Badge
                                key={u.id}
                                variant="outline"
                                className="text-[11px]"
                            >
                                {u.code}
                            </Badge>
                        ))}
                    </div>
                );
            },
        },
        {
            key: 'created_at',
            header: t('users.columns.registeredAt'),
            render: (user) => (
                <span className="text-xs text-muted-foreground">
                    {formatDate(user.created_at)}
                </span>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 text-right',
            render: (user) => (
                <div className="flex justify-end">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                size="sm"
                                variant="ghost"
                                className="size-8 p-0"
                            >
                                <MoreHorizontal className="size-4" />
                                <span className="sr-only">
                                    {t('users.columns.openActions')}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-36">
                            <DropdownMenuItem onClick={() => onEdit(user)}>
                                <Edit2 className="mr-2 size-3.5" />
                                {t('users.columns.editUser')}
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                variant="destructive"
                                onClick={() => {
                                    if (
                                        confirm(
                                            t('users.columns.confirmDelete', {
                                                name: user.name,
                                            }),
                                        )
                                    ) {
                                        router.delete(
                                            route(
                                                'rbac.users.destroy',
                                                user.id,
                                            ),
                                        );
                                    }
                                }}
                            >
                                <Trash2 className="mr-2 size-3.5" />
                                {t('users.columns.deleteUser')}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ];
}
