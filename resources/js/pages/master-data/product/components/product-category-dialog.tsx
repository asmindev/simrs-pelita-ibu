import { useForm } from '@inertiajs/react';
import { Plus, Trash2 } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Textarea } from '@/shared/ui/textarea';

import type { ProductCategory } from '../types/product';

type Props = {
    categories: ProductCategory[];
};

export function ProductCategoryDialog({ categories }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const [open, setOpen] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
    });

    const deleteForm = useForm();

    function submit(event: FormEvent) {
        event.preventDefault();
        event.stopPropagation();

        post(route('master-data.product-categories.store'), {
            preserveScroll: true,
            preserveState: true,
            onSuccess: () => {
                reset();
            },
        });
    }

    function handleDelete(category: ProductCategory) {
        if (
            !confirm(
                t('products.categoryDialog.confirmDelete', {
                    name: category.name,
                }),
            )
        ) {
            return;
        }

        deleteForm.delete(
            route('master-data.product-categories.destroy', category.id),
            {
                preserveScroll: true,
            },
        );
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button type="button" variant="outline" size="sm">
                    <Plus className="size-4" />
                    {t('products.categoryDialog.trigger')}
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {t('products.categoryDialog.title')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('products.categoryDialog.description')}
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={submit} className="space-y-3 pt-2">
                    <div className="space-y-1">
                        <Label htmlFor="category-name">
                            {t('products.categoryDialog.nameLabel')}
                        </Label>
                        <Input
                            id="category-name"
                            value={data.name}
                            onChange={(event) =>
                                setData('name', event.target.value)
                            }
                            placeholder={t(
                                'products.categoryDialog.namePlaceholder',
                            )}
                            disabled={processing}
                        />
                        {errors.name && (
                            <p className="text-xs text-destructive">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1">
                        <Label htmlFor="category-description">
                            {t('products.categoryDialog.descriptionLabel')}
                        </Label>
                        <Textarea
                            id="category-description"
                            value={data.description}
                            onChange={(event) =>
                                setData('description', event.target.value)
                            }
                            placeholder={t(
                                'products.categoryDialog.descriptionPlaceholder',
                            )}
                            rows={2}
                            disabled={processing}
                        />
                        {errors.description && (
                            <p className="text-xs text-destructive">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            size="sm"
                            disabled={processing || !data.name.trim()}
                        >
                            {processing
                                ? t('actions.saving', { ns: 'common' })
                                : t('products.categoryDialog.submit')}
                        </Button>
                    </div>
                </form>

                <div className="mt-4 border-t border-border pt-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">
                        {t('products.categoryDialog.listTitle', {
                            count: categories.length,
                        })}
                    </p>
                    <div className="mt-2 max-h-48 space-y-1 overflow-y-auto">
                        {categories.length === 0 ? (
                            <p className="py-2 text-center text-xs text-muted-foreground">
                                {t('products.categoryDialog.empty')}
                            </p>
                        ) : (
                            categories.map((category) => (
                                <div
                                    key={category.id}
                                    className="flex items-center justify-between rounded-lg border border-border/60 p-2 text-xs hover:bg-muted/40"
                                >
                                    <div>
                                        <p className="font-semibold text-foreground">
                                            {category.name}
                                        </p>
                                        {category.description && (
                                            <p className="text-[11px] text-muted-foreground">
                                                {category.description}
                                            </p>
                                        )}
                                    </div>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        onClick={() => handleDelete(category)}
                                        disabled={deleteForm.processing}
                                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                        aria-label={t(
                                            'products.categoryDialog.deleteAria',
                                            { name: category.name },
                                        )}
                                    >
                                        <Trash2 className="size-3.5" />
                                    </Button>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
