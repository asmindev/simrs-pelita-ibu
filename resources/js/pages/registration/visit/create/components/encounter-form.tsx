import { Link, useForm } from '@inertiajs/react';
import {
    Activity,
    AlertCircle,
    Building2,
    Calendar,
    CreditCard,
    FileText,
    Stethoscope,
    UserCheck,
} from 'lucide-react';
import { type FormEvent, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Combobox, type ComboboxOption } from '@/shared/components/combobox';
import { FormField } from '@/shared/components/form-field';
import { PatientPicker } from '@/shared/components/patient-picker';
import { route } from '@/shared/lib/route';
import type { PatientSearchResult } from '@/shared/types/patient';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import { Checkbox } from '@/shared/ui/checkbox';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Textarea } from '@/shared/ui/textarea';

import { SelectedPatientCard } from './selected-patient-card';

type UnitOption = {
    id: number;
    name: string;
    code: string;
    type?: string;
};

type DoctorOption = {
    id: number;
    name: string;
    code?: string;
    specialization?: string | null;
    schedules?: Array<{
        day_of_week: number;
        start_time: string;
        end_time: string;
        unit?: { id: number; name: string };
    }>;
};

type GuarantorOption = {
    id: number;
    name: string;
    code: string;
    type: string;
};

type TypeOption = {
    value: string;
    label: string;
};

type Props = {
    units: UnitOption[];
    doctors: DoctorOption[];
    guarantors: GuarantorOption[];
    types: TypeOption[];
    preselectedPatient?: PatientSearchResult | null;
};

export function EncounterForm({
    units,
    doctors,
    guarantors,
    types: _types,
    preselectedPatient = null,
}: Props) {
    const { t } = useTranslation(['registration', 'common']);
    const [selectedPatient, setSelectedPatient] =
        useState<PatientSearchResult | null>(preselectedPatient);

    const { data, setData, post, processing, errors } = useForm({
        patient_id: preselectedPatient?.id ?? 0,
        unit_id: units[0]?.id ? String(units[0].id) : '',
        doctor_id: '',
        type: 'outpatient',
        guarantor_id: guarantors[0]?.id ? String(guarantors[0].id) : '',
        card_number: '',
        claim_number: '',
        notes: '',
        override_duplicate: false,
    });

    const selectedGuarantor = useMemo(
        () =>
            guarantors.find((g) => String(g.id) === String(data.guarantor_id)),
        [guarantors, data.guarantor_id],
    );

    const isInsuranceOrBpjs =
        selectedGuarantor?.type === 'bpjs' ||
        selectedGuarantor?.type === 'insurance';

    // Filter units based on service tab (Emergency vs Outpatient)
    const filteredUnits = useMemo(() => {
        if (data.type === 'emergency') {
            const igdUnits = units.filter(
                (u) =>
                    u.code.toLowerCase().includes('igd') ||
                    u.name.toLowerCase().includes('gawat darurat') ||
                    u.type?.toLowerCase() === 'emergency',
            );
            return igdUnits.length > 0 ? igdUnits : units;
        }
        return units;
    }, [units, data.type]);

    // Combobox Options
    const unitOptions: ComboboxOption[] = useMemo(
        () =>
            filteredUnits.map((u) => ({
                value: String(u.id),
                label: u.name,
                badge: u.code,
                description: u.type
                    ? t('create.unitTypePrefix', {
                          type: t(`enums.unitType.${u.type}`, {
                              ns: 'common',
                              defaultValue: u.type,
                          }),
                      })
                    : undefined,
            })),
        [filteredUnits, t],
    );

    const doctorOptions: ComboboxOption[] = useMemo(
        () =>
            doctors.map((d) => ({
                value: String(d.id),
                label: d.name,
                badge: d.code,
                description: d.specialization || t('create.doctorSpecFallback'),
            })),
        [doctors, t],
    );

    const guarantorOptions: ComboboxOption[] = useMemo(
        () =>
            guarantors.map((g) => ({
                value: String(g.id),
                label: g.name,
                badge: g.code,
                description: t('create.guarantorCategoryPrefix', {
                    type: t(`enums.guarantorType.${g.type}`, {
                        ns: 'common',
                        defaultValue: g.type.toUpperCase(),
                    }),
                }),
            })),
        [guarantors, t],
    );

    function handlePatientChange(patient: PatientSearchResult | null) {
        setSelectedPatient(patient);
        setData('patient_id', patient?.id ?? 0);
    }

    function handleTypeTabChange(typeValue: string) {
        setData('type', typeValue);
        // If switched to emergency, auto select IGD unit if found
        if (typeValue === 'emergency') {
            const igdUnit = units.find(
                (u) =>
                    u.code.toLowerCase().includes('igd') ||
                    u.name.toLowerCase().includes('gawat darurat'),
            );
            if (igdUnit) {
                setData('unit_id', String(igdUnit.id));
            }
        }
    }

    function submit(event: FormEvent) {
        event.preventDefault();
        post(route('registration.visits.store'));
    }

    return (
        <form onSubmit={submit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Kolom Kiri (2/3): Form Utama */}
                <div className="space-y-6 lg:col-span-2">
                    {/* Seksi 1: Pasien Terpilih / Pencarian Berkas */}
                    <Card className="border-border shadow-xs">
                        <CardHeader className="border-b border-border pb-3">
                            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                                <UserCheck className="size-4 text-primary" />
                                {t('create.sectionPatient')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 pt-4">
                            {selectedPatient ? (
                                <SelectedPatientCard
                                    patient={selectedPatient}
                                    onClear={() => handlePatientChange(null)}
                                />
                            ) : (
                                <PatientPicker
                                    value={selectedPatient}
                                    onChange={handlePatientChange}
                                    error={errors.patient_id}
                                    placeholder={t(
                                        'create.patientPickerPlaceholder',
                                    )}
                                />
                            )}

                            {/* Warning / Duplicate override alert */}
                            {errors.patient_id && (
                                <div className="space-y-2 rounded-lg border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
                                    <div className="flex items-start gap-2">
                                        <AlertCircle className="mt-0.5 size-4 shrink-0" />
                                        <span>{errors.patient_id}</span>
                                    </div>
                                    <div className="flex items-center gap-2 pl-6">
                                        <Checkbox
                                            id="override_duplicate"
                                            checked={data.override_duplicate}
                                            onCheckedChange={(checked) =>
                                                setData(
                                                    'override_duplicate',
                                                    checked === true,
                                                )
                                            }
                                        />
                                        <Label
                                            htmlFor="override_duplicate"
                                            className="cursor-pointer text-xs font-semibold text-foreground"
                                        >
                                            {t('create.overrideDuplicate')}
                                        </Label>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Seksi 2: Jenis Pelayanan (Tabs), Unit & Penjamin */}
                    <Card className="border-border shadow-xs">
                        <CardHeader className="border-b border-border pb-3">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                                    <Building2 className="size-4 text-primary" />
                                    {t('create.sectionService')}
                                </CardTitle>

                                {/* Tabs Jenis Pelayanan */}
                                <Tabs
                                    value={data.type}
                                    onValueChange={handleTypeTabChange}
                                    className="w-full sm:w-auto"
                                >
                                    <TabsList className="grid w-full grid-cols-2">
                                        <TabsTrigger
                                            value="outpatient"
                                            className="gap-1.5 text-xs font-medium"
                                        >
                                            <Stethoscope className="size-3.5" />
                                            {t(
                                                'enums.encounterType.outpatient',
                                                { ns: 'common' },
                                            )}
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="emergency"
                                            className="gap-1.5 text-xs font-medium"
                                        >
                                            <Activity className="size-3.5" />
                                            {t(
                                                'enums.encounterType.emergency',
                                                { ns: 'common' },
                                            )}
                                        </TabsTrigger>
                                    </TabsList>
                                </Tabs>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                {/* Unit / Poli Tujuan */}
                                <FormField
                                    label={
                                        data.type === 'emergency'
                                            ? t('create.unitEmergencyLabel')
                                            : t('create.unitOutpatientLabel')
                                    }
                                    htmlFor="unit_id"
                                    error={errors.unit_id}
                                >
                                    <Combobox
                                        options={unitOptions}
                                        value={data.unit_id}
                                        onValueChange={(val) =>
                                            setData('unit_id', val)
                                        }
                                        placeholder={t(
                                            'create.unitPlaceholder',
                                        )}
                                        searchPlaceholder={t(
                                            'create.unitSearchPlaceholder',
                                        )}
                                    />
                                </FormField>

                                {/* Dokter Pemeriksa */}
                                <FormField
                                    label={t('create.doctorLabel')}
                                    htmlFor="doctor_id"
                                    error={errors.doctor_id}
                                    hint={t('create.doctorHint')}
                                >
                                    <Combobox
                                        options={doctorOptions}
                                        value={data.doctor_id}
                                        onValueChange={(val) =>
                                            setData('doctor_id', val)
                                        }
                                        placeholder={t(
                                            'create.doctorPlaceholder',
                                        )}
                                        searchPlaceholder={t(
                                            'create.doctorSearchPlaceholder',
                                        )}
                                        clearable
                                    />
                                </FormField>
                            </div>

                            {/* Penjamin Pembayaran */}
                            <FormField
                                label={t('create.guarantorLabel')}
                                htmlFor="guarantor_id"
                                error={errors.guarantor_id}
                            >
                                <Combobox
                                    options={guarantorOptions}
                                    value={data.guarantor_id}
                                    onValueChange={(val) =>
                                        setData('guarantor_id', val)
                                    }
                                    placeholder={t(
                                        'create.guarantorPlaceholder',
                                    )}
                                    searchPlaceholder={t(
                                        'create.guarantorSearchPlaceholder',
                                    )}
                                />
                            </FormField>

                            {/* Kolom Khusus BPJS / Asuransi */}
                            {isInsuranceOrBpjs && (
                                <div className="space-y-3 rounded-lg border border-border bg-muted/30 p-3.5">
                                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                                        <CreditCard className="size-4 text-primary" />
                                        {t('create.membershipHeading', {
                                            name: selectedGuarantor?.name ?? '',
                                        })}
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        <FormField
                                            label={t('create.cardNumberLabel')}
                                            htmlFor="card_number"
                                            error={errors.card_number}
                                        >
                                            <Input
                                                id="card_number"
                                                value={data.card_number}
                                                onChange={(e) =>
                                                    setData(
                                                        'card_number',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={t(
                                                    'create.cardNumberPlaceholder',
                                                )}
                                                className="h-8 bg-background text-xs"
                                            />
                                        </FormField>

                                        <FormField
                                            label={t('create.claimNumberLabel')}
                                            htmlFor="claim_number"
                                            error={errors.claim_number}
                                        >
                                            <Input
                                                id="claim_number"
                                                value={data.claim_number}
                                                onChange={(e) =>
                                                    setData(
                                                        'claim_number',
                                                        e.target.value,
                                                    )
                                                }
                                                placeholder={t(
                                                    'create.claimNumberPlaceholder',
                                                )}
                                                className="h-8 bg-background text-xs"
                                            />
                                        </FormField>
                                    </div>
                                </div>
                            )}

                            {/* Catatan Pendaftaran */}
                            <FormField
                                label={t('create.notesLabel')}
                                htmlFor="notes"
                                error={errors.notes}
                            >
                                <Textarea
                                    id="notes"
                                    rows={2}
                                    value={data.notes}
                                    onChange={(e) =>
                                        setData('notes', e.target.value)
                                    }
                                    placeholder={t('create.notesPlaceholder')}
                                    className="bg-background text-xs"
                                />
                            </FormField>
                        </CardContent>
                    </Card>

                    <div className="flex items-center gap-2">
                        <Button
                            type="submit"
                            size="default"
                            disabled={
                                processing || !data.patient_id || !data.unit_id
                            }
                            className="gap-1.5"
                        >
                            <Calendar className="size-4" />
                            {processing
                                ? t('create.submitting')
                                : t('create.submit')}
                        </Button>
                        <Button asChild variant="outline">
                            <Link href={route('registration.visits.index')}>
                                {t('actions.cancel', { ns: 'common' })}
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Kolom Kanan (1/3): Summary Card Preview */}
                <div className="space-y-4">
                    <Card className="border-border bg-card shadow-xs">
                        <CardHeader className="border-b border-border pb-3">
                            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                                <FileText className="size-4 text-primary" />
                                {t('create.summary.title')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4 text-xs">
                            <div className="space-y-1">
                                <span className="text-[11px] text-muted-foreground uppercase">
                                    {t('create.summary.serviceType')}
                                </span>
                                <div>
                                    <Badge
                                        variant={
                                            data.type === 'emergency'
                                                ? 'destructive'
                                                : 'secondary'
                                        }
                                        className="text-xs font-semibold uppercase"
                                    >
                                        {data.type === 'emergency'
                                            ? t(
                                                  'enums.encounterType.emergency',
                                                  { ns: 'common' },
                                              )
                                            : t(
                                                  'enums.encounterType.outpatient',
                                                  { ns: 'common' },
                                              )}
                                    </Badge>
                                </div>
                            </div>

                            <div className="space-y-1 border-t border-border pt-3">
                                <span className="text-[11px] text-muted-foreground uppercase">
                                    {t('create.summary.selectedPatient')}
                                </span>
                                <div className="font-semibold text-foreground">
                                    {selectedPatient
                                        ? selectedPatient.name
                                        : t('create.summary.notSelected')}
                                </div>
                                {selectedPatient && (
                                    <p className="font-mono text-[11px] text-muted-foreground">
                                        {t('create.summary.mrnPrefix', {
                                            mrn: selectedPatient.medical_record_number,
                                        })}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-1 border-t border-border pt-3">
                                <span className="text-[11px] text-muted-foreground uppercase">
                                    {t('create.summary.targetUnit')}
                                </span>
                                <div className="font-semibold text-foreground">
                                    {unitOptions.find(
                                        (u) => u.value === data.unit_id,
                                    )?.label || '-'}
                                </div>
                            </div>

                            <div className="space-y-1 border-t border-border pt-3">
                                <span className="text-[11px] text-muted-foreground uppercase">
                                    {t('create.summary.doctor')}
                                </span>
                                <div className="font-medium text-foreground">
                                    {doctorOptions.find(
                                        (d) => d.value === data.doctor_id,
                                    )?.label ||
                                        t('create.summary.doctorFallback')}
                                </div>
                            </div>

                            <div className="space-y-1 border-t border-border pt-3">
                                <span className="text-[11px] text-muted-foreground uppercase">
                                    {t('create.summary.guarantor')}
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <Badge
                                        variant="outline"
                                        className="text-[11px]"
                                    >
                                        {selectedGuarantor?.name ||
                                            t(
                                                'create.summary.guarantorFallback',
                                            )}
                                    </Badge>
                                </div>
                            </div>

                            <div className="rounded-lg border border-border bg-muted/40 p-3 text-[11px] text-muted-foreground">
                                {t('create.summary.tip')}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    );
}
