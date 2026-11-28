import { useForm } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import { useState } from 'react';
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
    DialogTrigger,
} from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Textarea } from '@/shared/ui/textarea';

import type { Assessment } from '../../types/medical-record';

type Props = {
    assessment: Assessment;
};

export function AddendumDialog({ assessment }: Props) {
    const { t } = useTranslation('medicalRecord');
    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        reason: '',
        content: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('medical-record.assessments.addenda.store', assessment.id), {
            onSuccess: () => {
                reset();
                setOpen(false);
            },
        });
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button size="sm" variant="outline">
                    <Plus className="mr-1.5 size-3.5" />
                    {t('encounter.addendum.trigger')}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <DialogHeader>
                        <DialogTitle>
                            {t('encounter.addendum.title')}
                        </DialogTitle>
                        <DialogDescription>
                            {t('encounter.addendum.description')}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-3">
                        <div className="space-y-1.5">
                            <Label htmlFor="reason">
                                {t('encounter.addendum.reasonLabel')}
                            </Label>
                            <Input
                                id="reason"
                                placeholder={t(
                                    'encounter.addendum.reasonPlaceholder',
                                )}
                                value={data.reason}
                                onChange={(e) =>
                                    setData('reason', e.target.value)
                                }
                            />
                            {errors.reason && (
                                <p className="text-xs text-destructive">
                                    {errors.reason}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <Label htmlFor="content">
                                {t('encounter.addendum.contentLabel')}
                            </Label>
                            <Textarea
                                id="content"
                                rows={4}
                                placeholder={t(
                                    'encounter.addendum.contentPlaceholder',
                                )}
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                            />
                            {errors.content && (
                                <p className="text-xs text-destructive">
                                    {errors.content}
                                </p>
                            )}
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setOpen(false)}
                            disabled={processing}
                        >
                            {t('encounter.addendum.cancel')}
                        </Button>
                        <Button type="submit" disabled={processing}>
                            {processing
                                ? t('encounter.addendum.submitting')
                                : t('encounter.addendum.submit')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
