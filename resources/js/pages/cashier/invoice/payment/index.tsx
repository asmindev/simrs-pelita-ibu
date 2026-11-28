import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Plus } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';

import type { Invoice } from '../../types/cashier';
import { PaymentDialog } from '../components/payment-dialog';
import { InvoicePaymentSummary } from './components/invoice-payment-summary';
import { PaymentTable } from './components/payment-table';

interface Props {
    invoice: Invoice;
}

export default function InvoicePaymentIndex({ invoice }: Props) {
    const { t } = useTranslation('cashier');
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);

    return (
        <div className="space-y-6">
            <Head
                title={t('payments.pageTitle', {
                    number: invoice.invoice_number,
                })}
            />

            {/* Header & Back Action */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Button
                    variant="ghost"
                    size="sm"
                    className="w-fit text-xs text-muted-foreground hover:text-foreground"
                    asChild
                >
                    <Link href={route('cashier.invoices.show', invoice.id)}>
                        <ArrowLeft className="mr-1.5 size-3.5" />
                        {t('payments.backToInvoice')}
                    </Link>
                </Button>

                <div className="flex items-center gap-2">
                    {invoice.status !== 'paid' &&
                        invoice.status !== 'voided' && (
                            <Button
                                size="sm"
                                className="h-8 text-xs font-medium"
                                onClick={() => setIsPaymentOpen(true)}
                            >
                                <Plus className="mr-1.5 size-3.5" />
                                {t('payments.addPayment')}
                            </Button>
                        )}
                </div>
            </div>

            {/* Ringkasan Faktur */}
            <InvoicePaymentSummary invoice={invoice} />

            {/* Riwayat Pembayaran */}
            <PaymentTable payments={invoice.payments} />

            {/* Dialog Catat Pembayaran Baru */}
            <PaymentDialog
                invoice={invoice}
                open={isPaymentOpen}
                onOpenChange={setIsPaymentOpen}
            />
        </div>
    );
}
