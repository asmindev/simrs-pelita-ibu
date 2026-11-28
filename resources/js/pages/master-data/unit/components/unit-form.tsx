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
    UNIT_TYPE_VALUES,
    type Unit,
    type UnitInput,
    type UnitType,
} from '../types/unit';

type Props = {
    unit?: Unit;
};

export function UnitForm({ unit }: Props) {
    const { t } = useTranslation(['masterData', 'common']);
    const { data, setData, post, put, processing, errors } = useForm<UnitInput>(
        {
            code: unit?.code ?? '',
            name: unit?.name ?? '',
            description: unit?.description ?? '',
            type: unit?.type ?? 'outpatient',
            is_active: unit?.is_active ?? true,
        },
    );

    function submit(event: FormEvent) {
        event.preventDefault();

        if (unit) {
            put(route('master-data.units.update', unit.id));
        } else {
            post(route('master-data.units.store'));
        }
    }

    return (
        <form onSubmit={submit} className="max-w-2xl space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    label={t('units.form.codeLabel', { ns: 'masterData' })}
                    htmlFor="code"
                    error={errors.code}
                >
                    <Input
                        id="code"
                        value={data.code}
                        onChange={(event) =>
                            setData('code', event.target.value)
                        }
                        placeholder={t('units.form.codePlaceholder', {
                            ns: 'masterData',
                        })}
                    />
                </FormField>

                <FormField
                    label={t('units.form.nameLabel', { ns: 'masterData' })}
                    htmlFor="name"
                    error={errors.name}
                >
                    <Input
                        id="name"
                        value={data.name}
                        onChange={(event) =>
                            setData('name', event.target.value)
                        }
                    />
                </FormField>

                <FormField
                    label={t('units.form.typeLabel', { ns: 'masterData' })}
                    htmlFor="type"
                    error={errors.type}
                >
                    <Select
                        value={data.type}
                        onValueChange={(value) =>
                            setData('type', value as UnitType)
                        }
                    >
                        <SelectTrigger id="type">
                            <SelectValue
                                placeholder={t('units.form.typePlaceholder', {
                                    ns: 'masterData',
                                })}
                            />
                        </SelectTrigger>
                        <SelectContent>
                            {UNIT_TYPE_VALUES.map((typeValue) => (
                                <SelectItem key={typeValue} value={typeValue}>
                                    {t(`enums.unitType.${typeValue}`, {
                                        ns: 'common',
                                    })}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </FormField>
            </div>

            <FormField
                label={t('units.form.descriptionLabel', { ns: 'masterData' })}
                htmlFor="description"
                error={errors.description}
            >
                <Textarea
                    id="description"
                    value={data.description}
                    onChange={(event) =>
                        setData('description', event.target.value)
                    }
                />
            </FormField>

            <div className="flex items-center gap-2">
                <Checkbox
                    id="is_active"
                    checked={data.is_active}
                    onCheckedChange={(checked) =>
                        setData('is_active', checked === true)
                    }
                />
                <Label htmlFor="is_active">
                    {t('units.form.activeLabel', { ns: 'masterData' })}
                </Label>
            </div>

            <div className="flex items-center gap-2">
                <Button type="submit" disabled={processing}>
                    {processing
                        ? t('actions.saving', { ns: 'common' })
                        : t('actions.save', { ns: 'common' })}
                </Button>
                <Button asChild variant="outline">
                    <Link href={route('master-data.units.index')}>
                        {t('actions.cancel', { ns: 'common' })}
                    </Link>
                </Button>
            </div>
        </form>
    );
}
