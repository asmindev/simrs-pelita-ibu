import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, Pill, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import type { FormEvent } from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Can } from '@/shared/components/can';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/shared/ui/dialog';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/shared/ui/table';
import { Textarea } from '@/shared/ui/textarea';

import type { DispensingRecord, Prescription } from '../../types/pharmacy';
import { PrescriptionStatusBadge } from '../components/prescription-status-badge';

type Props = {
    prescription: Prescription;
};

export default function PrescriptionShow({ prescription }: Props) {
    const { t } = useTranslation('pharmacy');
    const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
    const [returnDialogOpen, setReturnDialogOpen] = useState(false);
    const [selectedDispensing, setSelectedDispensing] =
        useState<DispensingRecord | null>(null);

    // Form Verifikasi
    const verifyForm = useForm({
        verification_notes:
            prescription.verification_notes ||
            t('prescriptions.show.defaultVerificationNotes'),
    });

    // Form Dispensing
    const dispenseForm = useForm({
        notes: '',
    });

    // Form Batal
    const cancelForm = useForm({
        cancel_reason: '',
    });

    // Form Retur
    const returnForm = useForm({
        dispensing_id: 0,
        quantity: 1,
        reason: '',
    });

    const handleVerify = (e: FormEvent) => {
        e.preventDefault();
        verifyForm.post(
            route('pharmacy.prescriptions.verify', prescription.id),
        );
    };

    const handleDispense = (e: FormEvent) => {
        e.preventDefault();
        dispenseForm.post(
            route('pharmacy.prescriptions.dispense', prescription.id),
        );
    };

    const handleCancel = (e: FormEvent) => {
        e.preventDefault();
        cancelForm.post(
            route('pharmacy.prescriptions.cancel', prescription.id),
            {
                onSuccess: () => setCancelDialogOpen(false),
            },
        );
    };

    const openReturnDialog = (dispensing: DispensingRecord) => {
        setSelectedDispensing(dispensing);
        returnForm.setData({
            dispensing_id: dispensing.id,
            quantity: 1,
            reason: '',
        });
        setReturnDialogOpen(true);
    };

    const handleReturn = (e: FormEvent) => {
        e.preventDefault();
        returnForm.post(
            route('pharmacy.prescriptions.return', prescription.id),
            {
                onSuccess: () => setReturnDialogOpen(false),
            },
        );
    };

    const items = prescription.items || [];
    const returns = prescription.returns || [];

    return (
        <div className="space-y-4">
            <Head
                title={t('prescriptions.showPageTitle', {
                    number: prescription.prescription_number,
                })}
            />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-base font-bold text-foreground">
                        {t('prescriptions.show.headerTitle', {
                            number: prescription.prescription_number,
                        })}
                    </h2>
                    <p className="text-xs text-muted-foreground">
                        {t('prescriptions.show.headerSubtitle')}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 text-xs font-medium"
                    >
                        <Link href={route('pharmacy.prescriptions.index')}>
                            <ArrowLeft className="size-3.5" />
                            {t('prescriptions.show.backToList')}
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Status & Identitas Pasien */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-border bg-card md:col-span-2">
                    <CardHeader className="border-b border-border pb-3">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-base font-semibold text-foreground">
                                {t('prescriptions.show.patientCardTitle')}
                            </CardTitle>
                            <PrescriptionStatusBadge
                                status={prescription.status}
                            />
                        </div>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <div className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-4">
                            <div>
                                <span className="text-xs text-muted-foreground">
                                    {t('prescriptions.show.patientName')}
                                </span>
                                <div className="font-semibold text-foreground">
                                    {prescription.patient?.name}
                                </div>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground">
                                    {t('prescriptions.show.mrn')}
                                </span>
                                <div className="font-mono text-sm font-medium text-foreground">
                                    {
                                        prescription.patient
                                            ?.medical_record_number
                                    }
                                </div>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground">
                                    {t('prescriptions.show.prescriber')}
                                </span>
                                <div className="font-medium text-foreground">
                                    {prescription.doctor?.name || '-'}
                                </div>
                            </div>
                            <div>
                                <span className="text-xs text-muted-foreground">
                                    {t('prescriptions.show.unit')}
                                </span>
                                <div className="font-medium text-foreground">
                                    {prescription.unit?.name || '-'}
                                </div>
                            </div>
                        </div>

                        {prescription.notes && (
                            <div className="mt-4 rounded-md border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
                                <span className="font-semibold text-foreground">
                                    {t('prescriptions.show.doctorNotes')}{' '}
                                </span>
                                {prescription.notes}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="border-border bg-card">
                    <CardHeader className="border-b border-border pb-3">
                        <CardTitle className="text-base font-semibold text-foreground">
                            {t('prescriptions.show.workflowCardTitle')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 pt-4 text-xs">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">
                                {t('prescriptions.show.issuedAt')}
                            </span>
                            <span className="font-medium text-foreground">
                                {new Date(
                                    prescription.created_at,
                                ).toLocaleString('id-ID')}
                            </span>
                        </div>
                        {prescription.verified_at && (
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                    {t('prescriptions.show.verifiedAt')}
                                </span>
                                <span className="font-medium text-foreground">
                                    {new Date(
                                        prescription.verified_at,
                                    ).toLocaleString('id-ID')}
                                </span>
                            </div>
                        )}
                        {prescription.pharmacist && (
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                    {t('prescriptions.show.pharmacist')}
                                </span>
                                <span className="font-medium text-foreground">
                                    {prescription.pharmacist.name}
                                </span>
                            </div>
                        )}
                        {prescription.dispensed_at && (
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                    {t('prescriptions.show.dispensedAt')}
                                </span>
                                <span className="font-medium text-foreground">
                                    {new Date(
                                        prescription.dispensed_at,
                                    ).toLocaleString('id-ID')}
                                </span>
                            </div>
                        )}
                        {prescription.cancel_reason && (
                            <div className="rounded border border-destructive/30 bg-destructive/10 p-2 text-destructive">
                                <span className="font-semibold">
                                    {t(
                                        'prescriptions.show.cancelledPrefix',
                                    )}{' '}
                                </span>
                                {prescription.cancel_reason}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Rincian Obat yang Diresepkan */}
            <Card className="border-border bg-card">
                <CardHeader className="border-b border-border pb-3">
                    <CardTitle className="text-base font-semibold text-foreground">
                        {t('prescriptions.show.itemsCardTitle')}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-b border-border bg-muted/40 hover:bg-muted/40">
                                <TableHead className="w-12">
                                    {t('prescriptions.show.table.no')}
                                </TableHead>
                                <TableHead>
                                    {t('prescriptions.show.table.drugName')}
                                </TableHead>
                                <TableHead>
                                    {t('prescriptions.show.table.signaDosage')}
                                </TableHead>
                                <TableHead>
                                    {t('prescriptions.show.table.instructions')}
                                </TableHead>
                                <TableHead className="text-center">
                                    {t(
                                        'prescriptions.show.table.prescribedQty',
                                    )}
                                </TableHead>
                                <TableHead className="text-center">
                                    {t('prescriptions.show.table.dispensedQty')}
                                </TableHead>
                                <TableHead>
                                    {t(
                                        'prescriptions.show.table.availableBatches',
                                    )}
                                </TableHead>
                                <TableHead className="text-right">
                                    {t('prescriptions.show.table.status')}
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {items.map((item, idx) => {
                                const batches = item.product?.batches || [];
                                const totalAvailable = batches.reduce(
                                    (acc, b) => acc + b.current_quantity,
                                    0,
                                );

                                return (
                                    <TableRow
                                        key={item.id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <TableCell className="font-mono text-xs">
                                            {idx + 1}
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-semibold text-foreground">
                                                {item.product?.name}
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {item.product?.form} •{' '}
                                                {item.product?.unit_of_measure}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="text-sm font-medium">
                                                {item.frequency} ({item.dosage})
                                            </div>
                                            <div className="text-xs text-muted-foreground">
                                                {t(
                                                    'prescriptions.show.table.routePrefix',
                                                    { route: item.route },
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-xs">
                                            {item.instructions || '-'}
                                        </TableCell>
                                        <TableCell className="text-center font-semibold">
                                            {item.quantity}{' '}
                                            {item.product?.unit_of_measure}
                                        </TableCell>
                                        <TableCell className="text-center font-mono text-sm">
                                            {item.dispensed_quantity}{' '}
                                            {item.product?.unit_of_measure}
                                        </TableCell>
                                        <TableCell>
                                            {batches.length === 0 ? (
                                                <Badge
                                                    variant="outline"
                                                    className="border-destructive text-[11px] text-destructive"
                                                >
                                                    {t(
                                                        'prescriptions.show.table.outOfStock',
                                                    )}
                                                </Badge>
                                            ) : (
                                                <div className="space-y-1">
                                                    <div className="flex flex-wrap gap-1">
                                                        {batches.map((b) => (
                                                            <Badge
                                                                key={b.id}
                                                                variant="outline"
                                                                className="text-[11px] font-normal"
                                                            >
                                                                {t(
                                                                    'prescriptions.show.table.batchAvailable',
                                                                    {
                                                                        batch: b.batch_number,
                                                                        qty: b.current_quantity,
                                                                        exp: b.expiry_date,
                                                                    },
                                                                )}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                    <div className="text-[11px] text-muted-foreground">
                                                        {t(
                                                            'prescriptions.show.table.totalPrefix',
                                                        )}{' '}
                                                        <span
                                                            className={
                                                                totalAvailable >=
                                                                item.quantity
                                                                    ? 'font-semibold text-foreground'
                                                                    : 'font-semibold text-destructive'
                                                            }
                                                        >
                                                            {totalAvailable}
                                                        </span>
                                                    </div>
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {item.status === 'dispensed' ? (
                                                <Badge
                                                    variant="default"
                                                    className="text-xs"
                                                >
                                                    {t(
                                                        'prescriptions.show.table.statusDispensed',
                                                    )}
                                                </Badge>
                                            ) : (
                                                <Badge
                                                    variant="secondary"
                                                    className="text-xs"
                                                >
                                                    {t(
                                                        'prescriptions.show.table.statusWaiting',
                                                    )}
                                                </Badge>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Riwayat Batch yang Telah Diserahkan (Dispensing) */}
            {prescription.status === 'dispensed' && (
                <Card className="border-border bg-card">
                    <CardHeader className="border-b border-border pb-3">
                        <CardTitle className="text-base font-semibold text-foreground">
                            {t('prescriptions.show.dispensingCardTitle')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-b border-border bg-muted/40 hover:bg-muted/40">
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.dispensingTable.drugName',
                                        )}
                                    </TableHead>
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.dispensingTable.usedBatch',
                                        )}
                                    </TableHead>
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.dispensingTable.dispensedQty',
                                        )}
                                    </TableHead>
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.dispensingTable.timeAndOfficer',
                                        )}
                                    </TableHead>
                                    <TableHead className="text-right">
                                        {t(
                                            'prescriptions.show.dispensingTable.action',
                                        )}
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {items.flatMap((item) =>
                                    (item.dispensings || []).map((disp) => (
                                        <TableRow
                                            key={disp.id}
                                            className="transition-colors hover:bg-muted/30"
                                        >
                                            <TableCell className="font-semibold text-foreground">
                                                {item.product?.name}
                                            </TableCell>
                                            <TableCell className="font-mono text-xs">
                                                {
                                                    disp.product_batch
                                                        ?.batch_number
                                                }{' '}
                                                (EXP:{' '}
                                                {
                                                    disp.product_batch
                                                        ?.expiry_date
                                                }
                                                )
                                            </TableCell>
                                            <TableCell className="font-semibold">
                                                {disp.quantity}{' '}
                                                {item.product?.unit_of_measure}
                                            </TableCell>
                                            <TableCell className="text-xs text-muted-foreground">
                                                {new Date(
                                                    disp.dispensed_at,
                                                ).toLocaleString('id-ID')}{' '}
                                                {t(
                                                    'prescriptions.show.dispensingTable.byOfficer',
                                                    {
                                                        name:
                                                            disp.dispenser
                                                                ?.name || '-',
                                                    },
                                                )}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Can permission="pharmacy.return.create">
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            openReturnDialog(
                                                                disp,
                                                            )
                                                        }
                                                    >
                                                        <RotateCcw className="mr-1.5 size-3.5" />
                                                        {t(
                                                            'prescriptions.show.dispensingTable.returnButton',
                                                        )}
                                                    </Button>
                                                </Can>
                                            </TableCell>
                                        </TableRow>
                                    )),
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}

            {/* Riwayat Retur yang Pernah Dicatat */}
            {returns.length > 0 && (
                <Card className="border-border bg-card">
                    <CardHeader className="border-b border-border pb-3">
                        <CardTitle className="text-base font-semibold text-foreground">
                            {t('prescriptions.show.returnCardTitle')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-b border-border bg-muted/40 hover:bg-muted/40">
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.returnTable.batch',
                                        )}
                                    </TableHead>
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.returnTable.returnedQty',
                                        )}
                                    </TableHead>
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.returnTable.reason',
                                        )}
                                    </TableHead>
                                    <TableHead>
                                        {t(
                                            'prescriptions.show.returnTable.timeAndOfficer',
                                        )}
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {returns.map((ret) => (
                                    <TableRow key={ret.id}>
                                        <TableCell className="font-mono text-xs font-semibold">
                                            {ret.product_batch?.batch_number}
                                        </TableCell>
                                        <TableCell className="font-semibold text-foreground">
                                            {t(
                                                'prescriptions.show.returnTable.unitSuffix',
                                                { qty: ret.quantity },
                                            )}
                                        </TableCell>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {ret.return_reason}
                                        </TableCell>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {new Date(
                                                ret.returned_at,
                                            ).toLocaleString('id-ID')}{' '}
                                            {t(
                                                'prescriptions.show.returnTable.byOfficer',
                                                {
                                                    name:
                                                        ret.returned_by_user
                                                            ?.name || '-',
                                                },
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )}

            {/* Panel Aksi Apoteker */}
            <div className="space-y-4">
                {prescription.status === 'submitted' && (
                    <Card className="border-border bg-card">
                        <CardHeader className="border-b border-border pb-3">
                            <CardTitle className="text-base font-semibold text-foreground">
                                {t('prescriptions.show.verifyCardTitle')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <form onSubmit={handleVerify} className="space-y-4">
                                <div className="space-y-1.5">
                                    <Label
                                        htmlFor="verify-notes"
                                        className="text-xs font-medium"
                                    >
                                        {t(
                                            'prescriptions.show.verifyNotesLabel',
                                        )}
                                    </Label>
                                    <Textarea
                                        id="verify-notes"
                                        value={
                                            verifyForm.data.verification_notes
                                        }
                                        onChange={(e) =>
                                            verifyForm.setData(
                                                'verification_notes',
                                                e.target.value,
                                            )
                                        }
                                        rows={3}
                                        className="bg-background text-sm"
                                        placeholder={t(
                                            'prescriptions.show.verifyNotesPlaceholder',
                                        )}
                                    />
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                                    <Can permission="pharmacy.prescription.verify">
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            onClick={() =>
                                                setCancelDialogOpen(true)
                                            }
                                        >
                                            <XCircle className="mr-1.5 size-4" />
                                            {t(
                                                'prescriptions.show.cancelButton',
                                            )}
                                        </Button>
                                    </Can>

                                    <Can permission="pharmacy.prescription.verify">
                                        <Button
                                            type="submit"
                                            disabled={verifyForm.processing}
                                        >
                                            <ShieldCheck className="mr-1.5 size-4" />
                                            {t(
                                                'prescriptions.show.verifySubmit',
                                            )}
                                        </Button>
                                    </Can>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}

                {prescription.status === 'verified' && (
                    <Card className="border-border bg-card">
                        <CardHeader className="border-b border-border pb-3">
                            <CardTitle className="text-base font-semibold text-foreground">
                                {t('prescriptions.show.dispenseCardTitle')}
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 pt-4">
                            <div className="rounded-md border border-border bg-muted/20 p-3 text-xs text-muted-foreground">
                                <p>
                                    {t(
                                        'prescriptions.show.dispenseNoticeBefore',
                                    )}{' '}
                                    <span className="font-semibold text-foreground">
                                        {t(
                                            'prescriptions.show.dispenseNoticeHighlight',
                                        )}
                                    </span>
                                    {t(
                                        'prescriptions.show.dispenseNoticeAfter',
                                    )}
                                </p>
                            </div>

                            <form
                                onSubmit={handleDispense}
                                className="space-y-4"
                            >
                                <div className="space-y-1.5">
                                    <Label
                                        htmlFor="dispense-notes"
                                        className="text-xs font-medium"
                                    >
                                        {t(
                                            'prescriptions.show.dispenseNotesLabel',
                                        )}
                                    </Label>
                                    <Input
                                        id="dispense-notes"
                                        value={dispenseForm.data.notes}
                                        onChange={(e) =>
                                            dispenseForm.setData(
                                                'notes',
                                                e.target.value,
                                            )
                                        }
                                        placeholder={t(
                                            'prescriptions.show.dispenseNotesPlaceholder',
                                        )}
                                        className="h-9 bg-background text-xs"
                                    />
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                                    <Can permission="pharmacy.prescription.verify">
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            onClick={() =>
                                                setCancelDialogOpen(true)
                                            }
                                        >
                                            <XCircle className="mr-1.5 size-4" />
                                            {t(
                                                'prescriptions.show.cancelButton',
                                            )}
                                        </Button>
                                    </Can>

                                    <Can permission="pharmacy.dispensing.create">
                                        <Button
                                            type="submit"
                                            disabled={dispenseForm.processing}
                                        >
                                            <Pill className="mr-1.5 size-4" />
                                            {t(
                                                'prescriptions.show.dispenseSubmit',
                                            )}
                                        </Button>
                                    </Can>
                                </div>
                            </form>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Modal Batalkan Resep */}
            <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {t('prescriptions.show.cancelModal.title')}
                        </DialogTitle>
                        <DialogDescription>
                            {t('prescriptions.show.cancelModal.description', {
                                number: prescription.prescription_number,
                            })}
                        </DialogDescription>
                    </DialogHeader>

                    <form onSubmit={handleCancel} className="space-y-4 py-2">
                        <div className="space-y-1.5">
                            <Label
                                htmlFor="cancel-reason"
                                className="text-xs font-medium"
                            >
                                {t(
                                    'prescriptions.show.cancelModal.reasonLabel',
                                )}
                            </Label>
                            <Textarea
                                id="cancel-reason"
                                value={cancelForm.data.cancel_reason}
                                onChange={(e) =>
                                    cancelForm.setData(
                                        'cancel_reason',
                                        e.target.value,
                                    )
                                }
                                placeholder={t(
                                    'prescriptions.show.cancelModal.reasonPlaceholder',
                                )}
                                rows={3}
                                className="bg-background text-sm"
                                required
                            />
                        </div>

                        <DialogFooter>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => setCancelDialogOpen(false)}
                            >
                                {t('prescriptions.show.cancelModal.close')}
                            </Button>
                            <Button
                                type="submit"
                                variant="destructive"
                                disabled={cancelForm.processing}
                            >
                                {t('prescriptions.show.cancelModal.submit')}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Modal Retur Obat */}
            <Dialog open={returnDialogOpen} onOpenChange={setReturnDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {t('prescriptions.show.returnModal.title')}
                        </DialogTitle>
                        <DialogDescription>
                            {t('prescriptions.show.returnModal.description')}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedDispensing && (
                        <form
                            onSubmit={handleReturn}
                            className="space-y-4 py-2"
                        >
                            <div className="space-y-1.5">
                                <Label className="text-xs font-medium">
                                    {t(
                                        'prescriptions.show.returnModal.quantityLabel',
                                        { max: selectedDispensing.quantity },
                                    )}
                                </Label>
                                <Input
                                    type="number"
                                    min={1}
                                    max={selectedDispensing.quantity}
                                    value={returnForm.data.quantity}
                                    onChange={(e) =>
                                        returnForm.setData(
                                            'quantity',
                                            Number(e.target.value),
                                        )
                                    }
                                    className="h-9 bg-background text-xs"
                                    required
                                />
                            </div>

                            <div className="space-y-1.5">
                                <Label
                                    htmlFor="return-reason"
                                    className="text-xs font-medium"
                                >
                                    {t(
                                        'prescriptions.show.returnModal.reasonLabel',
                                    )}
                                </Label>
                                <Textarea
                                    id="return-reason"
                                    value={returnForm.data.reason}
                                    onChange={(e) =>
                                        returnForm.setData(
                                            'reason',
                                            e.target.value,
                                        )
                                    }
                                    placeholder={t(
                                        'prescriptions.show.returnModal.reasonPlaceholder',
                                    )}
                                    rows={3}
                                    className="bg-background text-sm"
                                    required
                                />
                            </div>

                            <DialogFooter>
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setReturnDialogOpen(false)}
                                >
                                    {t('prescriptions.show.returnModal.cancel')}
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={returnForm.processing}
                                >
                                    {t('prescriptions.show.returnModal.submit')}
                                </Button>
                            </DialogFooter>
                        </form>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
