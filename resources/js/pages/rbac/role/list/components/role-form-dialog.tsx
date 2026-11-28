import { useForm } from '@inertiajs/react';
import { Edit2, Key, Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

import type { Role } from '../../../types/rbac';

type Props = {
    role?: Role | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export function RoleFormDialog({ role, open, onOpenChange }: Props) {
    const { t } = useTranslation('rbac');
    const isEdit = Boolean(role);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: role?.name || '',
    });

    useEffect(() => {
        if (open) {
            setData({
                name: role?.name || '',
            });
        }
    }, [role, open]);

    function handleSubmit(e: FormEvent) {
        e.preventDefault();

        if (isEdit && role) {
            put(route('rbac.roles.update', role.id), {
                onSuccess: () => {
                    onOpenChange(false);
                    reset();
                },
            });
        } else {
            post(route('rbac.roles.store'), {
                onSuccess: () => {
                    onOpenChange(false);
                    reset();
                },
            });
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        {isEdit ? (
                            <>
                                <Edit2 className="size-5 text-primary" />
                                {t('roles.form.editTitle')}
                            </>
                        ) : (
                            <>
                                <Key className="size-5 text-primary" />
                                {t('roles.form.createTitle')}
                            </>
                        )}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? t('roles.form.editDescription', {
                                  name: role?.name ?? '',
                              })
                            : t('roles.form.createDescription')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="role-name">
                            {t('roles.form.nameLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="role-name"
                            value={data.name}
                            onChange={(e) =>
                                setData('name', e.target.value.toLowerCase())
                            }
                            placeholder={t('roles.form.namePlaceholder')}
                            className="bg-background text-xs"
                            disabled={role?.name === 'super-admin'}
                            required
                        />
                        {errors.name && (
                            <p className="text-xs text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            {t('roles.form.cancel')}
                        </Button>
                        <Button
                            type="submit"
                            disabled={
                                processing || role?.name === 'super-admin'
                            }
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="mr-1.5 size-4 animate-spin" />
                                    {t('roles.form.submitting')}
                                </>
                            ) : isEdit ? (
                                t('roles.form.saveChanges')
                            ) : (
                                t('roles.form.createSubmit')
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
