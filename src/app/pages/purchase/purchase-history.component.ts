import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PurchaseService } from '../../services/purchase.service';
import { ToastService } from '../../services/toast.service';
import {
  PurchaseInvoice,
  PurchasePaymentRec,
  Supplier,
} from '../../models/purchase.models';
import { PurchaseInvoiceViewComponent } from '../../components/purchase-invoice-view/purchase-invoice-view.component';
import { PurchasePaymentModalComponent } from '../../components/purchase-payment-modal/purchase-payment-modal.component';
import { fmtDate } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';

@Component({
  selector: 'app-purchase-history',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    PurchaseInvoiceViewComponent,
    PurchasePaymentModalComponent,
  ],
  styles: [
    `
      .st-settled {
        background: rgba(46, 122, 86, 0.12);
        color: var(--green);
      }
      .st-partial {
        background: rgba(193, 131, 43, 0.16);
        color: var(--amber-deep);
      }
      .st-unpaid {
        background: rgba(168, 67, 42, 0.12);
        color: var(--rust);
      }
      .pos {
        color: var(--rust);
      }
      .neg {
        color: var(--green);
      }
    `,
  ],
  template: `
    <div class="kpi-grid">
      <div class="kpi alt">
        <div class="lbl">Purchases</div>
        <div class="val">{{ totals.count }}</div>
      </div>
      <div class="kpi">
        <div class="lbl">Total Purchased</div>
        <div class="val">{{ fmtMoney(totals.subtotal) }}</div>
      </div>
      <div class="kpi good">
        <div class="lbl">Total Paid</div>
        <div class="val">{{ fmtMoney(totals.paid) }}</div>
      </div>
    </div>

    <div class="toolbar">
      <div class="left">
        <input
          type="text"
          [(ngModel)]="q"
          (keyup.enter)="load()"
          placeholder="Search invoice, supplier, bag…"
          style="width:230px"
        />
        <select [(ngModel)]="supplierId" (change)="load()">
          <option value="">All suppliers</option>
          <option *ngFor="let s of suppliers" [value]="s._id">
            {{ s.fullName }}
          </option>
        </select>
        <select [(ngModel)]="status" (change)="load()">
          <option value="">All statuses</option>
          <option value="unpaid">Unpaid</option>
          <option value="partial">Partial</option>
          <option value="settled">Settled</option>
        </select>
        <input type="date" [(ngModel)]="from" (change)="load()" title="From" />
        <input type="date" [(ngModel)]="to" (change)="load()" title="To" />
        <button class="btn btn-outline btn-sm" (click)="load()">Search</button>
        <button class="btn btn-outline btn-sm" (click)="clear()">Clear</button>
      </div>
      <button
        class="btn btn-primary"
        (click)="router.navigate(['/purchase-entry'])"
      >
        + New Purchase
      </button>
    </div>
    <p class="muted" *ngIf="truncated" style="font-size:12px;margin-bottom:8px">
      Showing the newest 3000 purchases. Narrow the date range to see older
      ones.
    </p>

    <div class="panel">
      <div class="panel-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Invoice</th>
                <th>Date</th>
                <th>Supplier</th>
                <th class="right">Subtotal</th>
                <th class="right">Previous</th>
                <th class="right">Paid</th>
                <th class="right">Outstanding</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of purchases; trackBy: track">
                <td class="num">{{ p.displayId }}</td>
                <td>{{ fmtDate(p.dayKey) }}</td>
                <td>
                  {{ p.supplier?.fullName }}
                  <div class="muted" style="font-size:11px">
                    {{ p.supplier?.city }}
                  </div>
                </td>
                <td class="right num">{{ fmtMoney(p.subtotal) }}</td>
                <td
                  class="right num"
                  [class.pos]="p.previousBalance > 0"
                  [class.neg]="p.previousBalance < 0"
                >
                  {{ fmtMoney(p.previousBalance) }}
                </td>
                <td class="right num">{{ fmtMoney(p.paidAmount) }}</td>
                <td
                  class="right num"
                  [class.pos]="p.outstanding > 0"
                  [class.neg]="p.outstanding < 0"
                >
                  {{ fmtMoney(p.outstanding) }}
                </td>
                <td>
                  <span class="badge" [ngClass]="'st-' + p.paymentStatus">{{
                    p.paymentStatus
                  }}</span>
                </td>
                <td>
                  <div class="row-actions">
                    <button
                      class="icon-btn"
                      title="View invoice"
                      (click)="open(p)"
                    >
                      <i class="fa-solid fa-eye"></i>
                    </button>
                    <button
                      class="icon-btn"
                      title="Add payment"
                      (click)="addPay(p)"
                    >
                      <i class="fa-solid fa-money-bill-wave"></i>
                    </button>
                    <button
                      class="icon-btn"
                      title="Edit"
                      (click)="router.navigate(['/purchase-entry', p._id])"
                    >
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
              <tr class="empty-row" *ngIf="!purchases.length">
                <td colspan="9">No purchases found.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="modal-backdrop" *ngIf="viewing" (click)="backdrop($event)">
      <div class="modal wide" style="max-width:900px;width:96vw">
        <div class="modal-head">
          <h3>{{ viewing.displayId }}</h3>
          <button class="modal-close" (click)="viewing = null">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <app-purchase-invoice-view
            #inv
            [invoice]="viewing"
          ></app-purchase-invoice-view>
          <div
            class="section-title"
            style="margin-top:16px"
            *ngIf="viewing.payments.length"
          >
            Manage payments
          </div>
          <div class="table-wrap" *ngIf="viewing.payments.length">
            <table>
              <tbody>
                <tr *ngFor="let pm of viewing.payments">
                  <td class="num">{{ pm.displayId }}</td>
                  <td>{{ fmtDate(pm.dayKey) }}</td>
                  <td class="right num">{{ fmtMoney(pm.amount) }}</td>
                  <td>
                    <div class="row-actions">
                      <button
                        class="icon-btn"
                        title="Edit payment"
                        (click)="editPay(viewing, pm)"
                      >
                        <i class="fa-solid fa-pen"></i>
                      </button>
                      <button
                        class="icon-btn danger"
                        title="Delete payment"
                        (click)="delPay(pm)"
                      >
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" (click)="inv.print()">Print</button
          ><button class="btn btn-outline" (click)="viewing = null">
            Close
          </button>
        </div>
      </div>
    </div>

    <app-purchase-payment-modal
      *ngIf="payFor"
      [invoice]="payFor"
      [payment]="payEdit"
      (saved)="paySaved($event)"
      (closed)="payFor = null; payEdit = null"
    ></app-purchase-payment-modal>
  `,
})
export class PurchaseHistoryComponent implements OnInit {
  @ViewChild('inv') inv!: PurchaseInvoiceViewComponent;
  purchases: PurchaseInvoice[] = [];
  suppliers: Supplier[] = [];
  totals = { count: 0, subtotal: 0, paid: 0 };
  truncated = false;
  q = '';
  supplierId = '';
  status = '';
  from = '';
  to = '';
  viewing: PurchaseInvoice | null = null;
  payFor: PurchaseInvoice | null = null;
  payEdit: PurchasePaymentRec | null = null;
  fmtDate = fmtDate;
  fmtMoney = fmtMoney;
  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
    public router: Router,
  ) {}
  ngOnInit(): void {
    this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
    this.load();
  }
  track(_: number, p: PurchaseInvoice) {
    return p._id;
  }
  load(): void {
    this.svc
      .purchases({
        q: this.q.trim(),
        supplierId: this.supplierId,
        status: this.status,
        from: this.from,
        to: this.to,
      })
      .subscribe((r) => {
        this.purchases = r.data.purchases;
        this.totals = r.data.totals;
        this.truncated = r.data.truncated;
      });
  }
  clear(): void {
    this.q = this.supplierId = this.status = this.from = this.to = '';
    this.load();
  }
  open(p: PurchaseInvoice): void {
    this.viewing = p;
  }
  addPay(p: PurchaseInvoice): void {
    this.payEdit = null;
    this.payFor = p;
  }
  editPay(inv: PurchaseInvoice, pm: PurchasePaymentRec): void {
    this.payEdit = pm;
    this.payFor = inv;
  }
  paySaved(updated: PurchaseInvoice): void {
    this.payFor = null;
    this.payEdit = null;
    if (this.viewing) this.viewing = updated;
    this.load();
  }
  delPay(pm: PurchasePaymentRec): void {
    if (
      !confirm(`Delete payment ${pm.displayId}? Its ledger effect is reversed.`)
    )
      return;
    this.svc.deletePayment(pm._id).subscribe((r) => {
      this.toast.success('Payment deleted.');
      if (this.viewing) this.viewing = r.data.purchase;
      this.load();
    });
  }
  remove(p: PurchaseInvoice): void {
    if (
      !confirm(
        `Delete purchase ${p.displayId}? Its payments and ledger entries are reversed (kept in the audit trail).`,
      )
    )
      return;
    this.svc.deletePurchase(p._id).subscribe(() => {
      this.toast.success('Purchase deleted and reversed.');
      this.load();
    });
  }
  backdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
      this.viewing = null;
  }
}
