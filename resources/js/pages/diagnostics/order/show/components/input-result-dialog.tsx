import { useForm } from '@inertiajs/react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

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

import type {
    DiagnosticOrder,
    DiagnosticOrderItem,
} from '../../../types/diagnostics';

type Props = {
    order: DiagnosticOrder;
    item?: DiagnosticOrderItem | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export function InputResultDialog({ order, item, open, onOpenChange }: Props) {
    const { t } = useTranslation('diagnostics');
    const { data, setData, post, processing, errors, reset } = useForm({
        diagnostic_order_item_id: item?.id ? String(item.id) : '',
        parameter_name: item?.test_name || '',
        result_value: '',
        reference_range: '',
        unit: '',
        is_critical: false,
        interpretation: '',
        attachment: null as File | null,
    });

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        post(route('diagnostics.orders.results.store', order.id), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>{t('show.inputDialog.title')}</DialogTitle>
                    <DialogDescription>
                        {t('show.inputDialog.description')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                    {order.items && order.items.length > 0 && !item && (
                        <div className="space-y-1">
                            <Label htmlFor="res-item-select">
                                {t('show.inputDialog.itemLabel')}
                            </Label>
                            <Select
                                value={data.diagnostic_order_item_id}
                                onValueChange={(val) => {
                                    setData('diagnostic_order_item_id', val);
                                    const selected = order.items?.find(
                                        (i) => String(i.id) === val,
                                    );
                                    if (selected) {
                                        setData(
                                            'parameter_name',
                                            selected.test_name,
                                        );
                                    }
                                }}
                            >
                                <SelectTrigger
                                    id="res-item-select"
                                    className="bg-background text-xs"
                                >
                                    <SelectValue
                                        placeholder={t(
                                            'show.inputDialog.itemPlaceholder',
                                        )}
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    {order.items.map((i) => (
                                        <SelectItem
                                            key={i.id}
                                            value={String(i.id)}
                                        >
                                            {i.test_name} (
                                            {i.status === 'completed'
                                                ? t('show.itemStatusCompleted')
                                                : i.status === 'pending'
                                                  ? t('show.itemStatusPending')
                                                  : i.status}
                                            )
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    <div className="space-y-1">
                        <Label htmlFor="param-name">
                            {t('show.inputDialog.parameterLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="param-name"
                            value={data.parameter_name}
                            onChange={(e) =>
                                setData('parameter_name', e.target.value)
                            }
                            placeholder={t(
                                'show.inputDialog.parameterPlaceholder',
                            )}
                            className="bg-background text-xs"
                            required
                        />
                        {errors.parameter_name && (
                            <p className="text-xs text-destructive">
                                {errors.parameter_name}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="result-val">
                            {t('show.inputDialog.resultLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Input
                            id="result-val"
                            value={data.result_value}
                            onChange={(e) =>
                                setData('result_value', e.target.value)
                            }
                            placeholder={t(
                                'show.inputDialog.resultPlaceholder',
                            )}
                            className="bg-background text-xs font-semibold"
                            required
                        />
                        {errors.result_value && (
                            <p className="text-xs text-destructive">
                                {errors.result_value}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <div className="space-y-1">
                            <Label htmlFor="ref-range">
                                {t('show.inputDialog.referenceRangeLabel')}
                            </Label>
                            <Input
                                id="ref-range"
                                value={data.reference_range}
                                onChange={(e) =>
                                    setData('reference_range', e.target.value)
                                }
                                placeholder={t(
                                    'show.inputDialog.referenceRangePlaceholder',
                                )}
                                className="bg-background text-xs"
                            />
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="res-unit">
                                {t('show.inputDialog.unitLabel')}
                            </Label>
                            <Input
                                id="res-unit"
                                value={data.unit}
                                onChange={(e) =>
                                    setData('unit', e.target.value)
                                }
                                placeholder={t(
                                    'show.inputDialog.unitPlaceholder',
                                )}
                                className="bg-background text-xs"
                            />
                        </div>
                    </div>

                    {/* Nilai Kritis Checkbox */}
                    <div className="flex items-center space-x-2 rounded-md border border-border bg-card p-2.5">
                        <Checkbox
                            id="is-critical"
                            checked={data.is_critical}
                            onCheckedChange={(checked) =>
                                setData('is_critical', Boolean(checked))
                            }
                        />
                        <div className="grid gap-0.5 leading-none">
                            <label
                                htmlFor="is-critical"
                                className="flex cursor-pointer items-center text-xs leading-none font-semibold text-destructive"
                            >
                                <AlertTriangle className="mr-1 size-3" />
                                {t('show.inputDialog.criticalToggleLabel')}
                            </label>
                            <p className="text-[11px] text-muted-foreground">
                                {t('show.inputDialog.criticalToggleDesc')}
                            </p>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="res-interp">
                            {t('show.inputDialog.interpretationLabel')}
                        </Label>
                        <Textarea
                            id="res-interp"
                            value={data.interpretation}
                            onChange={(e) =>
                                setData('interpretation', e.target.value)
                            }
                            placeholder={t(
                                'show.inputDialog.interpretationPlaceholder',
                            )}
                            className="resize-none bg-background text-xs"
                            rows={2}
                        />
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="res-file">
                            {t('show.inputDialog.attachmentLabel')}
                        </Label>
                        <Input
                            id="res-file"
                            type="file"
                            accept=".pdf,.jpg,.jpeg,.png"
                            onChange={(e) =>
                                setData(
                                    'attachment',
                                    e.target.files?.[0] || null,
                                )
                            }
                            className="bg-background text-xs"
                        />
                        {errors.attachment && (
                            <p className="text-xs text-destructive">
                                {errors.attachment}
                            </p>
                        )}
                    </div>

                    <DialogFooter className="gap-2 pt-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            {t('show.inputDialog.cancel')}
                        </Button>
                        <Button type="submit" disabled={processing}>
                            <CheckCircle2 className="mr-1.5 size-4" />
                            {processing
                                ? t('show.inputDialog.submitting')
                                : t('show.inputDialog.submit')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
