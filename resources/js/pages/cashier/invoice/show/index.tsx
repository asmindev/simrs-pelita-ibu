import { Head, Link } from '@inertiajs/react';
import type { TFunction } from 'i18next';
import {
    ArrowLeft,
    FileText,
    Printer,
    Receipt,
    Wallet,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { formatCurrency, formatDateTime } from '@/shared/lib/format';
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

import type { Invoice, InvoiceItem } from '../../types/cashier';
import { InvoiceStatusBadge } from '../components/invoice-status-badge';
import { PaymentDialog } from '../components/payment-dialog';
import { VoidInvoiceDialog } from './components/void-invoice-dialog';

type Props = {
    invoice: Invoice;
};

function getItemTypeBadge(
    type: InvoiceItem['item_type'],
    t: TFunction<'cashier'>,
) {
    switch (type) {
        case 'registration':
            return (
                <Badge variant="outline" className="text-[11px]">
                    {t('itemTypes.registration')}
                </Badge>
            );
        case 'consultation':
            return (
                <Badge variant="secondary" className="text-[11px]">
                    {t('itemTypes.consultation')}
                </Badge>
            );
        case 'tariff':
            return (
                <Badge variant="secondary" className="text-[11px]">
                    {t('itemTypes.tariff')}
                </Badge>
            );
        case 'drug':
            return (
                <Badge variant="default" className="text-[11px]">
                    {t('itemTypes.drug')}
                </Badge>
            );
        default:
            return (
                <Badge variant="outline" className="text-[11px]">
                    {t('itemTypes.other')}
                </Badge>
            );
    }
}

export default function InvoiceShowIndex({ invoice }: Props) {
    const { t } = useTranslation('cashier');
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const [isVoidOpen, setIsVoidOpen] = useState(false);

    const remainingBalance = Math.max(
        0,
        invoice.total_amount - invoice.paid_amount,
    );

    function handlePrint() {
        window.print();
    }

    return (
        <div className="space-y-6">
            <Head
                title={t('invoices.showPageTitle', {
                    number: invoice.invoice_number,
                })}
            />

            {/* Back Button & Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button
                    variant="ghost"
                    size="sm"
                    className="w-fit text-xs text-muted-foreground hover:text-foreground"
                    asChild
                >
                    <Link href={route('cashier.invoices.index')}>
                        <ArrowLeft className="mr-1.5 size-3.5" />
                        {t('invoices.show.backToList')}
                    </Link>
                </Button>

                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 gap-1.5 text-xs font-medium"
                        asChild
                    >
                        <Link
                            href={route(
                                'cashier.invoices.payments.index',
                                invoice.id,
                            )}
                        >
                            <Receipt className="size-3.5" />
                            <span>{t('invoices.show.paymentHistory')}</span>
                            {(invoice.payments?.length ?? 0) > 0 && (
                                <Badge
                                    variant="secondary"
                                    className="px-1.5 py-0 font-mono text-[10px]"
                                >
                                    {invoice.payments?.length}
                                </Badge>
                            )}
                        </Link>
                    </Button>

                    <Button
                        variant="outline"
                        size="sm"
                        className="h-8 text-xs font-medium"
                        onClick={handlePrint}
                    >
                        <Printer className="mr-1.5 size-3.5" />
                        {t('invoices.show.printReceipt')}
                    </Button>

                    {invoice.status !== 'paid' &&
                        invoice.status !== 'voided' && (
                            <Button
                                size="sm"
                                className="h-8 text-xs font-medium"
                                onClick={() => setIsPaymentOpen(true)}
                            >
                                <Wallet className="mr-1.5 size-3.5" />
                                {t('invoices.show.payButton')}
                            </Button>
                        )}

                    {invoice.status !== 'voided' &&
                        invoice.paid_amount === 0 && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 text-xs text-destructive hover:bg-destructive/10"
                                onClick={() => setIsVoidOpen(true)}
                            >
                                <XCircle className="mr-1.5 size-3.5" />
                                {t('invoices.show.voidButton')}
                            </Button>
                        )}
                </div>
            </div>

            {/* Ringkasan Invoice Card */}
            <Card className="border-border">
                <CardHeader className="flex flex-col gap-2 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <CardTitle className="font-mono text-lg font-bold">
                                {invoice.invoice_number}
                            </CardTitle>
                            <InvoiceStatusBadge status={invoice.status} />
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {t('invoices.show.encounterPrefix')}{' '}
                            <span className="font-mono font-medium">
                                {invoice.encounter?.encounter_number}
                            </span>{' '}
                            &bull;{' '}
                            {t('invoices.show.createdAt', {
                                date: formatDateTime(invoice.created_at),
                            })}
                        </p>
                    </div>

                    <div className="text-right">
                        <div className="text-xs text-muted-foreground">
                            {t('invoices.show.totalBillLabel')}
                        </div>
                        <div className="text-xl font-bold text-foreground">
                            {formatCurrency(invoice.total_amount)}
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="grid grid-cols-1 gap-4 border-t border-border pt-4 text-xs sm:grid-cols-3">
                    <div className="space-y-1">
                        <span className="text-muted-foreground">
                            {t('invoices.show.patientData')}
                        </span>
                        <div className="font-semibold text-foreground">
                            {invoice.patient?.name}
                        </div>
                        <div className="font-mono text-muted-foreground">
                            {t('invoices.show.mrnGender', {
                                mrn:
                                    invoice.patient?.medical_record_number ??
                                    '-',
                                gender:
                                    invoice.patient?.gender === 'M'
                                        ? t('invoices.show.genderMale')
                                        : t('invoices.show.genderFemale'),
                            })}
                        </div>
                    </div>

                    <div className="space-y-1">
                        <span className="text-muted-foreground">
                            {t('invoices.show.medicalService')}
                        </span>
                        <div className="font-semibold text-foreground">
                            {invoice.encounter?.unit?.name ??
                                t('invoices.show.fallbackUnit')}
                        </div>
                        <div className="text-muted-foreground">
                            {t('invoices.show.doctorPrefix', {
                                name: invoice.encounter?.doctor?.name ?? '-',
                            })}
                        </div>
                    </div>

                    <div className="space-y-1">
                        <span className="text-muted-foreground">
                            {t('invoices.show.guarantorLabel')}
                        </span>
                        <div className="font-semibold text-foreground">
                            {invoice.guarantor?.name ??
                                t('invoices.show.fallbackGuarantor')}
                        </div>
                        <div className="text-muted-foreground">
                            {t('invoices.show.typePrefix', {
                                type:
                                    invoice.guarantor?.type ??
                                    t('invoices.show.fallbackType'),
                            })}
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Rincian Item Tagihan */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-sm font-semibold">
                        <FileText className="size-4 text-muted-foreground" />
                        {t('invoices.show.itemsTitle')}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="text-xs">
                                    {t('invoices.show.table.no')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('invoices.show.table.category')}
                                </TableHead>
                                <TableHead className="text-xs">
                                    {t('invoices.show.table.description')}
                                </TableHead>
                                <TableHead className="text-right text-xs">
                                    {t('invoices.show.table.unitPrice')}
                                </TableHead>
                                <TableHead className="text-center text-xs">
                                    {t('invoices.show.table.quantity')}
                                </TableHead>
                                <TableHead className="text-right text-xs">
                                    {t('invoices.show.table.total')}
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {!invoice.items || invoice.items.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={6}
                                        className="h-24 text-center text-xs text-muted-foreground"
                                    >
                                        {t('invoices.show.emptyItems')}
                                    </TableCell>
                                </TableRow>
                            ) : (
                                invoice.items.map((item, idx) => (
                                    <TableRow key={item.id}>
                                        <TableCell className="font-mono text-xs text-muted-foreground">
                                            {idx + 1}
                                        </TableCell>
                                        <TableCell>
                                            {getItemTypeBadge(
                                                item.item_type,
                                                t,
                                            )}
                                        </TableCell>
                                        <TableCell className="text-xs">
                                            <div className="font-medium text-foreground">
                                                {item.name}
                                            </div>
                                            {item.notes && (
                                                <div className="text-[11px] text-muted-foreground">
                                                    {item.notes}
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell className="text-right font-mono text-xs">
                                            {formatCurrency(item.unit_price)}
                                        </TableCell>
                                        <TableCell className="text-center font-mono text-xs">
                                            {item.quantity}
                                        </TableCell>
                                        <TableCell className="text-right font-mono text-xs font-semibold">
                                            {formatCurrency(item.total)}
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>

                    {/* Ringkasan Perhitungan */}
                    <div className="flex justify-end border-t border-border p-4">
                        <div className="w-full max-w-xs space-y-2 text-xs">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">
                                    {t('invoices.show.summary.subtotal')}
                                </span>
                                <span className="font-mono">
                                    {formatCurrency(invoice.subtotal)}
                                </span>
                            </div>
                            {invoice.discount_amount > 0 && (
                                <div className="flex justify-between text-destructive">
                                    <span>
                                        {t('invoices.show.summary.discount')}
                                    </span>
                                    <span className="font-mono">
                                        -
                                        {formatCurrency(
                                            invoice.discount_amount,
                                        )}
                                    </span>
                                </div>
                            )}
                            <div className="flex justify-between border-t border-border pt-2 text-sm font-bold">
                                <span>{t('invoices.show.summary.total')}</span>
                                <span>
                                    {formatCurrency(invoice.total_amount)}
                                </span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>{t('invoices.show.summary.paid')}</span>
                                <span className="font-mono font-medium">
                                    {formatCurrency(invoice.paid_amount)}
                                </span>
                            </div>
                            <div className="flex justify-between border-t border-border pt-2 text-base font-bold text-primary">
                                <span>
                                    {t('invoices.show.summary.remaining')}
                                </span>
                                <span>{formatCurrency(remainingBalance)}</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Dialog Pembayaran */}
            <PaymentDialog
                invoice={invoice}
                open={isPaymentOpen}
                onOpenChange={setIsPaymentOpen}
            />

            {/* Dialog Batalkan (Void) Invoice */}
            <VoidInvoiceDialog
                invoice={invoice}
                open={isVoidOpen}
                onOpenChange={setIsVoidOpen}
            />
        </div>
    );
}
