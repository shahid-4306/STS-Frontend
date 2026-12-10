import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseService } from '../../services/purchase.service';
import { PurchaseDaily, Supplier } from '../../models/purchase.models';
import { todayIso } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';

@Component({
  selector: 'app-purchase-daily',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="toolbar">
      <div class="left">
        <button class="btn btn-outline btn-sm" (click)="shift(-1)">
          ‹ Prev
        </button>
        <input type="date" [(ngModel)]="date" (change)="load()" />
        <button class="btn btn-outline btn-sm" (click)="shift(1)">
          Next ›
        </button>
        <button class="btn btn-outline btn-sm" (click)="today()">Today</button>
        <select [(ngModel)]="supplierId" (change)="load()">
          <option value="">All suppliers</option>
          <option *ngFor="let s of suppliers" [value]="s._id">
            {{ s.fullName }}
          </option>
        </select>
      </div>
    </div>
    <ng-container *ngIf="d">
      <div class="kpi-grid">
        <div class="kpi">
          <div class="lbl">Purchases Today</div>
          <div class="val">{{ fmtMoney(d.totals.totalPurchases) }}</div>
          <div class="sub">
            {{ d.totals.invoiceCount }} invoice(s) ·
            {{ d.totals.totalQuantity }} bags
          </div>
        </div>
        <div class="kpi good">
          <div class="lbl">Paid Today</div>
          <div class="val">{{ fmtMoney(d.totals.totalPayments) }}</div>
          <div class="sub">{{ d.totals.paymentCount }} payment(s)</div>
        </div>
        <div class="kpi alt">
          <div class="lbl">Net Change</div>
          <div class="val">{{ fmtMoney(d.totals.netChange) }}</div>
          <div class="sub">purchases − payments</div>
        </div>
        <div class="kpi warn">
          <div class="lbl">Total Payable (end of day)</div>
          <div class="val">{{ fmtMoney(d.payablesAsOfDate.arrears) }}</div>
          <div class="sub">
            advance held: {{ fmtMoney(d.payablesAsOfDate.advance) }}
          </div>
        </div>
      </div>
      <div class="grid-2">
        <div class="panel">
          <div class="panel-head"><h3>Purchases</h3></div>
          <div class="panel-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Invoice</th>
                    <th>Supplier</th>
                    <th class="right">Subtotal</th>
                    <th class="right">Paid</th>
                    <th class="right">Outstanding</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let p of d.purchases">
                    <td class="num">{{ p.displayId }}</td>
                    <td>{{ p.supplier?.fullName }}</td>
                    <td class="right num">{{ fmtMoney(p.subtotal) }}</td>
                    <td class="right num">{{ fmtMoney(p.paidAmount) }}</td>
                    <td class="right num">{{ fmtMoney(p.outstanding) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!d.purchases.length">
                    <td colspan="5">No purchases on this day.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>Bags Purchased</h3></div>
          <div class="panel-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Bag</th>
                    <th class="right">Qty</th>
                    <th class="right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let i of d.items">
                    <td>{{ i.bagName }}</td>
                    <td class="right num">{{ i.quantity }}</td>
                    <td class="right num">{{ fmtMoney(i.amount) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!d.items.length">
                    <td colspan="3">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div class="panel" style="margin-top:18px">
        <div class="panel-head"><h3>Payments made today</h3></div>
        <div class="panel-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Payment</th>
                  <th>Invoice</th>
                  <th>Supplier</th>
                  <th>Method</th>
                  <th>Sender</th>
                  <th>Receiver</th>
                  <th>Reference</th>
                  <th class="right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let p of d.payments">
                  <td class="num">{{ p.displayId }}</td>
                  <td class="num">{{ p.purchaseDisplayId }}</td>
                  <td>{{ p.supplier }}</td>
                  <td>{{ p.method }}</td>
                  <td>{{ p.senderAccount }}</td>
                  <td>{{ p.receiverAccount }}</td>
                  <td>{{ p.reference || '—' }}</td>
                  <td class="right num">{{ fmtMoney(p.amount) }}</td>
                </tr>
                <tr class="empty-row" *ngIf="!d.payments.length">
                  <td colspan="8">No payments on this day.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class PurchaseDailyComponent implements OnInit {
  date = todayIso();
  supplierId = '';
  suppliers: Supplier[] = [];
  d: PurchaseDaily | null = null;
  fmtMoney = fmtMoney;
  constructor(private svc: PurchaseService) {}
  ngOnInit(): void {
    this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
    this.load();
  }
  load(): void {
    if (this.date)
      this.svc
        .daily(this.date, this.supplierId)
        .subscribe((r) => (this.d = r.data));
  }
  today(): void {
    this.date = todayIso();
    this.load();
  }
  shift(n: number): void {
    const [y, m, dd] = this.date.split('-').map(Number);
    const t = new Date(Date.UTC(y, m - 1, dd + n));
    this.date = t.toISOString().slice(0, 10);
    this.load();
  }
}
