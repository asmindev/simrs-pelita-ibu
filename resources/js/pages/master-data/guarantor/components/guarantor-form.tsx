import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { FormField } from '@/shared/components/form-field';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';
import { Textarea } from '@/shared/ui/textarea';

import {
    GUARANTOR_TYPE_VALUES,
    type Guarantor,
    type GuarantorInput,
    type GuarantorType,
} from '../types/guarantor';

type Props = {
    guarantor?: Guarantor;
};

export function GuarantorForm({ guarantor }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const { data, setData, post, put, processing, errors } =
        useForm<GuarantorInput>({
            code: guarantor?.code ?? '',
            name: guarantor?.name ?? '',
            description: guarantor?.description ?? '',
            type: guarantor?.type ?? 'insurance',
            is_active: guarantor?.is_active ?? true,
        });

    function submit(event: FormEvent) {
        event.preventDefault();

        if (guarantor) {
            put(route('master-data.guarantors.update', guarantor.id));
        } else {
            post(route('master-data.guarantors.store'));
        }
    }

    return (
        <form onSubmit={submit} className="max-w-2xl space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    label={t('guarantors.form.codeLabel')}
                    htmlFor="code"
                    error={errors.code}
                >
                    <Input
                        id="code"
                        value={data.code}
                        onChange={(event) =>
                            setData('code', event.target.value.toUpperCase())
                        }
                        placeholder={t('guarantors.form.codePlaceholder')}
                        required
                    />
                </FormField>

                <FormField
                    label={t('guarantors.form.typeLabel')}
                    htmlFor="type"
                    error={errors.type}
                >
                    <Select
                        value={data.type}
                        onValueChange={(value) =>
                            setData('type', value as GuarantorType)
                        }
                    >
                        <SelectTrigger id="type">
                            <SelectValue
                                placeholder={t(
                                    'guarantors.form.typePlaceholder',
                                )}
                            />
                        </SelectTrigger>
                        <SelectContent>
                            {GUARANTOR_TYPE_VALUES.map((value) => (
                                <SelectItem key={value} value={value}>
                                    {t(`enums.guarantorType.${value}`, {
                                        ns: 'common',
                                    })}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </FormField>
            </div>

            <FormField
                label={t('guarantors.form.nameLabel')}
                htmlFor="name"
                error={errors.name}
            >
                <Input
                    id="name"
                    value={data.name}
                    onChange={(event) => setData('name', event.target.value)}
                    placeholder={t('guarantors.form.namePlaceholder')}
                    required
                />
            </FormField>

            <FormField
                label={t('guarantors.form.descriptionLabel')}
                htmlFor="description"
                error={errors.description}
            >
                <Textarea
                    id="description"
                    value={data.description}
                    onChange={(event) =>
                        setData('description', event.target.value)
                    }
                    placeholder={t('guarantors.form.descriptionPlaceholder')}
                    rows={3}
                />
            </FormField>

            <div className="flex items-center space-x-2">
                <Checkbox
                    id="is_active"
                    checked={data.is_active}
                    onCheckedChange={(checked) =>
                        setData('is_active', checked === true)
                    }
                />
                <Label htmlFor="is_active" className="cursor-pointer">
                    {t('guarantors.form.activeLabel')}
                </Label>
            </div>

            <div className="flex items-center gap-3 pt-2">
                <Button type="submit" disabled={processing}>
                    {guarantor
                        ? t('actions.saveChanges', { ns: 'common' })
                        : t('guarantors.form.submitCreate')}
                </Button>
                <Button variant="outline" asChild>
                    <Link href={route('master-data.guarantors.index')}>
                        {t('actions.cancel', { ns: 'common' })}
                    </Link>
                </Button>
            </div>
        </form>
    );
}
