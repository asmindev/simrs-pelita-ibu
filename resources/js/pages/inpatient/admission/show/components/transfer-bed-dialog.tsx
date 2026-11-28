import { useForm } from '@inertiajs/react';
import { ArrowRightLeft, Loader2 } from 'lucide-react';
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

import type { Admission, Bed } from '../../../types/inpatient';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    admission: Admission;
    availableBeds: Bed[];
};

export function TransferBedDialog({
    open,
    onOpenChange,
    admission,
    availableBeds,
}: Props) {
    const { t } = useTranslation('inpatient');
    const { data, setData, post, processing, errors, reset } = useForm({
        target_bed_id: '',
        reason: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post(route('inpatient.admissions.transfer', admission.id), {
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    }

    const currentBed = admission.current_assignment?.bed;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <ArrowRightLeft className="size-5 text-primary" />
                        {t('admissions.show.transferDialog.title')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('admissions.show.transferDialog.description')}
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-1 rounded-md bg-muted/50 p-3 text-xs">
                    <div className="text-muted-foreground">
                        {t('admissions.show.transferDialog.currentBedLabel')}
                    </div>
                    <div className="font-semibold text-foreground">
                        {currentBed
                            ? t(
                                  'admissions.show.transferDialog.currentBedFormat',
                                  {
                                      room: currentBed.room_name,
                                      number: currentBed.bed_number,
                                      class: currentBed.class.toUpperCase(),
                                  },
                              )
                            : t('admissions.show.transferDialog.unallocated')}
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                        <Label
                            htmlFor="target_bed_id"
                            className="text-xs font-medium"
                        >
                            {t('admissions.show.transferDialog.targetBedLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Select
                            value={data.target_bed_id}
                            onValueChange={(val) =>
                                setData('target_bed_id', val)
                            }
                        >
                            <SelectTrigger
                                id="target_bed_id"
                                className="h-8 text-xs"
                            >
                                <SelectValue
                                    placeholder={t(
                                        'admissions.show.transferDialog.targetBedPlaceholder',
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent className="max-h-60">
                                {availableBeds.length === 0 ? (
                                    <div className="p-2 text-center text-xs text-muted-foreground">
                                        {t(
                                            'admissions.show.transferDialog.noAvailableBeds',
                                        )}
                                    </div>
                                ) : (
                                    availableBeds.map((bed) => (
                                        <SelectItem
                                            key={bed.id}
                                            value={String(bed.id)}
                                        >
                                            {t(
                                                'admissions.show.transferDialog.currentBedFormat',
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
                        {errors.target_bed_id && (
                            <p className="text-xs text-destructive">
                                {errors.target_bed_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <Label htmlFor="reason" className="text-xs font-medium">
                            {t('admissions.show.transferDialog.reasonLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Textarea
                            id="reason"
                            value={data.reason}
                            onChange={(e) => setData('reason', e.target.value)}
                            placeholder={t(
                                'admissions.show.transferDialog.reasonPlaceholder',
                            )}
                            className="min-h-20 text-xs"
                            required
                        />
                        {errors.reason && (
                            <p className="text-xs text-destructive">
                                {errors.reason}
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
                            {t('admissions.show.transferDialog.cancel')}
                        </Button>
                        <Button
                            type="submit"
                            size="sm"
                            disabled={processing || availableBeds.length === 0}
                        >
                            {processing && (
                                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                            )}
                            {t('admissions.show.transferDialog.submit')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
