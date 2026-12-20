import { Link } from '@inertiajs/react';
import { Loader2, Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';

import { useProductForm } from '../../hooks/use-product-form';
import type { ProductCategory, ProductTypeOption } from '../../types/product';
import { ProductBasicInfoSection } from './product-basic-info-section';
import { ProductCreateHeader } from './product-create-header';
import { ProductDescriptionSection } from './product-description-section';
import { ProductPreviewCard } from './product-preview-card';
import { ProductSpecificationSection } from './product-specification-section';

type Props = {
    categories: ProductCategory[];
    productTypes: ProductTypeOption[];
};

export function ProductCreateForm({ categories, productTypes }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const {
        data,
        setData,
        errors,
        processing,
        isDrug,
        imagePreview,
        fileInputRef,
        handleImageChange,
        handleRemoveImage,
        handleTypeChange,
        submit,
    } = useProductForm();

    return (
        <form onSubmit={submit} className="w-full space-y-5">
            <ProductCreateHeader processing={processing} />

            <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_360px]">
                <div className="min-w-0 space-y-4">
                    <ProductBasicInfoSection
                        data={data}
                        setData={setData}
                        errors={errors}
                        categories={categories}
                        productTypes={productTypes}
                        onTypeChange={handleTypeChange}
                    />

                    {isDrug && (
                        <ProductSpecificationSection
                            data={data}
                            setData={setData}
                            errors={errors}
                        />
                    )}

                    <ProductDescriptionSection
                        data={data}
                        setData={setData}
                        errors={errors}
                    />
                </div>

                <aside className="w-full min-w-0 lg:sticky lg:top-4 lg:self-start">
                    <ProductPreviewCard
                        data={data}
                        setData={setData}
                        errors={errors}
                        categories={categories}
                        imagePreview={imagePreview}
                        fileInputRef={fileInputRef}
                        onImageChange={handleImageChange}
                        onRemoveImage={handleRemoveImage}
                    />
                </aside>
            </div>

            <div className="flex flex-col-reverse gap-3 rounded-2xl border border-border bg-card p-3 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:px-4">
                <p className="text-xs leading-relaxed text-muted-foreground">
                    {t('products.create.saveHint')}
                </p>
                <div className="flex items-center justify-end gap-2">
                    <Button
                        asChild
                        variant="outline"
                        className="h-8 bg-background text-xs"
                    >
                        <Link href={route('master-data.products.index')}>
                            {t('actions.cancel', { ns: 'common' })}
                        </Link>
                    </Button>
                    <Button
                        type="submit"
                        disabled={processing}
                        className="h-8 gap-1.5 text-xs"
                    >
                        {processing ? (
                            <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                            <Save className="size-3.5" />
                        )}
                        {processing
                            ? t('actions.saving', { ns: 'common' })
                            : t('products.create.save')}
                    </Button>
                </div>
            </div>
        </form>
    );
}
