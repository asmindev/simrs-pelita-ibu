import { useForm } from '@inertiajs/react';
import { Loader2, Stethoscope } from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/components/form-field';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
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

import type { Doctor, DoctorInput } from '../../types/doctor';

type Props = {
    doctor?: Doctor | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export function DoctorFormDialog({ doctor, open, onOpenChange }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const isEdit = Boolean(doctor);

    const { data, setData, post, put, processing, errors, reset } =
        useForm<DoctorInput>({
            code: doctor?.code ?? '',
            name: doctor?.name ?? '',
            specialization: doctor?.specialization ?? '',
            license_number: doctor?.license_number ?? '',
            phone: doctor?.phone ?? '',
            email: doctor?.email ?? '',
            is_active: doctor?.is_active ?? true,
        });

    useEffect(() => {
        if (open) {
            setData({
                code: doctor?.code ?? '',
                name: doctor?.name ?? '',
                specialization: doctor?.specialization ?? '',
                license_number: doctor?.license_number ?? '',
                phone: doctor?.phone ?? '',
                email: doctor?.email ?? '',
                is_active: doctor?.is_active ?? true,
            });
        }
    }, [doctor, open]);

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        if (doctor) {
            put(route('master-data.doctors.update', doctor.id), {
                onSuccess: () => {
                    onOpenChange(false);
                    reset();
                },
            });
        } else {
            post(route('master-data.doctors.store'), {
                onSuccess: () => {
                    onOpenChange(false);
                    reset();
                },
            });
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Stethoscope className="size-5 text-primary" />
                        {isEdit
                            ? t('doctors.dialog.editTitle', {
                                  ns: 'masterData',
                              })
                            : t('doctors.dialog.createTitle', {
                                  ns: 'masterData',
                              })}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? t('doctors.dialog.editDescription', {
                                  ns: 'masterData',
                                  name: doctor?.name ?? '',
                              })
                            : t('doctors.dialog.createDescription', {
                                  ns: 'masterData',
                              })}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <FormField
                            label={t('doctors.dialog.codeLabel', {
                                ns: 'masterData',
                            })}
                            htmlFor="doc-code"
                            error={errors.code}
                        >
                            <Input
                                id="doc-code"
                                value={data.code}
                                onChange={(e) =>
                                    setData('code', e.target.value)
                                }
                                placeholder={t('doctors.form.codePlaceholder', {
                                    ns: 'masterData',
                                })}
                                className="h-8 bg-background font-mono text-xs uppercase"
                                required
                            />
                        </FormField>

                        <FormField
                            label={t('doctors.dialog.licenseLabel', {
                                ns: 'masterData',
                            })}
                            htmlFor="doc-sip"
                            error={errors.license_number}
                        >
                            <Input
                                id="doc-sip"
                                value={data.license_number}
                                onChange={(e) =>
                                    setData('license_number', e.target.value)
                                }
                                placeholder={t(
                                    'doctors.dialog.licensePlaceholder',
                                    { ns: 'masterData' },
                                )}
                                className="h-8 bg-background font-mono text-xs"
                            />
                        </FormField>
                    </div>

                    <FormField
                        label={t('doctors.dialog.nameLabel', {
                            ns: 'masterData',
                        })}
                        htmlFor="doc-name"
                        error={errors.name}
                    >
                        <Input
                            id="doc-name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder={t('doctors.dialog.namePlaceholder', {
                                ns: 'masterData',
                            })}
                            className="h-8 bg-background text-xs"
                            required
                        />
                    </FormField>

                    <FormField
                        label={t('doctors.dialog.specializationLabel', {
                            ns: 'masterData',
                        })}
                        htmlFor="doc-spec"
                        error={errors.specialization}
                    >
                        <Input
                            id="doc-spec"
                            value={data.specialization}
                            onChange={(e) =>
                                setData('specialization', e.target.value)
                            }
                            placeholder={t(
                                'doctors.dialog.specializationPlaceholder',
                                { ns: 'masterData' },
                            )}
                            className="h-8 bg-background text-xs"
                        />
                    </FormField>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <FormField
                            label={t('doctors.dialog.phoneLabel', {
                                ns: 'masterData',
                            })}
                            htmlFor="doc-phone"
                            error={errors.phone}
                        >
                            <Input
                                id="doc-phone"
                                value={data.phone}
                                onChange={(e) =>
                                    setData('phone', e.target.value)
                                }
                                placeholder={t(
                                    'doctors.dialog.phonePlaceholder',
                                    { ns: 'masterData' },
                                )}
                                className="h-8 bg-background text-xs"
                            />
                        </FormField>

                        <FormField
                            label={t('doctors.dialog.emailLabel', {
                                ns: 'masterData',
                            })}
                            htmlFor="doc-email"
                            error={errors.email}
                        >
                            <Input
                                id="doc-email"
                                type="email"
                                value={data.email}
                                onChange={(e) =>
                                    setData('email', e.target.value)
                                }
                                placeholder={t(
                                    'doctors.dialog.emailPlaceholder',
                                    { ns: 'masterData' },
                                )}
                                className="h-8 bg-background text-xs"
                            />
                        </FormField>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                        <Checkbox
                            id="doc-active"
                            checked={data.is_active}
                            onCheckedChange={(checked) =>
                                setData('is_active', checked === true)
                            }
                        />
                        <Label
                            htmlFor="doc-active"
                            className="cursor-pointer text-xs font-normal"
                        >
                            {t('doctors.dialog.activeLabel', {
                                ns: 'masterData',
                            })}
                        </Label>
                    </div>

                    <DialogFooter className="gap-2 pt-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            {t('actions.cancel', { ns: 'common' })}
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? (
                                <>
                                    <Loader2 className="mr-1.5 size-4 animate-spin" />
                                    {t('actions.saving', { ns: 'common' })}
                                </>
                            ) : isEdit ? (
                                t('actions.saveChanges', { ns: 'common' })
                            ) : (
                                t('doctors.dialog.submitCreate', {
                                    ns: 'masterData',
                                })
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
