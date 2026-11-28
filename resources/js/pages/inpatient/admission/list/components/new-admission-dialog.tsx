import { useForm } from '@inertiajs/react';
import { Hospital, Loader2 } from 'lucide-react';
import type { FormEvent } from 'react';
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
import { Label } from '@/shared/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';
import { Textarea } from '@/shared/ui/textarea';

import type { AdmissionEncounter, Bed } from '../../../types/inpatient';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    availableBeds: Bed[];
    activeEncounters: AdmissionEncounter[];
};

export function NewAdmissionDialog({
    open,
    onOpenChange,
    availableBeds,
    activeEncounters,
}: Props) {
    const { t } = useTranslation('inpatient');
    const { data, setData, post, processing, errors, reset } = useForm({
        encounter_id: '',
        bed_id: '',
        initial_diagnosis: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post(route('inpatient.admissions.store'), {
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:min-w-4xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Hospital className="size-5 text-primary" />
                        {t('admissions.list.newDialog.title')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('admissions.list.newDialog.description')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                        <Label
                            htmlFor="encounter_id"
                            className="text-xs font-medium"
                        >
                            {t('admissions.list.newDialog.encounterLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Select
                            value={data.encounter_id}
                            onValueChange={(val) =>
                                setData('encounter_id', val)
                            }
                        >
                            <SelectTrigger
                                id="encounter_id"
                                className="h-8 text-xs"
                            >
                                <SelectValue
                                    placeholder={t(
                                        'admissions.list.newDialog.encounterPlaceholder',
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                                {activeEncounters.length === 0 ? (
                                    <div className="p-2 text-center text-xs text-muted-foreground">
                                        {t(
                                            'admissions.list.newDialog.noActiveEncounters',
                                        )}
                                    </div>
                                ) : (
                                    activeEncounters.map((enc) => (
                                        <SelectItem
                                            key={enc.id}
                                            value={String(enc.id)}
                                        >
                                            {t(
                                                'admissions.list.newDialog.encounterOption',
                                                {
                                                    name:
                                                        enc.patient?.name ??
                                                        '-',
                                                    mrn:
                                                        enc.patient
                                                            ?.medical_record_number ??
                                                        '-',
                                                    visitNumber:
                                                        enc.encounter_number,
                                                },
                                            )}
                                        </SelectItem>
                                    ))
                                )}
                            </SelectContent>
                        </Select>
                        {errors.encounter_id && (
                            <p className="text-xs text-destructive">
                                {errors.encounter_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="bed_id" className="text-xs font-medium">
                            {t('admissions.list.newDialog.bedLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Select
                            value={data.bed_id}
                            onValueChange={(val) => setData('bed_id', val)}
                        >
                            <SelectTrigger id="bed_id" className="h-8 text-xs">
                                <SelectValue
                                    placeholder={t(
                                        'admissions.list.newDialog.bedPlaceholder',
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                                {availableBeds.length === 0 ? (
                                    <div className="p-2 text-center text-xs text-muted-foreground">
                                        {t(
                                            'admissions.list.newDialog.noAvailableBeds',
                                        )}
                                    </div>
                                ) : (
                                    availableBeds.map((bed) => (
                                        <SelectItem
                                            key={bed.id}
                                            value={String(bed.id)}
                                        >
                                            {t(
                                                'admissions.list.newDialog.bedOption',
                                                {
                                                    room: bed.room_name,
                                                    number: bed.bed_number,
                                                    class: bed.class.toUpperCase(),
                                                },
                                            )}
                                        </SelectItem>
                                    ))
                                )}
                            </SelectContent>
                        </Select>
                        {errors.bed_id && (
                            <p className="text-xs text-destructive">
                                {errors.bed_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <Label
                            htmlFor="initial_diagnosis"
                            className="text-xs font-medium"
                        >
                            {t('admissions.list.newDialog.diagnosisLabel')}
                        </Label>
                        <Textarea
                            id="initial_diagnosis"
                            value={data.initial_diagnosis}
                            onChange={(e) =>
                                setData('initial_diagnosis', e.target.value)
                            }
                            placeholder={t(
                                'admissions.list.newDialog.diagnosisPlaceholder',
                            )}
                            className="min-h-20 text-xs"
                        />
                        {errors.initial_diagnosis && (
                            <p className="text-xs text-destructive">
                                {errors.initial_diagnosis}
                            </p>
                        )}
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                        >
                            {t('admissions.list.newDialog.cancel')}
                        </Button>
                        <Button
                            type="submit"
                            size="sm"
                            disabled={
                                processing ||
                                availableBeds.length === 0 ||
                                activeEncounters.length === 0
                            }
                        >
                            {processing && (
                                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                            )}
                            {t('admissions.list.newDialog.submit')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
