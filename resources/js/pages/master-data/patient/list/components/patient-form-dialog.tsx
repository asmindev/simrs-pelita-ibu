import { useForm } from '@inertiajs/react';
import { Loader2, UserPlus } from 'lucide-react';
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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';
import { Textarea } from '@/shared/ui/textarea';

import type { Patient, PatientGender, PatientInput } from '../../types/patient';

type Props = {
    patient?: Patient | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export function PatientFormDialog({ patient, open, onOpenChange }: Props) {
    const { t } = useTranslation('common');
    const isEdit = Boolean(patient);

    const { data, setData, post, put, processing, errors, reset } =
        useForm<PatientInput>({
            medical_record_number: patient?.medical_record_number ?? '',
            nik: patient?.nik ?? '',
            name: patient?.name ?? '',
            gender: patient?.gender ?? 'male',
            birth_date: patient?.birth_date
                ? patient.birth_date.slice(0, 10)
                : '',
            address: patient?.address ?? '',
            phone: patient?.phone ?? '',
            is_active: patient?.is_active ?? true,
        });

    useEffect(() => {
        if (open) {
            setData({
                medical_record_number: patient?.medical_record_number ?? '',
                nik: patient?.nik ?? '',
                name: patient?.name ?? '',
                gender: patient?.gender ?? 'male',
                birth_date: patient?.birth_date
                    ? patient.birth_date.slice(0, 10)
                    : '',
                address: patient?.address ?? '',
                phone: patient?.phone ?? '',
                is_active: patient?.is_active ?? true,
            });
        }
    }, [patient, open]);

    function handleSubmit(event: FormEvent) {
        event.preventDefault();

        if (patient) {
            put(route('master-data.patients.update', patient.id), {
                onSuccess: () => {
                    onOpenChange(false);
                    reset();
                },
            });
        } else {
            post(route('master-data.patients.store'), {
                onSuccess: () => {
                    onOpenChange(false);
                    reset();
                },
            });
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <UserPlus className="size-5 text-primary" />
                        {isEdit
                            ? t('patientDialog.editTitle')
                            : t('patientDialog.createTitle')}
                    </DialogTitle>
                    <DialogDescription>
                        {isEdit
                            ? t('patientDialog.editDescription', {
                                  name: patient?.name ?? '',
                              })
                            : t('patientDialog.createDescription')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <FormField
                            label={t('patientDialog.mrnLabel')}
                            htmlFor="patient-dialog-mrn"
                            error={errors.medical_record_number}
                            hint={
                                isEdit
                                    ? t('patientDialog.mrnHintEdit')
                                    : t('patientDialog.mrnHintCreate')
                            }
                        >
                            <Input
                                id="patient-dialog-mrn"
                                value={data.medical_record_number}
                                onChange={(e) =>
                                    setData(
                                        'medical_record_number',
                                        e.target.value,
                                    )
                                }
                                placeholder={t('patientDialog.mrnPlaceholder')}
                                className="h-8 bg-background font-mono text-xs uppercase"
                                readOnly={isEdit}
                            />
                        </FormField>

                        <FormField
                            label={t('patientDialog.nikLabel')}
                            htmlFor="patient-dialog-nik"
                            error={errors.nik}
                        >
                            <Input
                                id="patient-dialog-nik"
                                value={data.nik}
                                onChange={(e) => setData('nik', e.target.value)}
                                placeholder={t('patientDialog.nikPlaceholder')}
                                maxLength={16}
                                className="h-8 bg-background font-mono text-xs"
                            />
                        </FormField>
                    </div>

                    <FormField
                        label={t('patientDialog.nameLabel')}
                        htmlFor="patient-dialog-name"
                        error={errors.name}
                    >
                        <Input
                            id="patient-dialog-name"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            placeholder={t('patientDialog.namePlaceholder')}
                            className="h-8 bg-background text-xs"
                            required
                        />
                    </FormField>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <FormField
                            label={t('patientDialog.genderLabel')}
                            htmlFor="patient-dialog-gender"
                            error={errors.gender}
                        >
                            <Select
                                value={data.gender}
                                onValueChange={(val) =>
                                    setData('gender', val as PatientGender)
                                }
                            >
                                <SelectTrigger
                                    id="patient-dialog-gender"
                                    className="h-8 bg-background text-xs"
                                >
                                    <SelectValue
                                        placeholder={t(
                                            'patientDialog.genderPlaceholder',
                                        )}
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="male">
                                        {t('enums.gender.male')}
                                    </SelectItem>
                                    <SelectItem value="female">
                                        {t('enums.gender.female')}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </FormField>

                        <FormField
                            label={t('patientDialog.birthDateLabel')}
                            htmlFor="patient-dialog-dob"
                            error={errors.birth_date}
                        >
                            <Input
                                id="patient-dialog-dob"
                                type="date"
                                value={data.birth_date}
                                onChange={(e) =>
                                    setData('birth_date', e.target.value)
                                }
                                className="h-8 bg-background text-xs"
                                required
                            />
                        </FormField>
                    </div>

                    <FormField
                        label={t('patientDialog.phoneLabel')}
                        htmlFor="patient-dialog-phone"
                        error={errors.phone}
                    >
                        <Input
                            id="patient-dialog-phone"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            placeholder={t('patientDialog.phonePlaceholder')}
                            className="h-8 bg-background text-xs"
                        />
                    </FormField>

                    <FormField
                        label={t('patientDialog.addressLabel')}
                        htmlFor="patient-dialog-address"
                        error={errors.address}
                    >
                        <Textarea
                            id="patient-dialog-address"
                            rows={2}
                            value={data.address}
                            onChange={(e) => setData('address', e.target.value)}
                            placeholder={t('patientDialog.addressPlaceholder')}
                            className="bg-background text-xs"
                        />
                    </FormField>

                    <div className="flex items-center gap-2 pt-1">
                        <Checkbox
                            id="patient-dialog-active"
                            checked={data.is_active}
                            onCheckedChange={(checked) =>
                                setData('is_active', checked === true)
                            }
                        />
                        <Label
                            htmlFor="patient-dialog-active"
                            className="cursor-pointer text-xs font-normal"
                        >
                            {t('patientDialog.activeLabel')}
                        </Label>
                    </div>

                    <DialogFooter className="gap-2 pt-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            {t('actions.cancel')}
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing ? (
                                <>
                                    <Loader2 className="mr-1.5 size-4 animate-spin" />
                                    {t('actions.saving')}
                                </>
                            ) : isEdit ? (
                                t('actions.saveChanges')
                            ) : (
                                t('patientDialog.submitCreate')
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
