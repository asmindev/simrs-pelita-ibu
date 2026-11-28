import { useForm } from '@inertiajs/react';
import { CheckCircle2, Wallet } from 'lucide-react';
import type { FormEvent } from 'react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { formatCurrency } from '@/shared/lib/format';
import { route } from '@/shared/lib/route';
import { Button } from '@/shared/ui/button';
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
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/shared/ui/select';

import type { Invoice } from '../../types/cashier';

type Props = {
    invoice: Invoice | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

export function PaymentDialog({ invoice, open, onOpenChange }: Props) {
    const { t } = useTranslation('cashier');
    const remainingBalance = invoice
        ? Math.max(0, invoice.total_amount - invoice.paid_amount)
        : 0;

    const { data, setData, post, processing, errors, reset } = useForm({
        method: 'cash',
        amount: '',
        reference_number: '',
        notes: '',
    });

    useEffect(() => {
        if (invoice) {
            const rem = Math.max(0, invoice.total_amount - invoice.paid_amount);
            setData({
                method: 'cash',
                amount: String(rem),
                reference_number: '',
                notes: '',
            });
        }
    }, [invoice]);

    if (!invoice) return null;

    const enteredAmount = Number(data.amount || 0);
    const changeAmount =
        data.method === 'cash'
            ? Math.max(0, enteredAmount - remainingBalance)
            : 0;

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        if (!invoice) return;

        post(route('cashier.invoices.payments.store', invoice.id), {
            onSuccess: () => {
                reset();
                onOpenChange(false);
            },
        });
    }

    function handlePayExact() {
        setData('amount', String(remainingBalance));
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        <Wallet className="size-5 text-primary" />
                        {t('payments.dialog.title')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('payments.dialog.description')}
                    </DialogDescription>
                </DialogHeader>

                {/* Ringkasan Tagihan */}
                <div className="space-y-1.5 rounded-lg border border-border bg-muted/40 p-3 text-xs">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">
                            {t('payments.dialog.invoiceNumber')}
                        </span>
                        <span className="font-mono font-semibold">
                            {invoice.invoice_number}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">
                            {t('payments.dialog.patientName')}
                        </span>
                        <span className="font-medium text-foreground">
                            {invoice.patient?.name}
                        </span>
                    </div>
                    <div className="flex justify-between border-t border-border pt-1">
                        <span className="font-medium text-muted-foreground">
                            {t('payments.dialog.remainingBalance')}
                        </span>
                        <span className="text-sm font-bold text-primary">
                            {formatCurrency(remainingBalance)}
                        </span>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                        <Label htmlFor="pay-method">
                            {t('payments.dialog.methodLabel')}{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <Select
                            value={data.method}
                            onValueChange={(val) => setData('method', val)}
                        >
                            <SelectTrigger
                                id="pay-method"
                                className="bg-background"
                            >
                                <SelectValue
                                    placeholder={t(
                                        'payments.dialog.methodPlaceholder',
                                    )}
                                />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="cash">
                                    {t('methods.cash')}
                                </SelectItem>
                                <SelectItem value="qris">
                                    {t('methods.qris')}
                                </SelectItem>
                                <SelectItem value="bank_transfer">
                                    {t('methods.bank_transfer')}
                                </SelectItem>
                                <SelectItem value="debit_card">
                                    {t('methods.debit_card')}
                                </SelectItem>
                                <SelectItem value="credit_card">
                                    {t('methods.credit_card')}
                                </SelectItem>
                            </SelectContent>
                        </Select>
                        {errors.method && (
                            <p className="text-xs text-destructive">
                                {errors.method}
                            </p>
                        )}
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex items-center justify-between">
                            <Label htmlFor="pay-amount">
                                {t('payments.dialog.amountLabel')}{' '}
                                <span className="text-destructive">*</span>
                            </Label>
                            <button
                                type="button"
                                onClick={handlePayExact}
                                className="text-[11px] font-medium text-primary hover:underline"
                            >
                                {t('payments.dialog.payExact', {
                                    amount: formatCurrency(remainingBalance),
                                })}
                            </button>
                        </div>
                        <Input
                            id="pay-amount"
                            type="number"
                            min={1}
                            value={data.amount}
                            onChange={(e) => setData('amount', e.target.value)}
                            placeholder="0"
                            className="bg-background text-base font-semibold"
                            required
                        />
                        {errors.amount && (
                            <p className="text-xs text-destructive">
                                {errors.amount}
                            </p>
                        )}
                    </div>

                    {/* Kalkulator Kembalian Tunai */}
                    {data.method === 'cash' && enteredAmount > 0 && (
                        <div className="flex items-center justify-between rounded-md border border-border bg-card p-2.5 text-xs">
                            <span className="font-medium text-muted-foreground">
                                {t('payments.dialog.changeLabel')}
                            </span>
                            <span className="font-mono text-sm font-bold text-foreground">
                                {formatCurrency(changeAmount)}
                            </span>
                        </div>
                    )}

                    {data.method !== 'cash' && (
                        <div className="space-y-1.5">
                            <Label htmlFor="pay-ref">
                                {t('payments.dialog.referenceLabel')}
                            </Label>
                            <Input
                                id="pay-ref"
                                value={data.reference_number}
                                onChange={(e) =>
                                    setData('reference_number', e.target.value)
                                }
                                placeholder={t(
                                    'payments.dialog.referencePlaceholder',
                                )}
                                className="bg-background text-xs"
                            />
                        </div>
                    )}

                    <DialogFooter className="gap-2 sm:gap-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            {t('payments.dialog.cancel')}
                        </Button>
                        <Button
                            type="submit"
                            disabled={processing || enteredAmount <= 0}
                            className="font-medium"
                        >
                            <CheckCircle2 className="mr-1.5 size-4" />
                            {processing
                                ? t('payments.dialog.submitting')
                                : t('payments.dialog.submit')}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
