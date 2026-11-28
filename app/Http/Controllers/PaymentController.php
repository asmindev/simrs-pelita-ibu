<?php

namespace App\Http\Controllers;

use App\Http\Requests\RecordPaymentRequest;
use App\Http\Requests\RefundPaymentRequest;
use App\Models\Invoice;
use App\Services\PaymentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class PaymentController extends Controller
{
    public function __construct(
        protected PaymentService $paymentService
    ) {}

    public function index(Invoice $invoice): Response
    {
        Gate::authorize('view', $invoice);

        $invoice->load([
            'patient',
            'encounter.unit',
            'encounter.doctor',
            'guarantor',
            'payments.receivedBy',
        ]);

        return Inertia::render('cashier/invoice/payment/index', [
            'invoice' => $invoice,
        ]);
    }

    public function store(RecordPaymentRequest $request, Invoice $invoice): RedirectResponse
    {
        Gate::authorize('pay', $invoice);

        $payment = $this->paymentService->recordPayment(
            $invoice,
            $request->validated(),
            $request->user()
        );

        $msg = __('cashier.payments.recorded', ['number' => $payment->payment_number]);
        if ($payment->change_amount > 0) {
            $msg .= __('cashier.payments.change_suffix', ['amount' => number_format($payment->change_amount, 0, ',', '.')]);
        }

        return back()->with('success', $msg);
    }

    public function refund(RefundPaymentRequest $request, Invoice $invoice): RedirectResponse
    {
        Gate::authorize('refund', $invoice);

        $refund = $this->paymentService->processRefund(
            $invoice,
            (float) $request->validated('amount'),
            $request->validated('reason'),
            $request->user()
        );

        return back()->with('success', __('cashier.payments.refund_processed', [
            'number' => $refund->refund_number,
            'amount' => number_format($refund->amount, 0, ',', '.'),
        ]));
    }
}
