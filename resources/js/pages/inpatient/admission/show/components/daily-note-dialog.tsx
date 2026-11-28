import { useForm } from '@inertiajs/react';
import { FileText, Loader2 } from 'lucide-react';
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

import type { Admission, DailyNoteType } from '../../../types/inpatient';

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    admission: Admission;
};

export function DailyNoteDialog({ open, onOpenChange, admission }: Props) {
    const { t } = useTranslation('inpatient');
    const { data, setData, post, processing, errors, reset } = useForm<{
        note_type: DailyNoteType;
        vital_signs: {
            blood_pressure: string;
            heart_rate: string;
            respiratory_rate: string;
            temperature: string;
            oxygen_saturation: string;
        };
        subjective: string;
        objective: string;
        assessment: string;
        plan: string;
    }>({
        note_type: 'doctor_visit',
        vital_signs: {
            blood_pressure: '',
            heart_rate: '',
            respiratory_rate: '',
            temperature: '',
            oxygen_saturation: '',
        },
        subjective: '',
        objective: '',
        assessment: '',
        plan: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post(route('inpatient.admissions.daily-notes.store', admission.id), {
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <FileText className="size-5 text-primary" />
                        {t('admissions.show.dailyNoteDialog.title')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('admissions.show.dailyNoteDialog.description')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                    <div className="space-y-1.5">
                        <Label
                            htmlFor="note_type"
                            className="text-xs font-medium"
                        >
                            {t('admissions.show.dailyNoteDialog.noteTypeLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Select
                            value={data.note_type}
                            onValueChange={(val) =>
                                setData('note_type', val as DailyNoteType)
                            }
                        >
                            <SelectTrigger
                                id="note_type"
                                className="h-8 text-xs"
                            >
                                <SelectValue
                                    placeholder={t(
                                        'admissions.show.dailyNoteDialog.noteTypePlaceholder',
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="doctor_visit">
                                    {t(
                                        'admissions.show.dailyNoteDialog.doctorVisitOption',
                                    )}
                                </SelectItem>
                                <SelectItem value="nurse">
                                    {t(
                                        'admissions.show.dailyNoteDialog.nurseOption',
                                    )}
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.note_type && (
                            <p className="text-xs text-destructive">
                                {errors.note_type}
                            </p>
                        )}
                    </div>

                    {/* Vital Signs Grid */}
                    <div className="space-y-1.5 rounded-lg border border-border bg-card/50 p-3">
                        <span className="mb-2 block text-xs font-semibold text-foreground">
                            {t('admissions.show.dailyNoteDialog.vitalsTitle')}
                        </span>
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            <div className="space-y-1">
                                <Label
                                    htmlFor="blood_pressure"
                                    className="text-xs text-muted-foreground"
                                >
                                    {t(
                                        'admissions.show.dailyNoteDialog.bpLabel',
                                    )}
                                </Label>
                                <Input
                                    id="blood_pressure"
                                    value={data.vital_signs.blood_pressure}
                                    onChange={(e) =>
                                        setData('vital_signs', {
                                            ...data.vital_signs,
                                            blood_pressure: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'admissions.show.dailyNoteDialog.bpPlaceholder',
                                    )}
                                    className="h-8 text-xs"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="heart_rate"
                                    className="text-xs text-muted-foreground"
                                >
                                    {t(
                                        'admissions.show.dailyNoteDialog.hrLabel',
                                    )}
                                </Label>
                                <Input
                                    id="heart_rate"
                                    value={data.vital_signs.heart_rate}
                                    onChange={(e) =>
                                        setData('vital_signs', {
                                            ...data.vital_signs,
                                            heart_rate: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'admissions.show.dailyNoteDialog.hrPlaceholder',
                                    )}
                                    className="h-8 text-xs"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="respiratory_rate"
                                    className="text-xs text-muted-foreground"
                                >
                                    {t(
                                        'admissions.show.dailyNoteDialog.rrLabel',
                                    )}
                                </Label>
                                <Input
                                    id="respiratory_rate"
                                    value={data.vital_signs.respiratory_rate}
                                    onChange={(e) =>
                                        setData('vital_signs', {
                                            ...data.vital_signs,
                                            respiratory_rate: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'admissions.show.dailyNoteDialog.rrPlaceholder',
                                    )}
                                    className="h-8 text-xs"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="temperature"
                                    className="text-xs text-muted-foreground"
                                >
                                    {t(
                                        'admissions.show.dailyNoteDialog.tempLabel',
                                    )}
                                </Label>
                                <Input
                                    id="temperature"
                                    value={data.vital_signs.temperature}
                                    onChange={(e) =>
                                        setData('vital_signs', {
                                            ...data.vital_signs,
                                            temperature: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'admissions.show.dailyNoteDialog.tempPlaceholder',
                                    )}
                                    className="h-8 text-xs"
                                />
                            </div>

                            <div className="space-y-1">
                                <Label
                                    htmlFor="oxygen_saturation"
                                    className="text-xs text-muted-foreground"
                                >
                                    {t(
                                        'admissions.show.dailyNoteDialog.spo2Label',
                                    )}
                                </Label>
                                <Input
                                    id="oxygen_saturation"
                                    value={data.vital_signs.oxygen_saturation}
                                    onChange={(e) =>
                                        setData('vital_signs', {
                                            ...data.vital_signs,
                                            oxygen_saturation: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'admissions.show.dailyNoteDialog.spo2Placeholder',
                                    )}
                                    className="h-8 text-xs"
                                />
                            </div>
                        </div>
                    </div>

                    {/* SOAP Fields */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="space-y-1">
                            <Label
                                htmlFor="subjective"
                                className="text-xs font-medium"
                            >
                                {t(
                                    'admissions.show.dailyNoteDialog.subjectiveLabel',
                                )}
                            </Label>
                            <Textarea
                                id="subjective"
                                value={data.subjective}
                                onChange={(e) =>
                                    setData('subjective', e.target.value)
                                }
                                placeholder={t(
                                    'admissions.show.dailyNoteDialog.subjectivePlaceholder',
                                )}
                                className="min-h-16 text-xs"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label
                                htmlFor="objective"
                                className="text-xs font-medium"
                            >
                                {t(
                                    'admissions.show.dailyNoteDialog.objectiveLabel',
                                )}
                            </Label>
                            <Textarea
                                id="objective"
                                value={data.objective}
                                onChange={(e) =>
                                    setData('objective', e.target.value)
                                }
                                placeholder={t(
                                    'admissions.show.dailyNoteDialog.objectivePlaceholder',
                                )}
                                className="min-h-16 text-xs"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label
                                htmlFor="assessment"
                                className="text-xs font-medium"
                            >
                                {t(
                                    'admissions.show.dailyNoteDialog.assessmentLabel',
                                )}
                            </Label>
                            <Textarea
                                id="assessment"
                                value={data.assessment}
                                onChange={(e) =>
                                    setData('assessment', e.target.value)
                                }
                                placeholder={t(
                                    'admissions.show.dailyNoteDialog.assessmentPlaceholder',
                                )}
                                className="min-h-16 text-xs"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label
                                htmlFor="plan"
                                className="text-xs font-medium"
                            >
                                {t('admissions.show.dailyNoteDialog.planLabel')}
                            </Label>
                            <Textarea
                                id="plan"
                                value={data.plan}
                                onChange={(e) =>
                                    setData('plan', e.target.value)
                                }
                                placeholder={t(
                                    'admissions.show.dailyNoteDialog.planPlaceholder',
                                )}
                                className="min-h-16 text-xs"
                            />
                        </div>
                    </div>

                    <DialogFooter className="pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => onOpenChange(false)}
                            disabled={processing}
                        >
                            {t('admissions.show.dailyNoteDialog.cancel')}
                        </Button>
                        <Button type="submit" size="sm" disabled={processing}>
                            {processing && (
                                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                            )}
                            {t('admissions.show.dailyNoteDialog.submit')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
