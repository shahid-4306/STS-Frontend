import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseService } from '../../services/purchase.service';
import { ToastService } from '../../services/toast.service';
import { PurchaseSummary, Supplier } from '../../models/purchase.models';
import { fmtDate } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';
import { presetRange, RangePreset } from '../../shared/date-range.util';

@Component({
  selector: 'app-purchase-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      .bar {
        height: 8px;
        background: var(--amber);
        border-radius: 4px;
        min-width: 2px;
      }
      .bar.g {
        background: var(--green);
      }
      .wrap {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .col {
        flex: 1;
      }
    `,
  ],
  template: `
    <div class="toolbar">
      <div class="left">
        <span
          class="pill"
          *ngFor="let p of presets"
          [class.active]="preset === p.k"
          (click)="pick(p.k)"
          >{{ p.l }}</span
        >
        <input
          type="date"
          [(ngModel)]="from"
          (change)="preset = 'custom'; load()"
        />
        <input
          type="date"
          [(ngModel)]="to"
          (change)="preset = 'custom'; load()"
        />
        <select [(ngModel)]="supplierId" (change)="load()">
          <option value="">All suppliers</option>
          <option *ngFor="let s of suppliers" [value]="s._id">
            {{ s.fullName }}
          </option>
        </select>
      </div>
      <button class="btn btn-outline" (click)="download()">Export Excel</button>
    </div>

    <ng-container *ngIf="s">
      <div class="kpi-grid">
        <div class="kpi">
          <div class="lbl">Total Purchases</div>
          <div class="val">{{ fmtMoney(s.totals.totalPurchases) }}</div>
          <div class="sub">
            {{ s.totals.invoiceCount }} invoices · avg
            {{ fmtMoney(s.totals.averageInvoice) }}
          </div>
        </div>
        <div class="kpi good">
          <div class="lbl">Total Payments</div>
          <div class="val">{{ fmtMoney(s.totals.totalPayments) }}</div>
          <div class="sub">{{ s.totals.paymentCount }} payments</div>
        </div>
        <div class="kpi alt">
          <div class="lbl">Bags Purchased</div>
          <div class="val">{{ s.totals.totalQuantity }}</div>
        </div>
        <div class="kpi warn">
          <div class="lbl">Outstanding (now)</div>
          <div class="val">{{ fmtMoney(s.outstanding.totalArrears) }}</div>
          <div class="sub">
            {{ s.outstanding.suppliersWithArrears }} supplier(s) · advance
            {{ fmtMoney(s.outstanding.totalAdvance) }}
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="panel">
          <div class="panel-head"><h3>By day</h3></div>
          <div class="panel-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th class="right">Invoices</th>
                    <th>Purchases</th>
                    <th class="right">Payments</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let r of s.byDay">
                    <td>{{ fmtDate(r.dayKey) }}</td>
                    <td class="right num">{{ r.invoices }}</td>
                    <td>
                      <div class="wrap">
                        <div
                          class="bar"
                          [style.width.px]="w(r.purchases, maxDay())"
                        ></div>
                        <span class="num">{{ fmtMoney(r.purchases) }}</span>
                      </div>
                    </td>
                    <td class="right num">{{ fmtMoney(r.payments) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!s.byDay.length">
                    <td colspan="4">No data in this range.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>By payment method</h3></div>
          <div class="panel-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Method</th>
                    <th class="right">Count</th>
                    <th class="right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let r of s.byMethod">
                    <td>{{ r.method }}</td>
                    <td class="right num">{{ r.count }}</td>
                    <td class="right num">{{ fmtMoney(r.amount) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!s.byMethod.length">
                    <td colspan="3">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div class="panel" style="margin-top:18px">
        <div class="panel-head"><h3>By supplier</h3></div>
        <div class="panel-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>City</th>
                  <th class="right">Invoices</th>
                  <th class="right">Purchases</th>
                  <th class="right">Paid</th>
                  <th class="right">Arrears now</th>
                  <th class="right">Advance now</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let r of s.bySupplier">
                  <td>{{ r.name }}</td>
                  <td>{{ r.city }}</td>
                  <td class="right num">{{ r.invoices }}</td>
                  <td class="right num">{{ fmtMoney(r.purchases) }}</td>
                  <td class="right num">{{ fmtMoney(r.paid) }}</td>
                  <td class="right num">{{ fmtMoney(r.arrears) }}</td>
                  <td class="right num">{{ fmtMoney(r.advance) }}</td>
                </tr>
                <tr class="empty-row" *ngIf="!s.bySupplier.length">
                  <td colspan="7">—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="grid-2" style="margin-top:18px">
        <div class="panel">
          <div class="panel-head"><h3>By bag</h3></div>
          <div class="panel-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Bag</th>
                    <th class="right">Qty</th>
                    <th class="right">Avg rate</th>
                    <th class="right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let r of s.byBag">
                    <td>{{ r.bagName }}</td>
                    <td class="right num">{{ r.quantity }}</td>
                    <td class="right num">{{ fmtMoney(r.avgRate) }}</td>
                    <td class="right num">{{ fmtMoney(r.amount) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!s.byBag.length">
                    <td colspan="4">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>By account</h3></div>
          <div class="panel-body">
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Sender (ours)</th>
                    <th class="right">Paid</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let r of s.bySenderAccount">
                    <td>
                      {{ r.title
                      }}<span class="muted" *ngIf="r.bankName">
                        · {{ r.bankName }}</span
                      >
                    </td>
                    <td class="right num">{{ fmtMoney(r.amount) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!s.bySenderAccount.length">
                    <td colspan="2">—</td>
                  </tr>
                </tbody>
                <thead>
                  <tr>
                    <th>Receiver (supplier)</th>
                    <th class="right">Received</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let r of s.byReceiverAccount">
                    <td>
                      {{ r.title
                      }}<span class="muted" *ngIf="r.bankName">
                        · {{ r.bankName }}</span
                      >
                    </td>
                    <td class="right num">{{ fmtMoney(r.amount) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!s.byReceiverAccount.length">
                    <td colspan="2">—</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class PurchaseReportsComponent implements OnInit {
  presets: { k: RangePreset; l: string }[] = [
    { k: 'daily', l: 'Today' },
    { k: 'weekly', l: 'Last 7 days' },
    { k: 'monthly', l: 'This month' },
    { k: 'yearly', l: 'This year' },
    { k: 'all', l: 'All time' },
  ];
  preset: RangePreset = 'monthly';
  from = '';
  to = '';
  supplierId = '';
  suppliers: Supplier[] = [];
  s: PurchaseSummary | null = null;
  fmtMoney = fmtMoney;
  fmtDate = fmtDate;
  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
  ) {}
  ngOnInit(): void {
    this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
    this.pick('monthly');
  }
  pick(k: RangePreset): void {
    this.preset = k;
    const r = presetRange(k);
    this.from = r.from;
    this.to = r.to;
    this.load();
  }
  q() {
    return { from: this.from, to: this.to, supplierId: this.supplierId };
  }
  load(): void {
    this.svc.summary(this.q()).subscribe((r) => (this.s = r.data));
  }
  maxDay(): number {
    return Math.max(1, ...(this.s?.byDay.map((d) => d.purchases) || [1]));
  }
  w(v: number, max: number): number {
    return Math.round((v / max) * 140);
  }
  download(): void {
    this.svc.exportXlsx(this.q()).subscribe((blob) => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `purchase-report_${this.from || 'start'}_${this.to || 'today'}.xlsx`;
      a.click();
      URL.revokeObjectURL(a.href);
      this.toast.success('Report downloaded.');
    });
  }
}
