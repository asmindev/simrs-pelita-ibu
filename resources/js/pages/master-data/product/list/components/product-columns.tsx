import type { TFunction } from 'i18next';
import { Package } from 'lucide-react';

import type { DataTableColumn } from '@/shared/components/data-table';
import { formatCurrency } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge';

import type { Product } from '../../types/product';

type CreateProductColumnsOptions = {
    t: TFunction<['masterData', 'common']>;
};

export function createProductColumns({
    t,
}: CreateProductColumnsOptions): DataTableColumn<Product>[] {
    return [
        {
            key: 'code',
            header: t('products.columns.code'),
            render: (product) => (
                <span className="font-mono text-xs font-medium tabular-nums">
                    {product.code}
                </span>
            ),
        },
        {
            key: 'name',
            header: t('products.columns.name'),
            render: (product) => (
                <div className="flex items-center gap-2.5">
                    {product.image_url ? (
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="size-9 shrink-0 rounded-md border border-border object-cover"
                        />
                    ) : (
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-border/80 bg-primary/10 text-primary">
                            <Package className="size-4" />
                        </div>
                    )}
                    <span className="font-medium text-foreground">
                        {product.name}
                    </span>
                </div>
            ),
        },
        {
            key: 'product_type',
            header: t('products.columns.type'),
            render: (product) => (
                <Badge
                    variant={
                        product.product_type === 'drug'
                            ? 'default'
                            : 'secondary'
                    }
                    className="text-[11px]"
                >
                    {t(`enums.productType.${product.product_type}`, {
                        ns: 'common',
                        defaultValue: product.product_type,
                    })}
                </Badge>
            ),
        },
        {
            key: 'category',
            header: t('products.columns.category'),
            render: (product) => (
                <Badge variant="outline">{product.category?.name ?? '-'}</Badge>
            ),
        },
        {
            key: 'spec',
            header: t('products.columns.spec'),
            render: (product) => (
                <span className="text-sm text-muted-foreground">
                    {product.product_type === 'drug' &&
                    (product.form || product.strength)
                        ? [product.form, product.strength]
                              .filter(Boolean)
                              .join(' · ')
                        : product.description || product.unit_of_measure}
                </span>
            ),
        },
        {
            key: 'price',
            header: t('products.columns.price'),
            className: 'text-right',
            render: (product) => (
                <span className="font-medium tabular-nums">
                    {formatCurrency(product.price)}
                </span>
            ),
        },
        {
            key: 'manufacturer',
            header: t('products.columns.manufacturer'),
            render: (product) => (
                <span className="text-sm text-muted-foreground">
                    {product.manufacturer || '-'}
                </span>
            ),
        },
        {
            key: 'is_active',
            header: t('products.columns.status'),
            render: (product) => (
                <Badge variant={product.is_active ? 'default' : 'outline'}>
                    {product.is_active
                        ? t('status.active', { ns: 'common' })
                        : t('status.inactive', { ns: 'common' })}
                </Badge>
            ),
        },
    ];
}
