
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseService, newRequestId } from '../../services/purchase.service';
import { ToastService } from '../../services/toast.service';
import {
  TempAccountInput,
  PAYMENT_METHODS,
  PurchaseAccount,
  PurchaseInvoice,
  PurchasePaymentRec,
} from '../../models/purchase.models';
import { todayIso } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';
import { AccountTransactionBoxComponent } from '../account-transaction-box/account-transaction-box.component';

/** Add a payment to a purchase, or edit an existing one. Accounts come from the database. */
@Component({
  selector: 'app-purchase-payment-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, AccountTransactionBoxComponent],
  template: `
    <div class="modal-backdrop" (click)="backdrop($event)">
      <div class="modal">
        <div class="modal-head">
          <h3>
            {{ payment ? 'Edit Payment' : 'Record Payment' }} —
            {{ invoice.displayId }}
          </h3>
          <button class="modal-close" (click)="closed.emit()">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <p class="muted" style="margin-bottom:12px;font-size:12.5px;">
            Payable To: <strong>{{ invoice.supplier?.fullName }}</strong> ·
            Remaining payable on this invoice:
            <strong>{{
              fmtMoney(invoice.payable?.remaining ?? invoice.closingArrears)
            }}</strong>
          </p>
          <div class="form-grid">
            <div class="field">
              <label>Amount</label>
              <input
                type="number"
                min="0"
                step="0.01"
                [(ngModel)]="form.amount"
              />
            </div>
            <div class="field">
              <label>Payment Date</label>
              <input
                type="date"
                [min]="invoice.dayKey"
                [(ngModel)]="form.date"
              />
            </div>
            <div class="field full">
              <app-account-transaction-box
                [supplierId]="invoice.supplierId"
                [supplierName]="invoice.supplier?.fullName || ''"
                [loaded]="loaded"
                [companyAccounts]="company"
                [supplierAccounts]="supplierAccts"
                [amount]="form.amount"
                [(senderAccountId)]="form.senderAccountId"
                [(receiverAccountId)]="form.receiverAccountId"
                [(senderTemp)]="form.senderTemp"
                [(receiverTemp)]="form.receiverTemp"
                [autoSelect]="!keepExisting"
              ></app-account-transaction-box>
              <p class="muted" *ngIf="keepExisting" style="font-size:12px;margin-top:6px">
                This payment's account details were entered on the invoice (see
                its Remarks). Leave the boxes empty to keep them, or enter new
                details to replace them.
              </p>
            </div>
            <div class="field">
              <label>Method</label>
              <select [(ngModel)]="form.method">
                <option *ngFor="let m of methods" [value]="m">{{ m }}</option>
              </select>
            </div>
            <div class="field">
              <label
                >Reference / Cheque / Txn no.
                <span class="muted">(optional)</span></label
              >
              <input type="text" maxlength="200" [(ngModel)]="form.reference" />
            </div>
            <div class="field full">
              <label>Remarks <span class="muted">(optional)</span></label>
              <input type="text" maxlength="1000" [(ngModel)]="form.remarks" />
            </div>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" (click)="closed.emit()">
            Cancel
          </button>
          <button class="btn btn-primary" [disabled]="saving" (click)="save()">
            {{ payment ? 'Save Changes' : 'Record Payment' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class PurchasePaymentModalComponent implements OnInit {
  @Input({ required: true }) invoice!: PurchaseInvoice;
  @Input() payment: PurchasePaymentRec | null = null;
  @Output() saved = new EventEmitter<PurchaseInvoice>();
  @Output() closed = new EventEmitter<void>();

  methods = PAYMENT_METHODS;
  company: PurchaseAccount[] = [];
  supplierAccts: PurchaseAccount[] = [];
  loaded = false;
  saving = false;
  fmtMoney = fmtMoney;
  private requestId = newRequestId();
  form = {
    amount: null as number | null,
    date: '',
    method: 'Bank Transfer',
    senderAccountId: '',
    receiverAccountId: '',
    senderTemp: null as TempAccountInput | null,
    receiverTemp: null as TempAccountInput | null,
    reference: '',
    remarks: '',
  };
  /** editing a payment whose account was never a saved record */
  keepExisting = false;

  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    const today = todayIso();
    if (this.payment) {
      const p = this.payment;
      this.form = {
        amount: p.amount,
        date: p.dayKey,
        method: p.method,
        senderAccountId: p.senderAccountId,
        receiverAccountId: p.receiverAccountId,
        senderTemp: null,
        receiverTemp: null,
        reference: p.reference,
        remarks: p.remarks,
      };
      this.keepExisting = !p.senderAccountId || !p.receiverAccountId;
    } else {
      this.form.date =
        today < this.invoice.dayKey ? this.invoice.dayKey : today;
      this.form.amount =
        this.invoice.outstanding > 0 ? this.invoice.outstanding : null;
    }
    this.loadAccounts();
  }

  /** accounts (with live balances) from the database; a single route is auto-selected by the box */
  loadAccounts(): void {
    this.svc.context(this.invoice.supplierId).subscribe((res) => {
      this.company = res.data.companyAccounts;
      this.supplierAccts = res.data.supplierAccounts;
      this.loaded = true;
    });
  }

  save(): void {
    if (this.saving) return;
    const f = this.form;
    if (!f.amount || f.amount <= 0)
      return this.toast.error('Enter a valid payment amount.');
    const senderOk =
      !!f.senderTemp ||
      !!f.senderAccountId ||
      (this.keepExisting && !this.payment?.senderAccountId);
    const receiverOk =
      !!f.receiverTemp ||
      !!f.receiverAccountId ||
      (this.keepExisting && !this.payment?.receiverAccountId);
    if (!senderOk || !receiverOk)
      return this.toast.error(
        'Enter the sender and receiver account details in the boxes.',
      );
    if (
      [f.senderTemp, f.receiverTemp].some((a) => a && (!a.title || !a.bankName))
    )
      return this.toast.error(
        'Account Title and Bank Name are required in both account boxes.',
      );
    this.saving = true;
    const body = {
      amount: Number(f.amount),
      date: f.date,
      method: f.method,
      senderAccountId: f.senderTemp ? '' : f.senderAccountId,
      receiverAccountId: f.receiverTemp ? '' : f.receiverAccountId,
      ...(f.senderTemp ? { senderTemp: f.senderTemp } : {}),
      ...(f.receiverTemp ? { receiverTemp: f.receiverTemp } : {}),
      ...(this.payment ? { keepAccounts: true } : {}),
      reference: f.reference,
      remarks: f.remarks,
    };
    const req = this.payment
      ? this.svc.updatePayment(this.payment._id, body)
      : this.svc.addPayment(this.invoice._id, body, this.requestId);
    req.subscribe({
      next: (res) => {
        this.saving = false;
        this.toast.success(
          this.payment ? 'Payment updated.' : 'Payment recorded.',
        );
        this.saved.emit(res.data.purchase);
      },
      error: () => (this.saving = false),
    });
  }

  backdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
      this.closed.emit();
  }
}
