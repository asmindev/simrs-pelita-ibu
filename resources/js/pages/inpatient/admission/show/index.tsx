import { Head, Link } from '@inertiajs/react';
import {
    Activity,
    ArrowLeft,
    ArrowRightLeft,
    BedDouble,
    Clock,
    HeartPulse,
    LogOut,
    Plus,
    UserCircle,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { formatCurrency, formatDateTime } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/shared/ui/card';

import type { Admission, Bed } from '../../types/inpatient';
import { DailyNoteDialog } from './components/daily-note-dialog';
import { DischargeDialog } from './components/discharge-dialog';
import { TransferBedDialog } from './components/transfer-bed-dialog';

type Props = {
    admission: Admission;
    availableBeds: Bed[];
};

export default function AdmissionShowPage({ admission, availableBeds }: Props) {
    const { t } = useTranslation('inpatient');
    const [transferOpen, setTransferOpen] = useState(false);
    const [dischargeOpen, setDischargeOpen] = useState(false);
    const [dailyNoteOpen, setDailyNoteOpen] = useState(false);

    const currentBed = admission.current_assignment?.bed;
    const isActive = admission.status === 'active';
    const patientName =
        admission.patient?.name ?? t('admissions.show.patientFallback');

    return (
        <div className="space-y-4">
            <Head title={t('head.admissionShowTitle', { name: patientName })} />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-base font-bold text-foreground">
                        {t('admissions.show.heading', { name: patientName })}
                    </h2>
                    <p className="font-mono text-xs text-muted-foreground">
                        {t('admissions.show.admissionMeta', {
                            admissionNumber: admission.admission_number,
                            mrn:
                                admission.patient?.medical_record_number ?? '-',
                        })}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 text-xs font-medium"
                        asChild
                    >
                        <Link href={route('inpatient.admissions.index')}>
                            <ArrowLeft className="size-3.5" />
                            {t('admissions.show.back')}
                        </Link>
                    </Button>

                    {isActive && (
                        <>
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 gap-1.5 text-xs font-medium"
                                onClick={() => setTransferOpen(true)}
                            >
                                <ArrowRightLeft className="size-3.5" />
                                {t('admissions.show.transferBedButton')}
                            </Button>

                            <Button
                                size="sm"
                                className="h-8 gap-1.5 text-xs font-medium"
                                onClick={() => setDailyNoteOpen(true)}
                            >
                                <Plus className="size-3.5" />
                                {t('admissions.show.recordCpptButton')}
                            </Button>

                            <Button
                                variant="destructive"
                                size="sm"
                                className="h-8 gap-1.5 text-xs font-medium"
                                onClick={() => setDischargeOpen(true)}
                            >
                                <LogOut className="size-3.5" />
                                {t('admissions.show.dischargeButton')}
                            </Button>
                        </>
                    )}
                </div>
            </div>

            {/* Top Cards: Status & Bed */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {/* Patient & Admission Info */}
                <Card className="md:col-span-2">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="flex items-center gap-2 text-base">
                                <UserCircle className="size-5 text-primary" />
                                {t('admissions.show.profileCardTitle')}
                            </CardTitle>
                            <Badge
                                variant={isActive ? 'default' : 'secondary'}
                                className="text-xs"
                            >
                                {isActive
                                    ? t('admissions.show.statusActive')
                                    : t('admissions.show.statusDischarged')}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
                        <div>
                            <span className="block text-muted-foreground">
                                {t('admissions.show.patientNameLabel')}
                            </span>
                            <span className="text-sm font-semibold text-foreground">
                                {admission.patient?.name ?? '-'}
                            </span>
                        </div>
                        <div>
                            <span className="block text-muted-foreground">
                                {t('admissions.show.mrnLabel')}
                            </span>
                            <span className="font-medium text-foreground">
                                {admission.patient?.medical_record_number ??
                                    '-'}
                            </span>
                        </div>
                        <div>
                            <span className="block text-muted-foreground">
                                {t('admissions.show.dpjpLabel')}
                            </span>
                            <span className="font-medium text-foreground">
                                {admission.doctor?.name ??
                                    admission.doctor?.user?.name ??
                                    t('admissions.show.dutyDoctorFallback')}
                            </span>
                        </div>
                        <div>
                            <span className="block text-muted-foreground">
                                {t('admissions.show.admittedAtLabel')}
                            </span>
                            <span className="font-medium text-foreground">
                                {formatDateTime(admission.admitted_at)}
                            </span>
                        </div>
                        <div>
                            <span className="block text-muted-foreground">
                                {t('admissions.show.dischargedAtLabel')}
                            </span>
                            <span className="font-medium text-foreground">
                                {admission.discharged_at
                                    ? formatDateTime(admission.discharged_at)
                                    : t('admissions.show.stillAdmitted')}
                            </span>
                        </div>
                        <div>
                            <span className="block text-muted-foreground">
                                {t('admissions.show.encounterLabel')}
                            </span>
                            <span className="font-medium text-foreground">
                                {admission.encounter?.encounter_number ?? '-'}
                            </span>
                        </div>

                        <div className="col-span-2 mt-1 border-t border-border pt-3 sm:col-span-3">
                            <span className="mb-1 block text-muted-foreground">
                                {t('admissions.show.initialDiagnosisLabel')}
                            </span>
                            <p className="font-medium text-foreground">
                                {admission.initial_diagnosis ||
                                    t('admissions.show.noInitialDiagnosis')}
                            </p>
                        </div>

                        {admission.discharge_diagnosis && (
                            <div className="col-span-2 rounded-lg border border-border bg-muted/40 p-3 sm:col-span-3">
                                <span className="mb-1 block font-semibold text-foreground">
                                    {t(
                                        'admissions.show.dischargeDiagnosisLabel',
                                    )}
                                </span>
                                <p className="mb-2 text-muted-foreground">
                                    {admission.discharge_diagnosis}
                                </p>
                                {admission.discharge_summary && (
                                    <>
                                        <span className="mb-1 block font-semibold text-foreground">
                                            {t(
                                                'admissions.show.dischargeSummaryLabel',
                                            )}
                                        </span>
                                        <p className="whitespace-pre-wrap text-muted-foreground">
                                            {admission.discharge_summary}
                                        </p>
                                    </>
                                )}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Current Bed Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <BedDouble className="size-5 text-primary" />
                            {t('admissions.show.currentBedTitle')}
                        </CardTitle>
                        <CardDescription>
                            {t('admissions.show.currentBedDesc')}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3 text-xs">
                        {currentBed ? (
                            <>
                                <div className="space-y-2 rounded-lg border border-border bg-card p-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-lg font-bold text-foreground">
                                            {t(
                                                'admissions.show.bedNumberHeading',
                                                {
                                                    number: currentBed.bed_number,
                                                },
                                            )}
                                        </span>
                                        <Badge
                                            variant="outline"
                                            className="text-xs uppercase"
                                        >
                                            {t(
                                                `bedClasses.${currentBed.class}`,
                                                {
                                                    defaultValue:
                                                        currentBed.class.replace(
                                                            '_',
                                                            ' ',
                                                        ),
                                                },
                                            )}
                                        </Badge>
                                    </div>
                                    <div className="text-sm font-medium text-muted-foreground">
                                        {currentBed.room_name}
                                    </div>
                                    <div className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">
                                        {t('admissions.show.ratePrefix')}{' '}
                                        <span className="font-semibold text-foreground">
                                            {formatCurrency(
                                                currentBed.daily_rate,
                                            )}
                                        </span>{' '}
                                        {t('admissions.show.ratePerDay')}
                                    </div>
                                </div>

                                {isActive && (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        className="w-full text-xs"
                                        onClick={() => setTransferOpen(true)}
                                    >
                                        <ArrowRightLeft className="mr-1.5 size-3.5" />
                                        {t(
                                            'admissions.show.transferOtherBedButton',
                                        )}
                                    </Button>
                                )}
                            </>
                        ) : (
                            <div className="rounded-lg border border-dashed border-border p-4 text-center text-muted-foreground">
                                {t('admissions.show.bedReleasedNotice')}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Inpatient Daily Notes (CPPT) */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <Activity className="size-5 text-primary" />
                            {t('admissions.show.cpptTitle')}
                        </CardTitle>
                        <CardDescription>
                            {t('admissions.show.cpptDesc')}
                        </CardDescription>
                    </div>
                    {isActive && (
                        <Button
                            size="sm"
                            onClick={() => setDailyNoteOpen(true)}
                        >
                            <Plus className="mr-1.5 size-4" />
                            {t('admissions.show.addCpptButton')}
                        </Button>
                    )}
                </CardHeader>
                <CardContent>
                    {!admission.daily_notes ||
                    admission.daily_notes.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-border p-8 text-center text-xs text-muted-foreground">
                            {t('admissions.show.noCpptNotice')}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {admission.daily_notes.map((note) => (
                                <div
                                    key={note.id}
                                    className="space-y-3 rounded-lg border border-border bg-card p-4"
                                >
                                    <div className="flex flex-wrap items-center justify-between border-b border-border pb-2 text-xs">
                                        <div className="flex items-center gap-2">
                                            <Badge
                                                variant={
                                                    note.note_type ===
                                                    'doctor_visit'
                                                        ? 'default'
                                                        : 'secondary'
                                                }
                                                className="text-xs"
                                            >
                                                {note.note_type ===
                                                'doctor_visit'
                                                    ? t(
                                                          'admissions.show.doctorVisitBadge',
                                                      )
                                                    : t(
                                                          'admissions.show.nurseNoteBadge',
                                                      )}
                                            </Badge>
                                            <span className="font-semibold text-foreground">
                                                {note.author?.name ??
                                                    t(
                                                        'admissions.show.staffFallback',
                                                    )}
                                            </span>
                                        </div>
                                        <span className="flex items-center gap-1 text-muted-foreground">
                                            <Clock className="size-3" />
                                            {formatDateTime(note.created_at)}
                                        </span>
                                    </div>

                                    {/* Vital Signs Row */}
                                    {note.vital_signs && (
                                        <div className="flex flex-wrap gap-2 rounded-md bg-muted/30 p-2.5 text-xs">
                                            <span className="mr-2 flex items-center gap-1 font-medium text-foreground">
                                                <HeartPulse className="size-3.5 text-primary" />
                                                {t(
                                                    'admissions.show.vitalsPrefix',
                                                )}
                                            </span>
                                            {note.vital_signs
                                                .blood_pressure && (
                                                <span className="rounded border border-border bg-background px-2 py-0.5 text-muted-foreground">
                                                    {t(
                                                        'admissions.show.bpLabel',
                                                    )}{' '}
                                                    <b className="text-foreground">
                                                        {
                                                            note.vital_signs
                                                                .blood_pressure
                                                        }
                                                    </b>{' '}
                                                    {t(
                                                        'admissions.show.bpUnit',
                                                    )}
                                                </span>
                                            )}
                                            {note.vital_signs.heart_rate && (
                                                <span className="rounded border border-border bg-background px-2 py-0.5 text-muted-foreground">
                                                    {t(
                                                        'admissions.show.hrLabel',
                                                    )}{' '}
                                                    <b className="text-foreground">
                                                        {
                                                            note.vital_signs
                                                                .heart_rate
                                                        }
                                                    </b>{' '}
                                                    {t(
                                                        'admissions.show.hrUnit',
                                                    )}
                                                </span>
                                            )}
                                            {note.vital_signs
                                                .respiratory_rate && (
                                                <span className="rounded border border-border bg-background px-2 py-0.5 text-muted-foreground">
                                                    {t(
                                                        'admissions.show.rrLabel',
                                                    )}{' '}
                                                    <b className="text-foreground">
                                                        {
                                                            note.vital_signs
                                                                .respiratory_rate
                                                        }
                                                    </b>{' '}
                                                    {t(
                                                        'admissions.show.rrUnit',
                                                    )}
                                                </span>
                                            )}
                                            {note.vital_signs.temperature && (
                                                <span className="rounded border border-border bg-background px-2 py-0.5 text-muted-foreground">
                                                    {t(
                                                        'admissions.show.tempLabel',
                                                    )}{' '}
                                                    <b className="text-foreground">
                                                        {
                                                            note.vital_signs
                                                                .temperature
                                                        }
                                                    </b>{' '}
                                                    {t(
                                                        'admissions.show.tempUnit',
                                                    )}
                                                </span>
                                            )}
                                            {note.vital_signs
                                                .oxygen_saturation && (
                                                <span className="rounded border border-border bg-background px-2 py-0.5 text-muted-foreground">
                                                    {t(
                                                        'admissions.show.spo2Label',
                                                    )}{' '}
                                                    <b className="text-foreground">
                                                        {
                                                            note.vital_signs
                                                                .oxygen_saturation
                                                        }
                                                    </b>{' '}
                                                    {t(
                                                        'admissions.show.spo2Unit',
                                                    )}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    {/* SOAP Grid */}
                                    <div className="grid grid-cols-1 gap-2 pt-1 text-xs sm:grid-cols-2">
                                        <div className="space-y-0.5">
                                            <span className="font-semibold text-foreground">
                                                {t('admissions.show.soapS')}
                                            </span>
                                            <p className="whitespace-pre-wrap text-muted-foreground">
                                                {note.subjective || '-'}
                                            </p>
                                        </div>
                                        <div className="space-y-0.5">
                                            <span className="font-semibold text-foreground">
                                                {t('admissions.show.soapO')}
                                            </span>
                                            <p className="whitespace-pre-wrap text-muted-foreground">
                                                {note.objective || '-'}
                                            </p>
                                        </div>
                                        <div className="space-y-0.5">
                                            <span className="font-semibold text-foreground">
                                                {t('admissions.show.soapA')}
                                            </span>
                                            <p className="whitespace-pre-wrap text-muted-foreground">
                                                {note.assessment || '-'}
                                            </p>
                                        </div>
                                        <div className="space-y-0.5">
                                            <span className="font-semibold text-foreground">
                                                {t('admissions.show.soapP')}
                                            </span>
                                            <p className="whitespace-pre-wrap text-muted-foreground">
                                                {note.plan || '-'}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Bed History */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <Clock className="size-5 text-primary" />
                        {t('admissions.show.bedHistoryTitle')}
                    </CardTitle>
                    <CardDescription>
                        {t('admissions.show.bedHistoryDesc')}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {!admission.assignments ||
                    admission.assignments.length === 0 ? (
                        <div className="p-4 text-center text-xs text-muted-foreground">
                            {t('admissions.show.noBedHistory')}
                        </div>
                    ) : (
                        <div className="space-y-2">
                            {admission.assignments.map((assignment) => (
                                <div
                                    key={assignment.id}
                                    className="flex flex-wrap items-center justify-between rounded-lg border border-border bg-card p-3 text-xs"
                                >
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2 font-medium text-foreground">
                                            <BedDouble className="size-3.5 text-muted-foreground" />
                                            {assignment.bed
                                                ? t(
                                                      'admissions.show.bedRoomFormat',
                                                      {
                                                          room: assignment.bed
                                                              .room_name,
                                                          number: assignment.bed
                                                              .bed_number,
                                                      },
                                                  )
                                                : t(
                                                      'admissions.show.bedLabelFallback',
                                                  )}
                                            {assignment.bed && (
                                                <Badge
                                                    variant="outline"
                                                    className="text-xs uppercase"
                                                >
                                                    {t(
                                                        `bedClasses.${assignment.bed.class}`,
                                                        {
                                                            defaultValue:
                                                                assignment.bed.class.replace(
                                                                    '_',
                                                                    ' ',
                                                                ),
                                                        },
                                                    )}
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="text-muted-foreground">
                                            {t('admissions.show.reasonPrefix', {
                                                reason:
                                                    assignment.reason ||
                                                    t(
                                                        'admissions.show.initialAdmissionReason',
                                                    ),
                                            })}
                                        </div>
                                    </div>

                                    <div className="text-right text-xs text-muted-foreground">
                                        <div>
                                            {t(
                                                'admissions.show.assignedAtPrefix',
                                            )}{' '}
                                            <b className="text-foreground">
                                                {formatDateTime(
                                                    assignment.assigned_at,
                                                )}
                                            </b>
                                        </div>
                                        <div>
                                            {t(
                                                'admissions.show.releasedAtPrefix',
                                            )}{' '}
                                            {assignment.released_at ? (
                                                <b className="text-foreground">
                                                    {formatDateTime(
                                                        assignment.released_at,
                                                    )}
                                                </b>
                                            ) : (
                                                <span className="font-medium text-primary">
                                                    {t(
                                                        'admissions.show.currentAssignmentLabel',
                                                    )}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Dialogs */}
            <TransferBedDialog
                open={transferOpen}
                onOpenChange={setTransferOpen}
                admission={admission}
                availableBeds={availableBeds}
            />

            <DischargeDialog
                open={dischargeOpen}
                onOpenChange={setDischargeOpen}
                admission={admission}
            />

            <DailyNoteDialog
                open={dailyNoteOpen}
                onOpenChange={setDailyNoteOpen}
                admission={admission}
            />
        </div>
    );
}
