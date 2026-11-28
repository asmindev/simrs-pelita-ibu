import { AlertTriangle, Plus, Trash2 } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { Combobox, type ComboboxOption } from '@/shared/components/combobox';
import { formatCurrency } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';

export type PrescribableDrug = {
    id: number;
    code: string;
    name: string;
    form: string | null;
    strength: string | null;
    unit_of_measure: string;
    price: number;
    available_stock: number;
};

export type PrescriptionDraftItem = {
    product_id: string;
    dosage: string;
    frequency: string;
    route: string;
    duration_days: string;
    quantity: string;
    instructions: string;
};

export function createEmptyPrescriptionItem(): PrescriptionDraftItem {
    return {
        product_id: '',
        dosage: '',
        frequency: '',
        route: 'Oral',
        duration_days: '',
        quantity: '1',
        instructions: '',
    };
}

const ROUTE_OPTIONS = [
    'Oral',
    'IV',
    'IM',
    'SC',
    'Topikal',
    'Inhalasi',
    'Sublingual',
    'Tetes Mata',
    'Tetes Telinga',
    'Rektal',
] as const;

const FREQUENCY_PRESET_KEYS = [
    'afterMeal3x1',
    'afterMeal2x1',
    'afterMeal1x1',
    'beforeMeal3x1',
    'asNeeded',
] as const;

type Props = {
    drugs: PrescribableDrug[];
    items: PrescriptionDraftItem[];
    onChange: (items: PrescriptionDraftItem[]) => void;
    errors?: Record<string, string | undefined>;
    modal?: boolean;
};

export function PrescriptionItemsEditor({
    drugs,
    items,
    onChange,
    errors = {},
    modal = false,
}: Props) {
    const { t } = useTranslation('common');

    const drugMap = useMemo(
        () => new Map(drugs.map((drug) => [String(drug.id), drug])),
        [drugs],
    );

    const drugOptions: ComboboxOption[] = useMemo(
        () =>
            drugs.map((drug) => {
                const nameParts = [drug.name, drug.strength]
                    .filter(Boolean)
                    .join(' ');
                const label = drug.form
                    ? `${nameParts} (${drug.form})`
                    : nameParts;

                return {
                    value: String(drug.id),
                    label,
                    badge: drug.code,
                    description: t('prescriptionEditor.fefoStockDescription', {
                        stock: drug.available_stock,
                        unit: drug.unit_of_measure,
                        price: formatCurrency(drug.price),
                    }),
                };
            }),
        [drugs, t],
    );

    function updateItem(index: number, patch: Partial<PrescriptionDraftItem>) {
        const next = items.map((item, idx) =>
            idx === index ? { ...item, ...patch } : item,
        );
        onChange(next);
    }

    function handleDrugChange(index: number, productId: string) {
        const drug = drugMap.get(productId);
        const current = items[index];
        const nextDosage =
            current.dosage.trim() === '' && drug
                ? (drug.strength ?? `1 ${drug.unit_of_measure}`)
                : current.dosage;

        updateItem(index, {
            product_id: productId,
            dosage: nextDosage,
        });
    }

    function addItem() {
        onChange([...items, createEmptyPrescriptionItem()]);
    }

    function removeItem(index: number) {
        if (items.length <= 1) return;
        onChange(items.filter((_, idx) => idx !== index));
    }

    return (
        <div className="space-y-3">
            {items.map((item, index) => {
                const selectedDrug = item.product_id
                    ? drugMap.get(item.product_id)
                    : undefined;
                const requestedQty = Number(item.quantity || 0);
                const isOverStock =
                    Boolean(selectedDrug) &&
                    requestedQty > (selectedDrug?.available_stock ?? 0);

                const productErr = errors[`items.${index}.product_id`];
                const dosageErr = errors[`items.${index}.dosage`];
                const frequencyErr = errors[`items.${index}.frequency`];
                const quantityErr = errors[`items.${index}.quantity`];

                return (
                    <div
                        key={index}
                        className="space-y-3 rounded-lg border border-border bg-muted/20 p-3"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <Badge
                                    variant="secondary"
                                    className="font-mono text-[10px]"
                                >
                                    {t('prescriptionEditor.itemLabel', {
                                        number: index + 1,
                                    })}
                                </Badge>
                                {selectedDrug && (
                                    <span className="text-[11px] text-muted-foreground tabular-nums">
                                        {t(
                                            'prescriptionEditor.availableStockLabel',
                                        )}{' '}
                                        <span
                                            className={
                                                selectedDrug.available_stock > 0
                                                    ? 'font-medium text-foreground'
                                                    : 'font-medium text-destructive'
                                            }
                                        >
                                            {selectedDrug.available_stock}{' '}
                                            {selectedDrug.unit_of_measure}
                                        </span>
                                        {' · '}
                                        {formatCurrency(selectedDrug.price)}/
                                        {selectedDrug.unit_of_measure}
                                    </span>
                                )}
                            </div>

                            <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                onClick={() => removeItem(index)}
                                disabled={items.length <= 1}
                                title={t(
                                    'prescriptionEditor.removeItemTooltip',
                                )}
                                className="text-muted-foreground hover:text-destructive"
                            >
                                <Trash2 className="size-3.5" />
                            </Button>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-12">
                            <div className="space-y-1.5 sm:col-span-6">
                                <Label htmlFor={`rx-product-${index}`}>
                                    {t('prescriptionEditor.drugLabel')}{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Combobox
                                    id={`rx-product-${index}`}
                                    modal={modal}
                                    options={drugOptions}
                                    value={item.product_id}
                                    onValueChange={(val) =>
                                        handleDrugChange(index, val)
                                    }
                                    placeholder={t(
                                        'prescriptionEditor.drugPlaceholder',
                                    )}
                                    searchPlaceholder={t(
                                        'prescriptionEditor.drugSearchPlaceholder',
                                    )}
                                    emptyText={t(
                                        'prescriptionEditor.drugEmpty',
                                    )}
                                />
                                {productErr && (
                                    <p className="text-xs text-destructive">
                                        {productErr}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-3">
                                <Label htmlFor={`rx-dosage-${index}`}>
                                    {t('prescriptionEditor.dosageLabel')}{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id={`rx-dosage-${index}`}
                                    value={item.dosage}
                                    onChange={(e) =>
                                        updateItem(index, {
                                            dosage: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'prescriptionEditor.dosagePlaceholder',
                                    )}
                                    className="h-9 bg-background text-xs"
                                />
                                {dosageErr && (
                                    <p className="text-xs text-destructive">
                                        {dosageErr}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-3">
                                <Label htmlFor={`rx-qty-${index}`}>
                                    {t('prescriptionEditor.quantityLabel')}{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <div className="relative">
                                    <Input
                                        id={`rx-qty-${index}`}
                                        type="number"
                                        min={1}
                                        value={item.quantity}
                                        onChange={(e) =>
                                            updateItem(index, {
                                                quantity: e.target.value,
                                            })
                                        }
                                        className="h-9 bg-background pr-14 text-xs tabular-nums"
                                    />
                                    {selectedDrug && (
                                        <span className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 text-[11px] text-muted-foreground">
                                            {selectedDrug.unit_of_measure}
                                        </span>
                                    )}
                                </div>
                                {quantityErr && (
                                    <p className="text-xs text-destructive">
                                        {quantityErr}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-12">
                            <div className="space-y-1.5 sm:col-span-5">
                                <Label htmlFor={`rx-freq-${index}`}>
                                    {t('prescriptionEditor.frequencyLabel')}{' '}
                                    <span className="text-destructive">*</span>
                                </Label>
                                <Input
                                    id={`rx-freq-${index}`}
                                    value={item.frequency}
                                    onChange={(e) =>
                                        updateItem(index, {
                                            frequency: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'prescriptionEditor.frequencyPlaceholder',
                                    )}
                                    className="h-9 bg-background text-xs"
                                />
                                <div className="flex flex-wrap gap-1 pt-0.5">
                                    {FREQUENCY_PRESET_KEYS.map((presetKey) => {
                                        const presetLabel = t(
                                            `prescriptionEditor.frequencyPresets.${presetKey}`,
                                        );

                                        return (
                                            <button
                                                key={presetKey}
                                                type="button"
                                                onClick={() =>
                                                    updateItem(index, {
                                                        frequency: presetLabel,
                                                    })
                                                }
                                                className="rounded border border-border bg-background px-1.5 py-0.5 text-[10px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                                            >
                                                {presetLabel}
                                            </button>
                                        );
                                    })}
                                </div>
                                {frequencyErr && (
                                    <p className="text-xs text-destructive">
                                        {frequencyErr}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1.5 sm:col-span-3">
                                <Label htmlFor={`rx-route-${index}`}>
                                    {t('prescriptionEditor.routeLabel')}
                                </Label>
                                <Select
                                    value={item.route}
                                    onValueChange={(val) =>
                                        updateItem(index, { route: val })
                                    }
                                >
                                    <SelectTrigger
                                        id={`rx-route-${index}`}
                                        className="h-9 w-full bg-background text-xs"
                                    >
                                        <SelectValue
                                            placeholder={t(
                                                'prescriptionEditor.routePlaceholder',
                                            )}
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {ROUTE_OPTIONS.map((routeOpt) => (
                                            <SelectItem
                                                key={routeOpt}
                                                value={routeOpt}
                                            >
                                                {t(
                                                    `prescriptionEditor.routes.${routeOpt}`,
                                                )}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor={`rx-days-${index}`}>
                                    {t('prescriptionEditor.durationLabel')}
                                </Label>
                                <Input
                                    id={`rx-days-${index}`}
                                    type="number"
                                    min={1}
                                    value={item.duration_days}
                                    onChange={(e) =>
                                        updateItem(index, {
                                            duration_days: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'prescriptionEditor.durationPlaceholder',
                                    )}
                                    className="h-9 bg-background text-xs tabular-nums"
                                />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                                <Label htmlFor={`rx-inst-${index}`}>
                                    {t('prescriptionEditor.instructionsLabel')}
                                </Label>
                                <Input
                                    id={`rx-inst-${index}`}
                                    value={item.instructions}
                                    onChange={(e) =>
                                        updateItem(index, {
                                            instructions: e.target.value,
                                        })
                                    }
                                    placeholder={t(
                                        'prescriptionEditor.instructionsPlaceholder',
                                    )}
                                    className="h-9 bg-background text-xs"
                                />
                            </div>
                        </div>

                        {isOverStock && selectedDrug && (
                            <div className="flex items-center gap-1.5 rounded-md border border-destructive/40 bg-destructive/10 px-2.5 py-1.5 text-[11px] text-destructive">
                                <AlertTriangle className="size-3.5 shrink-0" />
                                <span>
                                    {t('prescriptionEditor.stockShortage', {
                                        requested: requestedQty,
                                        available: selectedDrug.available_stock,
                                        unit: selectedDrug.unit_of_measure,
                                    })}
                                </span>
                            </div>
                        )}
                    </div>
                );
            })}

            {errors.items && (
                <p className="text-xs text-destructive">{errors.items}</p>
            )}

            <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addItem}
                className="h-8 gap-1.5 text-xs"
            >
                <Plus className="size-3.5" />
                {t('prescriptionEditor.addDrug')}
            </Button>
        </div>
    );
}
