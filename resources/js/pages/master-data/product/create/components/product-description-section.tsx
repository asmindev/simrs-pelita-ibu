import type { InertiaFormProps } from '@inertiajs/react';
import { FileText } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/components/form-field';
import { Textarea } from '@/shared/ui/textarea';

import type { ProductInput } from '../../types/product';
import { ProductCreateSection } from './product-create-section';

type Props = {
    data: ProductInput;
    setData: InertiaFormProps<ProductInput>['setData'];
    errors: Partial<Record<keyof ProductInput, string>>;
};

export function ProductDescriptionSection({ data, setData, errors }: Props) {
    const { t } = useTranslation('masterData');

    return (
        <ProductCreateSection
            icon={FileText}
            title={t('products.create.section.descriptionTitle')}
            description={t('products.create.section.descriptionDescription')}
        >
            <FormField
                label={t('products.form.descriptionLabel')}
                htmlFor="description"
                error={errors.description}
            >
                <Textarea
                    id="description"
                    value={data.description}
                    onChange={(event) =>
                        setData('description', event.target.value)
                    }
                    placeholder={t('products.form.descriptionPlaceholder')}
                    rows={4}
                    maxLength={1000}
                    className="min-h-28 bg-background text-sm leading-relaxed"
                />
                <p className="text-right text-[11px] text-muted-foreground tabular-nums">
                    {data.description.length}/1000
                </p>
            </FormField>
        </ProductCreateSection>
    );
}
