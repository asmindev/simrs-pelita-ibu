import { Head, Link } from '@inertiajs/react';
import {
    Activity,
    AlertCircle,
    Calendar,
    CheckSquare,
    ChevronRight,
    FileText,
    Lock,
    Pill,
    Stethoscope,
    User,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Can } from '@/shared/components/can';
import { Pagination } from '@/shared/components/pagination';
import { PrescriptionStatusBadge } from '@/shared/components/prescription-status-badge';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader } from '@/shared/ui/card';

import type {
    EncounterWithEmr,
    PaginatedEncounters,
} from '../../types/medical-record';

type Props = {
    patient: {
        id: number;
        medical_record_number: string;
        nik: string | null;
        name: string;
        birth_date: string;
        gender: string;
        address: string | null;
        phone: string | null;
    };
    encounters: PaginatedEncounters;
    can_view_sensitive: boolean;
};

export default function PatientMedicalRecordHistory({
    patient,
    encounters,
    can_view_sensitive,
}: Props) {
    const { t } = useTranslation('medicalRecord');

    const calculateAge = (birthDate: string): string => {
        const diff = Date.now() - new Date(birthDate).getTime();
        const age = new Date(diff);
        return t('patientHistory.ageYears', {
            years: Math.abs(age.getUTCFullYear() - 1970),
        });
    };

    return (
        <div className="space-y-4">
            <Head title={t('patientHistory.title', { name: patient.name })} />

            {/* Profil Pasien Singkat */}
            <Card className="border-border bg-card">
                <CardContent className="p-4 sm:p-5">
                    <div className="flex items-center gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary font-bold text-secondary-foreground">
                            <User className="size-6 text-foreground" />
                        </div>
                        <div className="grid flex-1 gap-1 text-xs sm:grid-cols-3 sm:text-sm">
                            <div>
                                <span className="text-muted-foreground">
                                    {t('patientHistory.nikLabel')}:{' '}
                                </span>
                                <span className="text-foreground">
                                    {patient.nik || '-'}
                                </span>
                            </div>
                            <div>
                                <span className="text-muted-foreground">
                                    {t('patientHistory.birthDateLabel')}:{' '}
                                </span>
                                <span className="text-foreground">
                                    {new Date(
                                        patient.birth_date,
                                    ).toLocaleDateString('id-ID')}
                                </span>
                            </div>
                            <div>
                                <span className="text-muted-foreground">
                                    {t('patientHistory.ageLabel')}:{' '}
                                </span>
                                <span className="text-foreground">
                                    {calculateAge(patient.birth_date)}
                                </span>
                            </div>
                            <div>
                                <span className="text-muted-foreground">
                                    {t('patientHistory.phoneLabel')}:{' '}
                                </span>
                                <span className="text-foreground">
                                    {patient.phone || '-'}
                                </span>
                            </div>
                            <div className="sm:col-span-3">
                                <span className="text-muted-foreground">
                                    {t('patientHistory.addressLabel')}:{' '}
                                </span>
                                <span className="text-foreground">
                                    {patient.address || '-'}
                                </span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Garis Waktu Riwayat Rekam Medis */}
            <div className="space-y-4">
                <h3 className="text-base font-semibold text-foreground">
                    {t('patientHistory.chronologyHeading', {
                        count: encounters.total,
                    })}
                </h3>

                {encounters.data.length === 0 ? (
                    <Card className="border-border bg-card">
                        <CardContent className="py-12 text-center text-muted-foreground">
                            <AlertCircle className="mx-auto mb-2 size-8 text-muted-foreground" />
                            {t('patientHistory.emptyEncounters')}
                        </CardContent>
                    </Card>
                ) : (
                    encounters.data.map((item: EncounterWithEmr) => {
                        const assessment = item.assessments?.[0];
                        const diagnoses = item.diagnoses || [];
                        const procedures = item.procedures || [];
                        const prescriptions = item.prescriptions || [];
                        const reports = item.clinical_reports || [];
                        const sensitive = item.sensitive_notes || [];

                        return (
                            <Card
                                key={item.id}
                                className="border-border bg-card"
                            >
                                <CardHeader className="border-b border-border pb-3">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <Calendar className="size-4 text-primary" />
                                            <span className="font-bold text-foreground">
                                                {new Date(
                                                    item.arrived_at,
                                                ).toLocaleDateString('id-ID', {
                                                    weekday: 'long',
                                                    day: 'numeric',
                                                    month: 'long',
                                                    year: 'numeric',
                                                })}
                                            </span>
                                            <Badge
                                                variant="outline"
                                                className="text-xs"
                                            >
                                                {item.unit?.name}
                                            </Badge>
                                            <span className="text-xs text-muted-foreground">
                                                ({item.encounter_number})
                                            </span>
                                        </div>

                                        <Button
                                            asChild
                                            size="sm"
                                            variant="ghost"
                                        >
                                            <Link
                                                href={route(
                                                    'medical-record.encounters.show',
                                                    item.id,
                                                )}
                                            >
                                                {t(
                                                    'patientHistory.openVisitEmr',
                                                )}
                                                <ChevronRight className="ml-1 size-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4 pt-4 text-xs sm:text-sm">
                                    {/* Dokter & Penjamin */}
                                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                        <span>
                                            {t('patientHistory.doctor')}{' '}
                                            <strong className="text-foreground">
                                                {item.doctor?.name || '-'}
                                            </strong>
                                        </span>
                                        <span>
                                            {t('patientHistory.guarantor')}{' '}
                                            <strong className="text-foreground">
                                                {item.guarantor?.name ||
                                                    t(
                                                        'patientHistory.generalGuarantor',
                                                    )}
                                            </strong>
                                        </span>
                                    </div>

                                    {/* Asesmen SOAP */}
                                    {assessment ? (
                                        <div className="space-y-2 rounded-lg border border-border bg-background p-3.5">
                                            <div className="flex items-center gap-1.5 font-semibold text-foreground">
                                                <Stethoscope className="size-4 text-primary" />
                                                {t(
                                                    'patientHistory.soapHeading',
                                                )}
                                                {assessment.is_final && (
                                                    <Badge
                                                        variant="outline"
                                                        className="ml-2 text-xs"
                                                    >
                                                        {t(
                                                            'patientHistory.soapFinal',
                                                        )}
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className="grid gap-2 text-xs sm:grid-cols-2">
                                                {assessment.subjective && (
                                                    <div>
                                                        <strong className="text-muted-foreground">
                                                            {t(
                                                                'patientHistory.soapS',
                                                            )}{' '}
                                                        </strong>
                                                        <span className="text-foreground">
                                                            {
                                                                assessment.subjective
                                                            }
                                                        </span>
                                                    </div>
                                                )}
                                                {assessment.objective && (
                                                    <div>
                                                        <strong className="text-muted-foreground">
                                                            {t(
                                                                'patientHistory.soapO',
                                                            )}{' '}
                                                        </strong>
                                                        <span className="text-foreground">
                                                            {
                                                                assessment.objective
                                                            }
                                                        </span>
                                                    </div>
                                                )}
                                                {assessment.assessment && (
                                                    <div>
                                                        <strong className="text-muted-foreground">
                                                            {t(
                                                                'patientHistory.soapA',
                                                            )}{' '}
                                                        </strong>
                                                        <span className="text-foreground">
                                                            {
                                                                assessment.assessment
                                                            }
                                                        </span>
                                                    </div>
                                                )}
                                                {assessment.plan && (
                                                    <div>
                                                        <strong className="text-muted-foreground">
                                                            {t(
                                                                'patientHistory.soapP',
                                                            )}{' '}
                                                        </strong>
                                                        <span className="text-foreground">
                                                            {assessment.plan}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="text-xs text-muted-foreground italic">
                                            {t('patientHistory.noSoap')}
                                        </div>
                                    )}

                                    {/* Diagnosis & Tindakan */}
                                    <div className="grid gap-3 sm:grid-cols-2">
                                        {/* Diagnosis */}
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-1 font-semibold text-foreground">
                                                <CheckSquare className="size-3.5 text-primary" />
                                                {t(
                                                    'patientHistory.diagnosesHeading',
                                                    { count: diagnoses.length },
                                                )}
                                            </div>
                                            {diagnoses.length === 0 ? (
                                                <div className="text-xs text-muted-foreground">
                                                    -
                                                </div>
                                            ) : (
                                                <ul className="space-y-0.5 text-xs text-foreground">
                                                    {diagnoses.map((d) => (
                                                        <li key={d.id}>
                                                            <strong className="font-mono">
                                                                {d.icd10_code}
                                                            </strong>{' '}
                                                            - {d.icd10_name}
                                                            {d.type ===
                                                                'primary' &&
                                                                ` ${t('patientHistory.primaryTag')}`}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>

                                        {/* Tindakan */}
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-1 font-semibold text-foreground">
                                                <Activity className="size-3.5 text-primary" />
                                                {t(
                                                    'patientHistory.proceduresHeading',
                                                    {
                                                        count: procedures.length,
                                                    },
                                                )}
                                            </div>
                                            {procedures.length === 0 ? (
                                                <div className="text-xs text-muted-foreground">
                                                    -
                                                </div>
                                            ) : (
                                                <ul className="space-y-0.5 text-xs text-foreground">
                                                    {procedures.map((p) => (
                                                        <li key={p.id}>
                                                            {p.name}{' '}
                                                            {p.icd9_code
                                                                ? `(${p.icd9_code})`
                                                                : ''}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>

                                    {/* Resep Obat */}
                                    <Can permission="pharmacy.prescription.view">
                                        {prescriptions.length > 0 && (
                                            <div className="space-y-2 border-t border-border pt-2">
                                                <div className="flex items-center gap-1 font-semibold text-foreground">
                                                    <Pill className="size-3.5 text-primary" />
                                                    {t(
                                                        'patientHistory.prescriptionsHeading',
                                                        {
                                                            count: prescriptions.length,
                                                        },
                                                    )}
                                                </div>
                                                <div className="space-y-2">
                                                    {prescriptions.map((rx) => (
                                                        <div
                                                            key={rx.id}
                                                            className="space-y-1.5 rounded-md border border-border bg-muted/20 p-2.5 text-xs"
                                                        >
                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                <div className="flex items-center gap-2">
                                                                    <Link
                                                                        href={route(
                                                                            'pharmacy.prescriptions.show',
                                                                            rx.id,
                                                                        )}
                                                                        className="font-mono font-semibold text-primary hover:underline"
                                                                    >
                                                                        {
                                                                            rx.prescription_number
                                                                        }
                                                                    </Link>
                                                                    <PrescriptionStatusBadge
                                                                        status={
                                                                            rx.status
                                                                        }
                                                                    />
                                                                </div>
                                                            </div>
                                                            {(rx.items ?? [])
                                                                .length > 0 && (
                                                                <ul className="space-y-0.5 text-muted-foreground">
                                                                    {(
                                                                        rx.items ??
                                                                        []
                                                                    ).map(
                                                                        (
                                                                            rxItem,
                                                                        ) => (
                                                                            <li
                                                                                key={
                                                                                    rxItem.id
                                                                                }
                                                                            >
                                                                                <span className="font-medium text-foreground">
                                                                                    {rxItem
                                                                                        .product
                                                                                        ?.name ??
                                                                                        t(
                                                                                            'patientHistory.fallbackDrug',
                                                                                            {
                                                                                                id: rxItem.product_id,
                                                                                            },
                                                                                        )}
                                                                                </span>{' '}
                                                                                ·{' '}
                                                                                {
                                                                                    rxItem.dosage
                                                                                }{' '}
                                                                                ·{' '}
                                                                                {
                                                                                    rxItem.frequency
                                                                                }{' '}
                                                                                (
                                                                                {
                                                                                    rxItem.quantity
                                                                                }{' '}
                                                                                {rxItem
                                                                                    .product
                                                                                    ?.unit_of_measure ??
                                                                                    t(
                                                                                        'patientHistory.defaultUnit',
                                                                                    )}
                                                                                )
                                                                            </li>
                                                                        ),
                                                                    )}
                                                                </ul>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </Can>

                                    {/* Laporan Khusus */}
                                    {reports.length > 0 && (
                                        <div className="space-y-1 border-t border-border pt-2">
                                            <div className="flex items-center gap-1 font-semibold text-foreground">
                                                <FileText className="size-3.5 text-primary" />
                                                {t(
                                                    'patientHistory.reportsHeading',
                                                    { count: reports.length },
                                                )}
                                            </div>
                                            <div className="flex flex-wrap gap-2 pt-1">
                                                {reports.map((r) => (
                                                    <Button
                                                        key={r.id}
                                                        asChild
                                                        size="sm"
                                                        variant="outline"
                                                    >
                                                        <Link
                                                            href={route(
                                                                'medical-record.reports.show',
                                                                r.id,
                                                            )}
                                                        >
                                                            {r.title}
                                                        </Link>
                                                    </Button>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Catatan Sensitif jika diizinkan */}
                                    {can_view_sensitive &&
                                        sensitive.length > 0 && (
                                            <div className="space-y-1 rounded border border-border bg-muted/30 p-2.5 text-xs">
                                                <div className="flex items-center gap-1 font-semibold text-foreground">
                                                    <Lock className="size-3 text-primary" />
                                                    {t(
                                                        'patientHistory.sensitiveHeading',
                                                        {
                                                            count: sensitive.length,
                                                        },
                                                    )}
                                                </div>
                                                {sensitive.map((s) => (
                                                    <div
                                                        key={s.id}
                                                        className="text-foreground"
                                                    >
                                                        • [{s.category}]{' '}
                                                        {s.content}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                </CardContent>
                            </Card>
                        );
                    })
                )}
            </div>

            {/* Paginasi Riwayat */}
            {encounters.last_page > 1 && (
                <div className="flex justify-end">
                    <Pagination
                        links={encounters.links}
                        from={encounters.from}
                        to={encounters.to}
                        total={encounters.total}
                    />
                </div>
            )}
        </div>
    );
}
