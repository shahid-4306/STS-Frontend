import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseService } from '../../services/purchase.service';
import { ToastService } from '../../services/toast.service';
import {
  PAYMENT_METHODS,
  PurchaseAccount,
  PurchaseInvoice,
  PurchasePaymentRec,
  Supplier,
} from '../../models/purchase.models';
import { PurchasePaymentModalComponent } from '../../components/purchase-payment-modal/purchase-payment-modal.component';
import { fmtDate } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';

@Component({
  selector: 'app-purchase-payments',
  standalone: true,
  imports: [CommonModule, FormsModule, PurchasePaymentModalComponent],
  template: `
    <div class="kpi-grid">
      <div class="kpi alt">
        <div class="lbl">Payments</div>
        <div class="val">{{ count }}</div>
      </div>
      <div class="kpi good">
        <div class="lbl">Total Paid</div>
        <div class="val">{{ fmtMoney(total) }}</div>
        <div class="sub">for the filters below</div>
      </div>
    </div>
    <div class="toolbar">
      <div class="left">
        <input
          type="text"
          [(ngModel)]="q"
          (keyup.enter)="load()"
          placeholder="Search payment, invoice, supplier, reference…"
          style="width:260px"
        />
        <select [(ngModel)]="supplierId" (change)="load()">
          <option value="">All suppliers</option>
          <option *ngFor="let s of suppliers" [value]="s._id">
            {{ s.fullName }}
          </option>
        </select>
        <select [(ngModel)]="method" (change)="load()">
          <option value="">All methods</option>
          <option *ngFor="let m of methods" [value]="m">{{ m }}</option>
        </select>
        <select [(ngModel)]="senderId" (change)="load()">
          <option value="">Any sender account</option>
          <option *ngFor="let a of company" [value]="a._id">
            {{ a.title }}
          </option>
        </select>
        <select [(ngModel)]="receiverId" (change)="load()">
          <option value="">Any receiver account</option>
          <option *ngFor="let a of supplierAccts" [value]="a._id">
            {{ a.title }} ({{ a.supplierName }})
          </option>
        </select>
        <input type="date" [(ngModel)]="from" (change)="load()" title="From" />
        <input type="date" [(ngModel)]="to" (change)="load()" title="To" />
        <button class="btn btn-outline btn-sm" (click)="clear()">Clear</button>
      </div>
    </div>
    <div class="panel">
      <div class="panel-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Payment</th>
                <th>Date</th>
                <th>Invoice</th>
                <th>Supplier</th>
                <th>Method</th>
                <th>Sender Account</th>
                <th>Receiver Account</th>
                <th>Reference</th>
                <th class="right">Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of payments">
                <td class="num">{{ p.displayId }}</td>
                <td>{{ fmtDate(p.dayKey) }}</td>
                <td class="num">{{ p.purchaseDisplayId }}</td>
                <td>{{ p.supplier?.fullName }}</td>
                <td>{{ p.method }}</td>
                <td>
                  {{
                    p.senderAccount?.title ||
                      (p.senderAccountId ? '' : 'See invoice remarks')
                  }}
                </td>
                <td>
                  {{
                    p.receiverAccount?.title ||
                      (p.receiverAccountId ? '' : 'See invoice remarks')
                  }}
                </td>
                <td>{{ p.reference || '—' }}</td>
                <td class="right num">{{ fmtMoney(p.amount) }}</td>
                <td>
                  <div class="row-actions">
                    <button class="icon-btn" title="Edit" (click)="edit(p)">
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      class="icon-btn danger"
                      title="Delete"
                      (click)="remove(p)"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
              <tr class="empty-row" *ngIf="!payments.length">
                <td colspan="10">No payments found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <app-purchase-payment-modal
      *ngIf="invoice && editing"
      [invoice]="invoice"
      [payment]="editing"
      (saved)="saved()"
      (closed)="invoice = null; editing = null"
    ></app-purchase-payment-modal>
  `,
})
export class PurchasePaymentsComponent implements OnInit {
  payments: PurchasePaymentRec[] = [];
  total = 0;
  count = 0;
  suppliers: Supplier[] = [];
  company: PurchaseAccount[] = [];
  supplierAccts: PurchaseAccount[] = [];
  q = '';
  supplierId = '';
  method = '';
  senderId = '';
  receiverId = '';
  from = '';
  to = '';
  methods = PAYMENT_METHODS;
  invoice: PurchaseInvoice | null = null;
  editing: PurchasePaymentRec | null = null;
  fmtDate = fmtDate;
  fmtMoney = fmtMoney;
  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
  ) {}
  ngOnInit(): void {
    this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
    this.svc.accounts({ includeInactive: '1' }).subscribe((r) => {
      this.company = r.data.filter((a) => a.ownerType === 'company');
      this.supplierAccts = r.data.filter((a) => a.ownerType === 'supplier');
    });
    this.load();
  }
  load(): void {
    this.svc
      .payments({
        q: this.q.trim(),
        supplierId: this.supplierId,
        method: this.method,
        senderAccountId: this.senderId,
        receiverAccountId: this.receiverId,
        from: this.from,
        to: this.to,
      })
      .subscribe((r) => {
        this.payments = r.data.payments;
        this.total = r.data.total;
        this.count = r.data.count;
      });
  }
  clear(): void {
    this.q =
      this.supplierId =
      this.method =
      this.senderId =
      this.receiverId =
      this.from =
      this.to =
        '';
    this.load();
  }
  edit(p: PurchasePaymentRec): void {
    this.svc.purchase(p.purchaseId).subscribe((r) => {
      this.invoice = r.data;
      this.editing = p;
    });
  }
  saved(): void {
    this.invoice = null;
    this.editing = null;
    this.load();
  }
  remove(p: PurchasePaymentRec): void {
    if (
      !confirm(`Delete payment ${p.displayId}? Its ledger effect is reversed.`)
    )
      return;
    this.svc.deletePayment(p._id).subscribe(() => {
      this.toast.success('Payment deleted.');
      this.load();
    });
  }
}
