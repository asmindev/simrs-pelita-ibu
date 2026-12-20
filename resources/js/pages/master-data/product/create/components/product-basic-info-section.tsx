import type { InertiaFormProps } from '@inertiajs/react';
import { cn } from 'cn';
import {
    Boxes,
    Check,
    ClipboardList,
    FlaskConical,
    Pill,
    Syringe,
    type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/components/form-field';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';

import { ProductCategoryDialog } from '../../components/product-category-dialog';
import {
    commonProductUnits,
    type ProductCategory,
    type ProductInput,
    type ProductType,
    type ProductTypeOption,
} from '../../types/product';
import { ProductCreateSection } from './product-create-section';

const productTypeIcons: Record<ProductType, LucideIcon> = {
    drug: Pill,
    medical_supply: Syringe,
    reagent: FlaskConical,
    general: Boxes,
};

type Props = {
    data: ProductInput;
    setData: InertiaFormProps<ProductInput>['setData'];
    errors: Partial<Record<keyof ProductInput, string>>;
    categories: ProductCategory[];
    productTypes: ProductTypeOption[];
    onTypeChange: (value: string) => void;
};

export function ProductBasicInfoSection({
    data,
    setData,
    errors,
    categories,
    productTypes,
    onTypeChange,
}: Props) {
    const { t } = useTranslation(['masterData', 'common']);

    const typeDescriptions: Record<ProductType, string> = {
        drug: t('products.create.typePicker.descriptions.drug'),
        medical_supply: t(
            'products.create.typePicker.descriptions.medical_supply',
        ),
        reagent: t('products.create.typePicker.descriptions.reagent'),
        general: t('products.create.typePicker.descriptions.general'),
    };

    return (
        <ProductCreateSection
            icon={ClipboardList}
            title={t('products.create.section.basicTitle')}
            description={t('products.create.section.basicDescription')}
        >
            <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-[minmax(0,190px)_minmax(0,1fr)]">
                    <FormField
                        label={t('products.form.codeLabel')}
                        htmlFor="code"
                        error={errors.code}
                        hint={t('products.form.codeHint')}
                    >
                        <Input
                            id="code"
                            value={data.code}
                            onChange={(event) =>
                                setData(
                                    'code',
                                    event.target.value.toUpperCase(),
                                )
                            }
                            placeholder={t('products.form.codePlaceholder')}
                            maxLength={50}
                            autoFocus
                            className="h-9 bg-background font-mono tracking-wide uppercase"
                        />
                    </FormField>

                    <FormField
                        label={t('products.form.nameLabel')}
                        htmlFor="name"
                        error={errors.name}
                    >
                        <Input
                            id="name"
                            value={data.name}
                            onChange={(event) =>
                                setData('name', event.target.value)
                            }
                            placeholder={t('products.form.namePlaceholder')}
                            maxLength={255}
                            className="h-9 bg-background"
                        />
                    </FormField>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                        label={t('products.form.uomLabel')}
                        htmlFor="unit_of_measure"
                        error={errors.unit_of_measure}
                    >
                        <Input
                            id="unit_of_measure"
                            list="product-units"
                            value={data.unit_of_measure}
                            onChange={(event) =>
                                setData('unit_of_measure', event.target.value)
                            }
                            placeholder={t('products.form.uomPlaceholder')}
                            className="h-9 bg-background"
                        />
                        <datalist id="product-units">
                            {commonProductUnits.map((item) => (
                                <option key={item} value={item} />
                            ))}
                        </datalist>
                    </FormField>

                    <FormField
                        label={t('products.form.priceLabel')}
                        htmlFor="price"
                        error={errors.price}
                    >
                        <div className="relative">
                            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-xs font-medium text-muted-foreground">
                                Rp
                            </span>
                            <Input
                                id="price"
                                type="number"
                                min={0}
                                step={1}
                                value={data.price}
                                onChange={(event) =>
                                    setData(
                                        'price',
                                        event.target.value === ''
                                            ? ''
                                            : Number(event.target.value),
                                    )
                                }
                                placeholder="0"
                                className="h-9 bg-background pl-9 tabular-nums"
                            />
                        </div>
                    </FormField>
                </div>

                <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <Label id="product-type-label">
                            {t('products.form.typeLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <span className="text-[11px] text-muted-foreground">
                            {t('products.create.typePicker.hint')}
                        </span>
                    </div>

                    <div
                        role="group"
                        aria-labelledby="product-type-label"
                        className="grid gap-2 sm:grid-cols-2"
                    >
                        {productTypes.map((type) => {
                            const Icon = productTypeIcons[type.value];
                            const isSelected = data.product_type === type.value;

                            return (
                                <button
                                    key={type.value}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => onTypeChange(type.value)}
                                    className={cn(
                                        'group flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-all outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
                                        isSelected
                                            ? 'border-primary/60 bg-primary/5 shadow-xs ring-1 ring-primary/20'
                                            : 'border-border bg-background hover:border-primary/30 hover:bg-muted/40',
                                    )}
                                >
                                    <span
                                        className={cn(
                                            'flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors',
                                            isSelected
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-muted text-muted-foreground group-hover:text-foreground',
                                        )}
                                    >
                                        <Icon className="size-4" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-xs font-semibold text-foreground">
                                            {t(
                                                `enums.productType.${type.value}`,
                                                {
                                                    ns: 'common',
                                                    defaultValue: type.label,
                                                },
                                            )}
                                        </span>
                                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                                            {typeDescriptions[type.value]}
                                        </span>
                                    </span>
                                    {isSelected && (
                                        <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                                            <Check
                                                className="size-2.5"
                                                strokeWidth={3}
                                            />
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>

                    {errors.product_type && (
                        <p className="text-xs text-destructive">
                            {errors.product_type}
                        </p>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                        <div className="flex h-8 items-center justify-between gap-2">
                            <Label htmlFor="category">
                                {t('products.form.categoryLabel')}{' '}
                                <span className="text-destructive">*</span>
                            </Label>
                            <ProductCategoryDialog categories={categories} />
                        </div>

                        <Select
                            value={
                                data.product_category_id
                                    ? String(data.product_category_id)
                                    : ''
                            }
                            onValueChange={(value) =>
                                setData('product_category_id', Number(value))
                            }
                        >
                            <SelectTrigger
                                id="category"
                                className="h-9 w-full bg-background"
                            >
                                <SelectValue
                                    placeholder={t(
                                        'products.form.categoryPlaceholder',
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map((category) => (
                                    <SelectItem
                                        key={category.id}
                                        value={String(category.id)}
                                    >
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        {errors.product_category_id && (
                            <p className="text-xs text-destructive">
                                {errors.product_category_id}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex h-8 items-center">
                            <Label htmlFor="manufacturer">
                                {t('products.form.manufacturerLabel')}
                            </Label>
                        </div>
                        <Input
                            id="manufacturer"
                            value={data.manufacturer}
                            onChange={(event) =>
                                setData('manufacturer', event.target.value)
                            }
                            placeholder={t(
                                'products.form.manufacturerPlaceholder',
                            )}
                            className="h-9 bg-background"
                        />
                        {errors.manufacturer && (
                            <p className="text-xs text-destructive">
                                {errors.manufacturer}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </ProductCreateSection>
    );
}
