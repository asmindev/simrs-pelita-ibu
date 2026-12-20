import type { InertiaFormProps } from '@inertiajs/react';
import { Pill } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/components/form-field';
import { Input } from '@/shared/ui/input';

import { commonDrugForms, type ProductInput } from '../../types/product';
import { ProductCreateSection } from './product-create-section';

type Props = {
    data: ProductInput;
    setData: InertiaFormProps<ProductInput>['setData'];
    errors: Partial<Record<keyof ProductInput, string>>;
};

export function ProductSpecificationSection({ data, setData, errors }: Props) {
    const { t } = useTranslation('masterData');

    return (
        <ProductCreateSection
            icon={Pill}
            title={t('products.create.section.specificationTitle')}
            description={t('products.create.section.specificationDescription')}
        >
            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    label={t('products.form.formLabel')}
                    htmlFor="form"
                    error={errors.form}
                >
                    <Input
                        id="form"
                        list="create-drug-forms"
                        value={data.form}
                        onChange={(event) =>
                            setData('form', event.target.value)
                        }
                        placeholder={t('products.form.formPlaceholder')}
                        className="h-9 bg-background"
                    />
                    <datalist id="create-drug-forms">
                        {commonDrugForms.map((item) => (
                            <option key={item} value={item} />
                        ))}
                    </datalist>
                </FormField>

                <FormField
                    label={t('products.form.strengthLabel')}
                    htmlFor="strength"
                    error={errors.strength}
                >
                    <Input
                        id="strength"
                        value={data.strength}
                        onChange={(event) =>
                            setData('strength', event.target.value)
                        }
                        placeholder={t('products.form.strengthPlaceholder')}
                        className="h-9 bg-background"
                    />
                </FormField>
            </div>
        </ProductCreateSection>
    );
}
