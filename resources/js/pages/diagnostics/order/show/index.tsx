import { Head, Link, router } from '@inertiajs/react';
import {
    AlertTriangle,
    ArrowLeft,
    CheckCircle2,
    Download,
    FileText,
    Plus,
    Printer,
    ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { formatDateTime } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Badge } from '@/shared/ui/badge';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/shared/ui/table';

import type {
    DiagnosticOrder,
    DiagnosticOrderItem,
} from '../../types/diagnostics';
import {
    DiagnosticStatusBadge,
    DiagnosticTypeBadge,
} from '../components/order-status-badge';
import { InputResultDialog } from './components/input-result-dialog';

type Props = {
    order: DiagnosticOrder;
};

export default function DiagnosticOrderShowIndex({ order }: Props) {
    const { t } = useTranslation(['diagnostics', 'common']);
    const [isInputOpen, setIsInputOpen] = useState(false);
    const [selectedItem, setSelectedItem] =
        useState<DiagnosticOrderItem | null>(null);

    function handleOpenItemInput(item: DiagnosticOrderItem) {
        setSelectedItem(item);
        setIsInputOpen(true);
    }

    function handleComplete() {
        if (confirm(t('show.confirmComplete'))) {
            router.post(route('diagnostics.orders.complete', order.id));
        }
    }

    const hasCriticalResults = order.results?.some((r) => r.is_critical);

    return (
        <div className="space-y-6">
            <Head title={t('head.showTitle', { number: order.order_number })} />

            {/* Back Button & Actions */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button
                    variant="ghost"
                    size="sm"
                    className="w-fit text-xs text-muted-foreground hover:text-foreground"
                    asChild
                >
                    <Link href={route('diagnostics.orders.index')}>
                        <ArrowLeft className="mr-1.5 size-3.5" />
                        {t('show.backToList')}
                    </Link>
                </Button>

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs font-medium"
                        onClick={() => window.print()}
                    >
                        <Printer className="mr-1.5 size-3.5" />
                        {t('show.printResultSheet')}
                    </Button>

                    {order.status !== 'completed' &&
                        order.status !== 'cancelled' && (
                            <>
                                <Button
                                    size="sm"
                                    className="h-8 text-xs font-medium"
                                    onClick={() => {
                                        setSelectedItem(null);
                                        setIsInputOpen(true);
                                    }}
                                >
                                    <Plus className="mr-1.5 size-3.5" />
                                    {t('show.inputResultButton')}
                                </Button>

                                {order.results && order.results.length > 0 && (
                                    <Button
                                        variant="default"
                                        size="sm"
                                        className="h-8 text-xs font-medium"
                                        onClick={handleComplete}
                                    >
                                        <ShieldCheck className="mr-1.5 size-3.5" />
                                        {t('show.verifyAndRelease')}
                                    </Button>
                                )}
                            </>
                        )}
                </div>
            </div>

            {/* Critical Value Alert Banner */}
            {hasCriticalResults && (
                <div className="space-y-1 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-xs">
                    <div className="flex items-center gap-2 text-sm font-bold text-destructive">
                        <AlertTriangle className="size-4.5" />
                        {t('show.criticalAlertTitle')}
                    </div>
                    <p className="text-muted-foreground">
                        {t('show.criticalAlertDesc')}
                    </p>
                </div>
            )}

            {/* Order Info Card */}
            <Card>
                <CardHeader className="flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <CardTitle className="font-mono text-lg font-bold">
                                {order.order_number}
                            </CardTitle>
                            <DiagnosticTypeBadge type={order.type} />
                            <DiagnosticStatusBadge status={order.status} />
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {t('show.visitPrefix')}{' '}
                            <span className="font-mono font-medium">
                                {order.encounter?.encounter_number}
                            </span>{' '}
                            &bull; {t('show.createdAtPrefix')}{' '}
                            {formatDateTime(order.created_at)}
                        </p>
                    </div>

                    {order.completed_at && (
                        <div className="text-right text-xs">
                            <div className="text-muted-foreground">
                                {t('show.verifiedAtLabel')}
                            </div>
                            <div className="font-medium text-foreground">
                                {formatDateTime(order.completed_at)}
                            </div>
                        </div>
                    )}
                </CardHeader>

                <CardContent className="grid grid-cols-1 gap-4 border-t border-border pt-4 text-xs sm:grid-cols-3">
                    <div className="space-y-1">
                        <span className="text-muted-foreground">
                            {t('show.patientDataLabel')}
                        </span>
                        <div className="font-semibold text-foreground">
                            {order.patient?.name}
                        </div>
                        <div className="font-mono text-muted-foreground">
                            {t('show.mrnPrefix')}{' '}
                            {order.patient?.medical_record_number} &bull;{' '}
                            {order.patient?.gender === 'M' ||
                            order.patient?.gender === 'male'
                                ? t('common:enums.gender.male')
                                : t('common:enums.gender.female')}
                        </div>
                    </div>

                    <div className="space-y-1">
                        <span className="text-muted-foreground">
                            {t('show.doctorUnitLabel')}
                        </span>
                        <div className="font-semibold text-foreground">
                            {order.doctor?.name ?? t('show.doctorFallback')}
                        </div>
                        <div className="text-muted-foreground">
                            {order.unit?.name ?? t('show.unitFallback')}
                        </div>
                    </div>

                    <div className="space-y-1">
                        <span className="text-muted-foreground">
                            {t('show.clinicalNotesLabel')}
                        </span>
                        <div className="text-foreground">
                            {order.clinical_notes ||
                                t('show.emptyClinicalNotes')}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Daftar Item Permintaan Pemeriksaan */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                        <FileText className="size-4 text-muted-foreground" />
                        {t('show.requestedItemsTitle')}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-xs">
                                    {t('show.itemColumns.number')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.itemColumns.testName')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.itemColumns.status')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.itemColumns.notes')}
                                </TableHead>
                                <TableHead className="text-right text-xs">
                                    {t('show.itemColumns.action')}
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {!order.items || order.items.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="h-16 text-center text-xs text-muted-foreground"
                                    >
                                        {t('show.emptyItems')}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                order.items.map((item, idx) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-mono text-xs text-muted-foreground">
                                            {idx + 1}
                                        </TableCell>
                                        <TableCell className="text-xs font-medium text-foreground">
                                            {item.test_name}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={
                                                    item.status === 'completed'
                                                        ? 'default'
                                                        : 'secondary'
                                                }
                                                className="text-[11px]"
                                            >
                                                {item.status === 'completed'
                                                    ? t(
                                                          'show.itemStatusCompleted',
                                                      )
                                                    : t(
                                                          'show.itemStatusPending',
                                                      )}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {item.notes || '-'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {order.status !== 'completed' && (
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-7 text-xs"
                                                    onClick={() =>
                                                        handleOpenItemInput(
                                                            item,
                                                        )
                                                    }
                                                >
                                                    {t(
                                                        'show.inputResultButton',
                                                    )}
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Rincian Hasil Pemeriksaan */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                        <CheckCircle2 className="size-4 text-primary" />
                        {t('show.resultsCardTitle')}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-xs">
                                    {t('show.resultColumns.parameter')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.resultColumns.resultValue')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.resultColumns.unit')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.resultColumns.referenceRange')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.resultColumns.interpretation')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('show.resultColumns.examiner')}
                                </TableHead>
                                <TableHead className="text-right text-xs">
                                    {t('show.resultColumns.attachment')}
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {!order.results || order.results.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={7}
                                        className="h-24 text-center text-xs text-muted-foreground"
                                    >
                                        {t('show.emptyResults')}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                order.results.map((res) => (
                                    <TableRow key={res.id}>
                                        <TableCell className="text-xs font-semibold text-foreground">
                                            <div className="flex items-center gap-1.5">
                                                {res.parameter_name}
                                                {res.is_critical && (
                                                    <Badge
                                                        variant="destructive"
                                                        className="px-1 py-0 text-[10px]"
                                                    >
                                                        {t(
                                                            'show.criticalBadge',
                                                        )}
                                                    </Badge>
                                                )}
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-mono text-xs font-bold text-foreground">
                                            {res.result_value}
                                        </TableCell>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {res.unit || '-'}
                                        </TableCell>
                                        <TableCell className="font-mono text-xs text-muted-foreground">
                                            {res.reference_range || '-'}
                                        </TableCell>
                                        <TableCell className="text-xs text-foreground">
                                            {res.interpretation || '-'}
                                        </TableCell>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {res.performed_by?.name ??
                                                t('show.examinerFallback')}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {res.attachment_path ? (
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-7 text-xs text-primary"
                                                    asChild
                                                >
                                                    <a
                                                        href={`/storage/${res.attachment_path}`}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                    >
                                                        <Download className="mr-1 size-3" />
                                                        {t(
                                                            'show.viewAttachment',
                                                        )}
                                                    </a>
                                                </Button>
                                            ) : (
                                                <span className="text-xs text-muted-foreground">
                                                    -
                                                </span>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Input Result Modal */}
            <InputResultDialog
                order={order}
                item={selectedItem}
                open={isInputOpen}
                onOpenChange={setIsInputOpen}
            />
        </div>
    );
}
