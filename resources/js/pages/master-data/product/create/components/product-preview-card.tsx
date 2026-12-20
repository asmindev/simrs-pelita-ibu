import type { InertiaFormProps } from '@inertiajs/react';
import { ImagePlus, Package, Trash2, Upload } from 'lucide-react';
import type { ChangeEvent, RefObject } from 'react';
import { useTranslation } from 'react-i18next';

import { formatCurrency } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Label } from '@/shared/ui/label';
import { Switch } from '@/shared/ui/switch';

import type { ProductCategory, ProductInput } from '../../types/product';

type Props = {
    data: ProductInput;
    setData: InertiaFormProps<ProductInput>['setData'];
    errors: Partial<Record<keyof ProductInput, string>>;
    categories: ProductCategory[];
    imagePreview: string | null;
    fileInputRef: RefObject<HTMLInputElement | null>;
    onImageChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onRemoveImage: () => void;
};

export function ProductPreviewCard({
    data,
    setData,
    errors,
    categories,
    imagePreview,
    fileInputRef,
    onImageChange,
    onRemoveImage,
}: Props) {
    const { t } = useTranslation(['masterData', 'common']);

    const selectedCategory =
        data.product_category_id !== ''
            ? categories.find(
                  (category) => category.id === data.product_category_id,
              )
            : undefined;

    return (
        <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
            <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Package className="size-3.5" />
                    </div>
                    <h2 className="text-sm font-semibold tracking-tight text-foreground">
                        {t('products.create.preview.title')}
                    </h2>
                </div>
                <Badge variant="outline" className="text-[10px]">
                    {t('products.create.preview.badge')}
                </Badge>
            </div>

            <div className="space-y-4 p-4">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-dashed border-border bg-muted/30">
                    {imagePreview ? (
                        <img
                            src={imagePreview}
                            alt={data.name || t('products.form.previewAlt')}
                            className="size-full object-cover"
                        />
                    ) : (
                        <div className="flex size-full flex-col items-center justify-center gap-2 p-4 text-center text-muted-foreground">
                            <div className="flex size-11 items-center justify-center rounded-2xl border border-border bg-background shadow-xs">
                                <ImagePlus className="size-5" />
                            </div>
                            <div>
                                <p className="text-xs font-medium text-foreground">
                                    {t('products.create.preview.emptyImage')}
                                </p>
                                <p className="mt-0.5 text-[10px]">
                                    {t('products.form.imageHint')}
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                <input
                    ref={fileInputRef}
                    id="product-image"
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={onImageChange}
                    className="hidden"
                    aria-label={t('products.form.imageLabel')}
                />

                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => fileInputRef.current?.click()}
                        className="h-8 flex-1 gap-1.5 bg-background text-xs"
                    >
                        <Upload className="size-3.5" />
                        {imagePreview
                            ? t('products.form.changeImage')
                            : t('products.form.chooseImage')}
                    </Button>
                    {imagePreview && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={onRemoveImage}
                            className="h-8 gap-1.5 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                            <Trash2 className="size-3.5" />
                            {t('products.create.preview.removeImage')}
                        </Button>
                    )}
                </div>

                {errors.image && (
                    <p className="text-xs text-destructive">{errors.image}</p>
                )}

                <div className="space-y-2 border-t border-border pt-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                        <Badge
                            variant={
                                data.product_type === 'drug'
                                    ? 'default'
                                    : 'secondary'
                            }
                            className="text-[10px]"
                        >
                            {t(`enums.productType.${data.product_type}`, {
                                ns: 'common',
                                defaultValue: data.product_type,
                            })}
                        </Badge>
                        <Badge
                            variant={data.is_active ? 'outline' : 'secondary'}
                            className="text-[10px]"
                        >
                            {data.is_active
                                ? t('products.create.preview.active')
                                : t('products.create.preview.inactive')}
                        </Badge>
                    </div>

                    <p
                        className={
                            data.name
                                ? 'text-base leading-snug font-semibold tracking-tight text-foreground'
                                : 'text-sm leading-snug font-medium text-muted-foreground italic'
                        }
                    >
                        {data.name || t('products.create.preview.emptyName')}
                    </p>

                    <p className="font-mono text-[11px] tracking-wide text-muted-foreground">
                        {data.code || t('products.create.preview.emptyCode')}
                    </p>
                </div>

                <dl className="grid grid-cols-2 gap-3 border-t border-border pt-3">
                    <div className="min-w-0">
                        <dt className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                            {t('products.create.preview.categoryLabel')}
                        </dt>
                        <dd
                            className={
                                selectedCategory
                                    ? 'mt-0.5 truncate text-xs font-medium text-foreground'
                                    : 'mt-0.5 truncate text-xs text-muted-foreground italic'
                            }
                        >
                            {selectedCategory?.name ??
                                t('products.create.preview.noCategory')}
                        </dd>
                    </div>

                    <div className="min-w-0">
                        <dt className="text-[10px] font-medium tracking-wider text-muted-foreground uppercase">
                            {t('products.create.preview.priceLabel')}
                        </dt>
                        <dd className="mt-0.5 text-xs font-semibold text-foreground tabular-nums">
                            {formatCurrency(data.price === '' ? 0 : data.price)}
                        </dd>
                    </div>
                </dl>

                <div className="flex items-start justify-between gap-3 rounded-xl border border-border bg-muted/30 p-3">
                    <div className="min-w-0">
                        <Label
                            htmlFor="is_active"
                            className="text-xs font-semibold"
                        >
                            {t('products.create.preview.statusLabel')}
                        </Label>
                        <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                            {t('products.create.preview.statusHint')}
                        </p>
                    </div>
                    <Switch
                        id="is_active"
                        checked={data.is_active}
                        onCheckedChange={(checked) =>
                            setData('is_active', checked === true)
                        }
                    />
                </div>
            </div>
        </section>
    );
}
