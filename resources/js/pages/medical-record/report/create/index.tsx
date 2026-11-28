import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Save } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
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

import type {
    ClinicalReportType,
    EncounterWithEmr,
} from '../../types/medical-record';

type Props = {
    encounter: EncounterWithEmr;
    doctors: Array<{ id: number; name: string }>;
};

export default function ClinicalReportCreate({ encounter, doctors }: Props) {
    const { t } = useTranslation(['medicalRecord', 'common']);
    const { data, setData, post, processing, errors } = useForm({
        report_type: 'surgery' as ClinicalReportType,
        title: '',
        reported_at: new Date().toISOString().slice(0, 16),
        doctor_id: encounter.doctor_id ? String(encounter.doctor_id) : '',
        content: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('medical-record.encounters.reports.store', encounter.id));
    };

    const handleTypeChange = (type: ClinicalReportType) => {
        setData((prev) => ({
            ...prev,
            report_type: type,
            title:
                type === 'surgery'
                    ? t('reports.types.surgery')
                    : type === 'birth'
                      ? t('reports.types.birth')
                      : t('reports.types.death'),
        }));
    };

    return (
        <div className="space-y-4">
            <Head title={t('head.reportCreateTitle')} />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-base font-bold text-foreground">
                        {t('reports.create.title')}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                        {t('reports.create.subtitle', {
                            name: encounter.patient?.name || '-',
                            number: encounter.encounter_number,
                        })}
                    </p>
                </div>

                <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="h-8 gap-1.5 text-xs font-medium"
                >
                    <Link
                        href={route(
                            'medical-record.encounters.show',
                            encounter.id,
                        )}
                    >
                        <ArrowLeft className="size-3.5" />
                        {t('reports.create.backToEmr')}
                    </Link>
                </Button>
            </div>

            <Card className="border-border bg-card">
                <CardHeader className="pb-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                        {t('reports.create.cardTitle')}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            <div className="space-y-1">
                                <Label htmlFor="report_type">
                                    {t('reports.create.typeLabel')}
                                </Label>
                                <Select
                                    value={data.report_type}
                                    onValueChange={(val) =>
                                        handleTypeChange(
                                            val as ClinicalReportType,
                                        )
                                    }
                                >
                                    <SelectTrigger id="report_type">
                                        <SelectValue
                                            placeholder={t(
                                                'reports.create.typePlaceholder',
                                            )}
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="surgery">
                                            {t('reports.types.surgery')}
                                        </SelectItem>
                                        <SelectItem value="birth">
                                            {t('reports.types.birth')}
                                        </SelectItem>
                                        <SelectItem value="death">
                                            {t('reports.types.death')}
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                {errors.report_type && (
                                    <p className="text-xs text-destructive">
                                        {errors.report_type}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1 sm:col-span-2">
                                <Label htmlFor="title">
                                    {t('reports.create.documentTitleLabel')}
                                </Label>
                                <Input
                                    id="title"
                                    placeholder={t(
                                        'reports.create.documentTitlePlaceholder',
                                    )}
                                    value={data.title}
                                    onChange={(e) =>
                                        setData('title', e.target.value)
                                    }
                                />
                                {errors.title && (
                                    <p className="text-xs text-destructive">
                                        {errors.title}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="space-y-1">
                                <Label htmlFor="doctor_id">
                                    {t('reports.create.doctorLabel')}
                                </Label>
                                <Select
                                    value={data.doctor_id || 'none'}
                                    onValueChange={(val) =>
                                        setData(
                                            'doctor_id',
                                            val === 'none' ? '' : val,
                                        )
                                    }
                                >
                                    <SelectTrigger id="doctor_id">
                                        <SelectValue
                                            placeholder={t(
                                                'reports.create.doctorPlaceholder',
                                            )}
                                        />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">
                                            {t(
                                                'reports.create.doctorPlaceholder',
                                            )}
                                        </SelectItem>
                                        {doctors.map((d) => (
                                            <SelectItem
                                                key={d.id}
                                                value={String(d.id)}
                                            >
                                                {d.name}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                                {errors.doctor_id && (
                                    <p className="text-xs text-destructive">
                                        {errors.doctor_id}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1">
                                <Label htmlFor="reported_at">
                                    {t('reports.create.reportedAtLabel')}
                                </Label>
                                <Input
                                    id="reported_at"
                                    type="datetime-local"
                                    value={data.reported_at}
                                    onChange={(e) =>
                                        setData('reported_at', e.target.value)
                                    }
                                />
                                {errors.reported_at && (
                                    <p className="text-xs text-destructive">
                                        {errors.reported_at}
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="space-y-1">
                            <Label htmlFor="content">
                                {t('reports.create.contentLabel')}
                            </Label>
                            <Textarea
                                id="content"
                                rows={10}
                                placeholder={t(
                                    'reports.create.contentPlaceholder',
                                )}
                                value={data.content}
                                onChange={(e) =>
                                    setData('content', e.target.value)
                                }
                            />
                            {errors.content && (
                                <p className="text-xs text-destructive">
                                    {errors.content}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <Button asChild variant="outline">
                                <Link
                                    href={route(
                                        'medical-record.encounters.show',
                                        encounter.id,
                                    )}
                                >
                                    {t('common:actions.cancel')}
                                </Link>
                            </Button>
                            <Button type="submit" disabled={processing}>
                                <Save className="mr-1.5 size-4" />
                                {processing
                                    ? t('reports.create.submitting')
                                    : t('reports.create.submit')}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
