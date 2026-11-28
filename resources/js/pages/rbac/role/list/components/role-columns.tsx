import type { TFunction } from 'i18next';
import { Edit2, MoreHorizontal, ShieldCheck, Users } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/shared/ui/dropdown-menu';

import type { Role } from '../../../types/rbac';

type ColumnOptions = {
    onEdit: (role: Role) => void;
    onConfigurePermissions: (role: Role) => void;
    t: TFunction<'rbac'>;
};

export function getRoleColumns({
    onEdit,
    onConfigurePermissions,
    t,
}: ColumnOptions): DataTableColumn<Role>[] {
    return [
        {
            key: 'role_name',
            header: t('roles.columns.roleName'),
            render: (role) => (
                <div className="space-y-0.5">
                    <span className="font-mono text-xs font-semibold text-foreground">
                        {role.name}
                    </span>
                    {role.name === 'super-admin' && (
                        <div className="text-[11px] font-medium text-primary">
                            {t('roles.columns.unlimitedAccess')}
                        </div>
                    )}
                </div>
            ),
        },
        {
            key: 'permissions_count',
            header: t('roles.columns.permissions'),
            render: (role) => {
                if (role.name === 'super-admin') {
                    return (
                        <Badge variant="default" className="text-xs">
                            {t('roles.columns.allPermissionsBypass')}
                        </Badge>
                    );
                }
                const count = role.permissions?.length ?? 0;
                return (
                    <Badge variant="secondary" className="text-xs">
                        {t('roles.columns.activePermissionsCount', { count })}
                    </Badge>
                );
            },
        },
        {
            key: 'users_count',
            header: t('roles.columns.usersCount'),
            render: (role) => (
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users className="size-3.5 text-muted-foreground" />
                    <span className="font-semibold text-foreground">
                        {role.users_count ?? 0}
                    </span>{' '}
                    {t('roles.columns.usersUnit')}
                </div>
            ),
        },
        {
            key: 'actions',
            header: '',
            className: 'w-12 text-right',
            render: (role) => (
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
                                    {t('roles.columns.openActions')}
                                </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                            {role.name !== 'super-admin' && (
                                <DropdownMenuItem onClick={() => onEdit(role)}>
                                    <Edit2 className="mr-2 size-3.5" />
                                    {t('roles.columns.editName')}
                                </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                                onClick={() => onConfigurePermissions(role)}
                            >
                                <ShieldCheck className="mr-2 size-3.5" />
                                {t('roles.columns.configurePermissions')}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            ),
        },
    ];
}
