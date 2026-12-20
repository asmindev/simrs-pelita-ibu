import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

import type { ProductCategory, ProductTypeOption } from '../types/product';
import { ProductCreateForm } from './components/product-create-form';

type Props = {
    categories: ProductCategory[];
    productTypes: ProductTypeOption[];
};

export default function ProductCreate({ categories, productTypes }: Props) {
    const { t } = useTranslation('masterData');

    return (
        <>
            <Head title={t('products.createHeadTitle')} />
            <ProductCreateForm
                categories={categories}
                productTypes={productTypes}
            />
        </>
    );
}
