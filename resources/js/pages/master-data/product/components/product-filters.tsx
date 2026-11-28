import { router } from '@inertiajs/react';
import { Package, Search } from 'lucide-react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { FilterPopover } from '@/shared/components/filter-popover';
import { TableToolbar } from '@/shared/components/table-toolbar';
import { route } from '@/shared/lib/route';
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

import type {
    ProductCategory,
    ProductFilters as Filters,
    ProductTypeOption,
} from '../types/product';

type Props = {
    filters: Filters;
    categories: ProductCategory[];
    productTypes: ProductTypeOption[];
    current: number;
    total: number;
    actions?: ReactNode;
};

export function ProductFilters({
    filters,
    categories,
    productTypes,
    current,
    total,
    actions,
}: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const [search, setSearch] = useState(filters.search ?? '');
    const [productType, setProductType] = useState(
        filters.product_type || 'all',
    );
    const [categoryId, setCategoryId] = useState(filters.category_id || 'all');
    const [status, setStatus] = useState(filters.status || 'all');

    const activeFilterCount =
        (productType !== 'all' ? 1 : 0) +
        (categoryId !== 'all' ? 1 : 0) +
        (status !== 'all' ? 1 : 0);

    function executeFilter(nextParams?: {
        search?: string;
        productType?: string;
        categoryId?: string;
        status?: string;
    }) {
        const s = nextParams?.search !== undefined ? nextParams.search : search;
        const pt =
            nextParams?.productType !== undefined
                ? nextParams.productType
                : productType;
        const c =
            nextParams?.categoryId !== undefined
                ? nextParams.categoryId
                : categoryId;
        const st =
            nextParams?.status !== undefined ? nextParams.status : status;

        router.get(
            route('master-data.products.index'),
            {
                search: s || undefined,
                product_type: pt === 'all' ? undefined : pt,
                category_id: c === 'all' ? undefined : c,
                status: st === 'all' ? undefined : st,
            },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        executeFilter();
    }

    function applyPopoverFilter() {
        executeFilter();
    }

    function resetPopoverFilters() {
        setProductType('all');
        setCategoryId('all');
        setStatus('all');
        executeFilter({ productType: 'all', categoryId: 'all', status: 'all' });
    }

    return (
        <TableToolbar
            title={t('products.title')}
            description={t('products.description')}
            icon={Package}
            current={current}
            total={total}
            actions={actions}
        >
            <form
                onSubmit={submit}
                className="flex w-full flex-wrap items-center gap-2 sm:w-auto"
            >
                <div className="relative min-w-48 flex-1 sm:w-64 sm:flex-none">
                    <Search className="absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        id="product-search"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder={t('products.searchPlaceholder')}
                        className="h-8 bg-background pl-8 text-xs"
                        aria-label={t('products.searchAria')}
                    />
                </div>

                <Button
                    type="submit"
                    size="sm"
                    className="h-8 shrink-0 text-xs"
                >
                    {t('actions.search', { ns: 'common' })}
                </Button>

                <FilterPopover
                    title={t('products.filterTitle')}
                    activeCount={activeFilterCount}
                    onApply={applyPopoverFilter}
                    onReset={resetPopoverFilters}
                >
                    <div className="space-y-3">
                        <div className="space-y-1.5">
                            <Label
                                htmlFor="product-type-filter"
                                className="text-xs font-medium"
                            >
                                {t('products.typeLabel')}
                            </Label>
                            <Select
                                value={productType}
                                onValueChange={setProductType}
                            >
                                <SelectTrigger
                                    id="product-type-filter"
                                    className="h-8 bg-background text-xs"
                                    aria-label={t('products.typeAria')}
                                >
                                    <SelectValue
                                        placeholder={t('status.allTypes', {
                                            ns: 'common',
                                        })}
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        {t('products.allProductTypes')}
                                    </SelectItem>
                                    {productTypes.map((type) => (
                                        <SelectItem
                                            key={type.value}
                                            value={type.value}
                                        >
                                            {t(
                                                `enums.productType.${type.value}`,
                                                {
                                                    ns: 'common',
                                                    defaultValue: type.label,
                                                },
                                            )}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-1.5">
                            <Label
                                htmlFor="product-category"
                                className="text-xs font-medium"
                            >
                                {t('products.categoryLabel')}
                            </Label>
                            <Select
                                value={categoryId}
                                onValueChange={setCategoryId}
                            >
                                <SelectTrigger
                                    id="product-category"
                                    className="h-8 bg-background text-xs"
                                    aria-label={t('products.categoryAria')}
                                >
                                    <SelectValue
                                        placeholder={t('status.allCategories', {
                                            ns: 'common',
                                        })}
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        {t('status.allCategories', {
                                            ns: 'common',
                                        })}
                                    </SelectItem>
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
                        </div>

                        <div className="space-y-1.5">
                            <Label
                                htmlFor="product-status"
                                className="text-xs font-medium"
                            >
                                {t('products.statusLabel')}
                            </Label>
                            <Select value={status} onValueChange={setStatus}>
                                <SelectTrigger
                                    id="product-status"
                                    className="h-8 bg-background text-xs"
                                    aria-label={t('products.statusAria')}
                                >
                                    <SelectValue
                                        placeholder={t('status.allStatus', {
                                            ns: 'common',
                                        })}
                                    />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">
                                        {t('status.allStatus', {
                                            ns: 'common',
                                        })}
                                    </SelectItem>
                                    <SelectItem value="active">
                                        {t('status.active', { ns: 'common' })}
                                    </SelectItem>
                                    <SelectItem value="inactive">
                                        {t('status.inactive', { ns: 'common' })}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </FilterPopover>
            </form>
        </TableToolbar>
    );
}
