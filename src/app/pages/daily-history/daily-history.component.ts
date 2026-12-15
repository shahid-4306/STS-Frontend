// // import { Component, OnDestroy, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { Subscription } from 'rxjs';
// // import {
// //   MonthlyRecordService,
// //   currentMonthKey,
// //   monthLabel,
// // } from '../../services/monthly-record.service';
// // import { ToastService } from '../../services/toast.service';
// // import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// // import { DailyHistory, DailyHistoryDay, DailyItem } from '../../models';
// // import { fmtMoney } from '../../shared/format.util';

// // /** One printed line inside a day (a bill, a payment, or a manual arrears entry). */
// // interface TxRow {
// //   kind: 'bill' | 'payment' | 'advance' | 'arrears' | 'none';
// //   ref: string;
// //   note: string;
// //   items: DailyItem[];
// //   purchase: number | null;
// //   payment: number | null;
// // }

// // interface DayView {
// //   day: DailyHistoryDay;
// //   label: string;
// //   rows: TxRow[];
// // }

// // /**
// //  * Daily Customer History: pick a customer and a month and see EVERY day of
// //  * that calendar month (28-31 days) with its own transactions — what was
// //  * bought, the purchase amount, the payment received and the running balance.
// //  * All figures come from the database through /monthly-records/daily and use
// //  * the same ledger as the Monthly Records page, so the last day's balance
// //  * equals the month's remaining balance there.
// //  */
// // @Component({
// //   selector: 'app-daily-history',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule, CustomerSelectComponent],
// //   styles: [
// //     `
// //       .dh-filters {
// //         display: flex;
// //         flex-wrap: wrap;
// //         align-items: center;
// //         gap: 10px;
// //       }
// //       .dh-filters select {
// //         min-width: 190px;
// //       }
// //       .dh-check {
// //         display: inline-flex;
// //         align-items: center;
// //         gap: 6px;
// //         font-size: 13px;
// //         color: var(--ink-soft);
// //         cursor: pointer;
// //         user-select: none;
// //       }
// //       .dh-cust {
// //         display: flex;
// //         flex-wrap: wrap;
// //         align-items: baseline;
// //         gap: 4px 14px;
// //         margin-bottom: 14px;
// //       }
// //       .dh-cust h3 {
// //         font-family: var(--font-display);
// //         font-size: 18px;
// //         font-weight: 600;
// //       }
// //       .dh-cust span {
// //         font-size: 12.5px;
// //         color: var(--ink-faint);
// //       }
// //       .dh-live {
// //         display: flex;
// //         flex-wrap: wrap;
// //         gap: 4px 22px;
// //         margin: -4px 0 14px;
// //         padding: 9px 12px;
// //         font-size: 12.5px;
// //         color: var(--ink-soft);
// //         background: var(--paper-2, #f7f4ee);
// //         border: 1px solid var(--line);
// //         border-radius: var(--radius);
// //       }
// //       .dh-live strong {
// //         color: var(--ink);
// //       }
// //       table.dh {
// //         width: 100%;
// //         border-collapse: collapse;
// //         min-width: 1040px;
// //       }
// //       table.dh thead th {
// //         position: sticky;
// //         top: 0;
// //         z-index: 1;
// //       }
// //       table.dh tbody.day > tr > td {
// //         vertical-align: top;
// //         border-bottom: 1px solid var(--line-soft, #eee);
// //       }
// //       table.dh tbody.day:not(:first-of-type) > tr:first-child > td {
// //         border-top: 2px solid var(--line);
// //       }
// //       table.dh td.dcol {
// //         white-space: nowrap;
// //         min-width: 112px;
// //         background: var(--paper-2, #f7f4ee);
// //         border-right: 1px solid var(--line);
// //       }
// //       table.dh td.dcol .dnum {
// //         font-weight: 700;
// //       }
// //       table.dh td.dcol .dwk {
// //         font-size: 11.5px;
// //         color: var(--ink-faint);
// //       }
// //       table.dh td.bal {
// //         white-space: nowrap;
// //         font-weight: 700;
// //         background: var(--paper-2, #f7f4ee);
// //         border-left: 1px solid var(--line);
// //         min-width: 120px;
// //       }
// //       table.dh td.bal .bl {
// //         display: block;
// //         font-weight: 500;
// //         font-size: 10.5px;
// //         letter-spacing: 0.4px;
// //         text-transform: uppercase;
// //         color: var(--ink-faint);
// //       }
// //       tbody.day.weekend td.dcol {
// //         background: #efe9dc;
// //       }
// //       tbody.day.today td.dcol {
// //         box-shadow: inset 4px 0 0 var(--amber);
// //       }
// //       tbody.day.future {
// //         opacity: 0.55;
// //       }
// //       tr.quiet td {
// //         color: var(--ink-faint);
// //         font-style: italic;
// //         font-size: 12.5px;
// //       }
// //       .tx-tag {
// //         display: inline-block;
// //         padding: 1px 8px;
// //         border-radius: 10px;
// //         font-size: 11px;
// //         font-weight: 600;
// //         margin-right: 6px;
// //         background: var(--paper-2, #eee);
// //         color: var(--ink-soft);
// //       }
// //       .tx-tag.bill {
// //         background: #f6e7c8;
// //         color: #8a5a12;
// //       }
// //       .tx-tag.payment,
// //       .tx-tag.advance {
// //         background: #dcefe0;
// //         color: #2d6a3f;
// //       }
// //       .tx-tag.arrears {
// //         background: #f6d9d3;
// //         color: #a2402f;
// //       }
// //       .item {
// //         padding: 3px 0;
// //         font-size: 13px;
// //         line-height: 1.35;
// //       }
// //       .item + .item {
// //         border-top: 1px dashed var(--line-soft, #eee);
// //       }
// //       .item .meta {
// //         color: var(--ink-faint);
// //         font-size: 11.5px;
// //       }
// //       .pos {
// //         color: var(--rust);
// //       }
// //       .neg {
// //         color: var(--green);
// //       }
// //       tfoot td {
// //         font-weight: 700;
// //         background: var(--paper-2, #f7f4ee);
// //         border-top: 2px solid var(--line);
// //       }
// //       @media (max-width: 640px) {
// //         .dh-filters > * {
// //           flex: 1 1 100%;
// //         }
// //         .dh-filters select {
// //           width: 100%;
// //         }
// //       }
// //       @media print {
// //         .dh-filters,
// //         .dh-actions {
// //           display: none !important;
// //         }
// //         table.dh {
// //           min-width: 0;
// //         }
// //         tbody.day {
// //           break-inside: avoid;
// //         }
// //       }
// //     `,
// //   ],
// //   template: `
// //     <div class="toolbar">
// //       <div class="left dh-filters">
// //         <app-customer-select
// //           [(ngModel)]="customerId"
// //           (ngModelChange)="load()"
// //           placeholder="— Search customer by name, city or phone —"
// //           style="width:300px;"
// //         ></app-customer-select>
// //         <select [(ngModel)]="month" (ngModelChange)="load()">
// //           <option *ngFor="let m of months" [value]="m">{{ label(m) }}</option>
// //         </select>
// //         <label class="dh-check">
// //           <input
// //             type="checkbox"
// //             [(ngModel)]="onlyActive"
// //             (ngModelChange)="rebuild()"
// //           />
// //           Only days with transactions
// //         </label>
// //       </div>
// //       <div class="dh-actions">
// //         <button
// //           class="btn btn-outline btn-sm"
// //           [disabled]="!data"
// //           (click)="print()"
// //         >
// //           <i class="fa-solid fa-print"></i> Print
// //         </button>
// //       </div>
// //     </div>

// //     <div class="panel" *ngIf="!customerId">
// //       <div class="panel-body pad" style="color:var(--ink-faint);">
// //         Select a customer and a month to see their transactions day by day.
// //       </div>
// //     </div>

// //     <div class="panel" *ngIf="customerId && loading">
// //       <div class="panel-body pad">Loading daily history…</div>
// //     </div>
// //     <div class="panel" *ngIf="customerId && !loading && error">
// //       <div class="panel-body pad" style="color:var(--rust);">
// //         {{ error }}
// //         <button
// //           class="btn btn-outline btn-sm"
// //           style="margin-left:10px;"
// //           (click)="load()"
// //         >
// //           Retry
// //         </button>
// //       </div>
// //     </div>

// //     <ng-container *ngIf="data && !loading && !error">
// //       <div class="dh-cust">
// //         <h3>{{ data.customer.fullName }}</h3>
// //         <span>{{ data.customer.city }} · {{ data.customer.phone }}</span>
// //         <span>{{ label(data.month) }} · {{ data.daysInMonth }} days</span>
// //       </div>

// //       <div class="dh-live" *ngIf="data.lastBill">
// //         <span>
// //           Last bill <strong>{{ data.lastBill.displayId }}</strong> ({{
// //             data.lastBill.date
// //           }}): total {{ fmtMoney(data.lastBill.grandTotal) }} · received
// //           {{ fmtMoney(data.lastBill.receivedAmount) }} · remaining
// //           <strong>{{ fmtMoney(data.lastBill.remainingBalance) }}</strong>
// //         </span>
// //         <span>
// //           Balance on record now: arrears
// //           <strong>{{ fmtMoney(data.current.arrears) }}</strong> · advance
// //           <strong>{{ fmtMoney(data.current.advance) }}</strong>
// //         </span>
// //       </div>

// //       <div
// //         class="kpi-grid"
// //         style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
// //       >
// //         <div class="kpi">
// //           <div class="lbl">Total Purchases</div>
// //           <div class="val">{{ fmtMoney(data.summary.purchases) }}</div>
// //           <div class="sub">{{ data.summary.billCount }} bill(s)</div>
// //         </div>
// //         <div class="kpi alt">
// //           <div class="lbl">Payments Received</div>
// //           <div class="val">{{ fmtMoney(data.summary.paymentsReceived) }}</div>
// //           <div class="sub">{{ data.summary.paymentCount }} payment(s)</div>
// //         </div>
// //         <div class="kpi" *ngIf="data.summary.arrearsAdded > 0">
// //           <div class="lbl">Arrears Added</div>
// //           <div class="val">{{ fmtMoney(data.summary.arrearsAdded) }}</div>
// //           <div class="sub">entered this month</div>
// //         </div>
// //         <div class="kpi warn">
// //           <div class="lbl">Arrears (Due)</div>
// //           <div class="val">{{ fmtMoney(data.summary.arrears) }}</div>
// //           <div class="sub">owed at end of {{ label(data.month) }}</div>
// //         </div>
// //         <div class="kpi good">
// //           <div class="lbl">Advance (Credit)</div>
// //           <div class="val">{{ fmtMoney(data.summary.advance) }}</div>
// //           <div class="sub">held in advance</div>
// //         </div>
// //         <div class="kpi">
// //           <div class="lbl">Remaining Balance</div>
// //           <div class="val">{{ fmtMoney(data.summary.remainingBalance) }}</div>
// //           <div class="sub">arrears − advance</div>
// //         </div>
// //       </div>

// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table class="dh">
// //               <thead>
// //                 <tr>
// //                   <th>Date</th>
// //                   <th>Transaction</th>
// //                   <th>Merchandise Purchased</th>
// //                   <th class="right">Purchase Amount</th>
// //                   <th class="right">Payment Received</th>
// //                   <th class="right">Arrears (Due)</th>
// //                   <th class="right">Advance (Credit)</th>
// //                   <th class="right">Remaining Balance</th>
// //                 </tr>
// //               </thead>

// //               <tbody
// //                 class="day"
// //                 *ngFor="let v of views; trackBy: trackByDate"
// //                 [class.weekend]="v.day.weekday === 'Sun'"
// //                 [class.today]="v.day.isToday"
// //                 [class.future]="v.day.isFuture"
// //               >
// //                 <tr
// //                   *ngFor="let r of v.rows; let i = index"
// //                   [class.quiet]="r.kind === 'none'"
// //                 >
// //                   <td
// //                     class="dcol"
// //                     *ngIf="i === 0"
// //                     [attr.rowspan]="v.rows.length"
// //                   >
// //                     <div class="dnum">{{ v.label }}</div>
// //                     <div class="dwk">
// //                       {{ v.day.weekday
// //                       }}<span *ngIf="v.day.isToday"> · Today</span>
// //                     </div>
// //                   </td>
// //                   <td>
// //                     <ng-container *ngIf="r.kind !== 'none'">
// //                       <span class="tx-tag" [ngClass]="r.kind">{{
// //                         tagLabel(r.kind)
// //                       }}</span>
// //                       <span class="num">{{ r.ref }}</span>
// //                       <div class="item meta" *ngIf="r.note">{{ r.note }}</div>
// //                     </ng-container>
// //                     <ng-container *ngIf="r.kind === 'none'">{{
// //                       v.day.isFuture ? 'Upcoming' : 'No transactions'
// //                     }}</ng-container>
// //                   </td>
// //                   <td>
// //                     <div class="item" *ngFor="let it of r.items">
// //                       <strong>{{ it.productName || '—' }}</strong>
// //                       <span *ngIf="it.type"> ({{ it.type }})</span>
// //                       <div class="meta">
// //                         {{ it.packets }} packet(s)
// //                         <span *ngIf="it.qtyPerPacket">
// //                           × {{ it.qtyPerPacket }}</span
// //                         >
// //                         <span *ngIf="it.totalQty">
// //                           · {{ it.totalQty }} total qty</span
// //                         >
// //                         · {{ fmtMoney(it.total) }}
// //                       </div>
// //                     </div>
// //                   </td>
// //                   <td class="right num">
// //                     {{ r.purchase !== null ? fmtMoney(r.purchase) : '' }}
// //                   </td>
// //                   <td class="right num neg">
// //                     {{ r.payment !== null ? fmtMoney(r.payment) : '' }}
// //                   </td>
// //                   <td
// //                     class="bal right num"
// //                     *ngIf="i === 0"
// //                     [attr.rowspan]="v.rows.length"
// //                     [class.pos]="v.day.closingArrears > 0"
// //                   >
// //                     <span class="bl">end of day</span>
// //                     {{
// //                       v.day.closingArrears
// //                         ? fmtMoney(v.day.closingArrears)
// //                         : '—'
// //                     }}
// //                   </td>
// //                   <td
// //                     class="bal right num"
// //                     *ngIf="i === 0"
// //                     [attr.rowspan]="v.rows.length"
// //                     [class.neg]="v.day.closingAdvance > 0"
// //                   >
// //                     <span class="bl">end of day</span>
// //                     {{
// //                       v.day.closingAdvance
// //                         ? fmtMoney(v.day.closingAdvance)
// //                         : '—'
// //                     }}
// //                   </td>
// //                   <td
// //                     class="bal right num"
// //                     *ngIf="i === 0"
// //                     [attr.rowspan]="v.rows.length"
// //                     [class.pos]="v.day.closingBalance > 0"
// //                     [class.neg]="v.day.closingBalance < 0"
// //                   >
// //                     <span class="bl">end of day</span>
// //                     {{ fmtMoney(v.day.closingBalance) }}
// //                   </td>
// //                 </tr>
// //               </tbody>

// //               <tbody *ngIf="!views.length">
// //                 <tr class="empty-row">
// //                   <td colspan="8">No transactions in this month.</td>
// //                 </tr>
// //               </tbody>

// //               <tfoot *ngIf="views.length">
// //                 <tr>
// //                   <td colspan="3" style="text-align:right;">Month total</td>
// //                   <td class="right num">
// //                     {{
// //                       fmtMoney(
// //                         data.summary.purchases + data.summary.arrearsAdded
// //                       )
// //                     }}
// //                   </td>
// //                   <td class="right num">
// //                     {{ fmtMoney(data.summary.paymentsReceived) }}
// //                   </td>
// //                   <td class="right num">
// //                     {{ fmtMoney(data.summary.arrears) }}
// //                   </td>
// //                   <td class="right num">
// //                     {{ fmtMoney(data.summary.advance) }}
// //                   </td>
// //                   <td class="right num">
// //                     {{ fmtMoney(data.summary.remainingBalance) }}
// //                   </td>
// //                 </tr>
// //                 <tr *ngIf="data.summary.arrearsAdded > 0">
// //                   <td
// //                     colspan="8"
// //                     style="font-weight:400;font-size:12px;color:var(--ink-faint);"
// //                   >
// //                     Purchase total includes
// //                     {{ fmtMoney(data.summary.arrearsAdded) }} of manually added
// //                     arrears.
// //                   </td>
// //                 </tr>
// //               </tfoot>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>
// //   `,
// // })
// // export class DailyHistoryComponent implements OnInit, OnDestroy {
// //   customerId = '';
// //   month = currentMonthKey();
// //   months: string[] = [currentMonthKey()];
// //   onlyActive = false;

// //   data: DailyHistory | null = null;
// //   views: DayView[] = [];
// //   loading = false;
// //   error = '';

// //   fmtMoney = fmtMoney;
// //   private sub?: Subscription;

// //   constructor(
// //     private service: MonthlyRecordService,
// //     private toast: ToastService,
// //   ) {}

// //   ngOnInit(): void {
// //     this.service.months().subscribe({
// //       next: (res) => {
// //         const list = (res.data.months || []).map((m) => m.key);
// //         if (list.length) this.months = list;
// //         if (!this.months.includes(this.month)) {
// //           this.month = res.data.currentMonth || this.months[0];
// //         }
// //       },
// //       error: () => this.toast.error('Could not load the list of months.'),
// //     });
// //   }

// //   ngOnDestroy(): void {
// //     this.sub?.unsubscribe();
// //   }

// //   label(key: string): string {
// //     return monthLabel(key);
// //   }

// //   /** (Re)loads from the database; a newer request cancels the previous one. */
// //   load(): void {
// //     this.sub?.unsubscribe();
// //     if (!this.customerId || !this.month) {
// //       this.data = null;
// //       this.views = [];
// //       return;
// //     }
// //     this.loading = true;
// //     this.error = '';
// //     this.sub = this.service.daily(this.customerId, this.month).subscribe({
// //       next: (res) => {
// //         this.data = res.data;
// //         this.rebuild();
// //         this.loading = false;
// //       },
// //       error: (err) => {
// //         this.loading = false;
// //         this.data = null;
// //         this.views = [];
// //         this.error =
// //           err?.error?.message ||
// //           'Could not load the daily history. Please retry.';
// //       },
// //     });
// //   }

// //   /** Turns each day into its printed rows once, so the template stays cheap. */
// //   rebuild(): void {
// //     if (!this.data) {
// //       this.views = [];
// //       return;
// //     }
// //     const monthShort = new Date(
// //       Number(this.data.month.slice(0, 4)),
// //       Number(this.data.month.slice(5, 7)) - 1,
// //       1,
// //     ).toLocaleDateString('en-GB', { month: 'short' });

// //     const days = this.onlyActive
// //       ? this.data.days.filter((d) => d.hasActivity)
// //       : this.data.days;

// //     this.views = days.map((day) => {
// //       const rows: TxRow[] = [];
// //       for (const b of day.purchases) {
// //         rows.push({
// //           kind: 'bill',
// //           ref: b.displayId,
// //           note: [
// //             b.biltiNumber ? `Bilti # ${b.biltiNumber}` : '',
// //             b.advanceUsed > 0
// //               ? `Advance adjusted: ${fmtMoney(b.advanceUsed)}`
// //               : '',
// //             b.previousBalance !== 0
// //               ? `Bill total ${fmtMoney(b.billTotal)} (incl. previous balance ${fmtMoney(b.previousBalance)})`
// //               : '',
// //           ]
// //             .filter(Boolean)
// //             .join(' · '),
// //           items: b.items,
// //           purchase: b.amount,
// //           payment: null,
// //         });
// //       }
// //       for (const p of day.payments) {
// //         rows.push({
// //           kind: p.kind === 'advance_deposit' ? 'advance' : 'payment',
// //           ref: p.billRef || p.method || '',
// //           note: [p.billRef ? p.method : '', p.remarks]
// //             .filter(Boolean)
// //             .join(' · '),
// //           items: [],
// //           purchase: null,
// //           payment: p.amount,
// //         });
// //       }
// //       for (const a of day.arrears) {
// //         rows.push({
// //           kind: 'arrears',
// //           ref: 'Arrears added',
// //           note: a.remarks,
// //           items: [],
// //           purchase: a.amount,
// //           payment: null,
// //         });
// //       }
// //       if (!rows.length) {
// //         rows.push({
// //           kind: 'none',
// //           ref: '',
// //           note: '',
// //           items: [],
// //           purchase: null,
// //           payment: null,
// //         });
// //       }
// //       return {
// //         day,
// //         label: `${String(day.day).padStart(2, '0')} ${monthShort}`,
// //         rows,
// //       };
// //     });
// //   }

// //   trackByDate(_i: number, v: DayView): string {
// //     return v.day.date;
// //   }

// //   tagLabel(kind: TxRow['kind']): string {
// //     return (
// //       {
// //         bill: 'Purchase',
// //         payment: 'Payment',
// //         advance: 'Advance',
// //         arrears: 'Arrears',
// //         none: '',
// //       } as const
// //     )[kind];
// //   }

// //   print(): void {
// //     window.print();
// //   }
// // }

// import { Component, OnDestroy, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Subscription } from 'rxjs';
// import {
//   MonthlyRecordService,
//   currentMonthKey,
//   monthLabel,
// } from '../../services/monthly-record.service';
// import { ToastService } from '../../services/toast.service';
// import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// import { DailyHistory, DailyHistoryDay, DailyItem } from '../../models';
// import { fmtMoney } from '../../shared/format.util';

// /** One printed line inside a day (a bill, a payment, or a manual arrears entry). */
// interface TxRow {
//   kind: 'bill' | 'payment' | 'advance' | 'arrears' | 'none';
//   ref: string;
//   note: string;
//   items: DailyItem[];
//   purchase: number | null;
//   payment: number | null;
// }

// interface DayView {
//   day: DailyHistoryDay;
//   label: string;
//   rows: TxRow[];
// }

// /**
//  * Daily Customer History: pick a customer and a month and see EVERY day of
//  * that calendar month (28-31 days) with its own transactions — what was
//  * bought, the purchase amount, the payment received and the running balance.
//  * All figures come from the database through /monthly-records/daily and use
//  * the same ledger as the Monthly Records page, so the last day's balance
//  * equals the month's remaining balance there.
//  *
//  * Colour scheme: STS logo blue + logo orange, with one complementary colour
//  * (teal-green) used only for money received / advance. Every element uses a
//  * single colour (no gradients, no mixed-colour parts). Change the --dh-*
//  * variables on :host to match the exact logo colours.
//  */
// @Component({
//   selector: 'app-daily-history',
//   standalone: true,
//   imports: [CommonModule, FormsModule, CustomerSelectComponent],
//   styles: [
//     `
//       :host {
//         display: block;
//         --dh-blue: #1f4e9c;
//         --dh-blue-dark: #173b78;
//         --dh-blue-soft: #e8eef8;
//         --dh-orange: #f28c1b;
//         --dh-orange-ink: #b8600a;
//         --dh-orange-soft: #fdf0e1;
//         --dh-teal: #1e8e6e;
//         --dh-teal-soft: #e3f4ee;
//         --dh-text: #1b2433;
//         --dh-muted: #6b7686;
//         --dh-line: #e3e7ee;
//         --dh-surface: #f4f6f9;
//       }

//       @keyframes dhFade {
//         from {
//           opacity: 0;
//           transform: translateY(6px);
//         }
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }
//       .dh-cust,
//       .dh-live,
//       .kpi-grid,
//       .panel {
//         animation: dhFade 0.35s ease both;
//       }

//       /* ---------- Filter bar ---------- */
//       .toolbar {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: space-between;
//         gap: 12px;
//         padding: 12px 14px;
//         margin-bottom: 16px;
//         background: #fff;
//         border: 1px solid var(--dh-line);
//         border-radius: 12px;
//         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
//       }
//       .dh-filters {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         gap: 10px;
//       }
//       .dh-filters select {
//         min-width: 190px;
//         padding: 9px 12px;
//         font-size: 13.5px;
//         color: var(--dh-text);
//         background: #fff;
//         border: 1px solid var(--dh-line);
//         border-radius: 8px;
//         cursor: pointer;
//         transition:
//           border-color 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .dh-filters select:hover {
//         border-color: var(--dh-blue);
//       }
//       .dh-filters select:focus {
//         outline: none;
//         border-color: var(--dh-blue);
//         box-shadow: 0 0 0 3px var(--dh-blue-soft);
//       }
//       .dh-check {
//         display: inline-flex;
//         align-items: center;
//         gap: 8px;
//         padding: 8px 12px;
//         font-size: 13px;
//         color: var(--dh-text);
//         background: var(--dh-surface);
//         border: 1px solid var(--dh-line);
//         border-radius: 8px;
//         cursor: pointer;
//         user-select: none;
//         transition:
//           background 0.15s ease,
//           border-color 0.15s ease;
//       }
//       .dh-check:hover {
//         background: var(--dh-blue-soft);
//         border-color: var(--dh-blue);
//       }
//       .dh-check input {
//         accent-color: var(--dh-blue);
//         width: 15px;
//         height: 15px;
//         cursor: pointer;
//       }
//       .dh-actions .btn {
//         display: inline-flex;
//         align-items: center;
//         gap: 8px;
//         padding: 9px 16px;
//         font-size: 13px;
//         font-weight: 600;
//         color: var(--dh-blue);
//         background: #fff;
//         border: 1px solid var(--dh-blue);
//         border-radius: 8px;
//         cursor: pointer;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease,
//           transform 0.15s ease;
//       }
//       .dh-actions .btn:hover:not([disabled]) {
//         background: var(--dh-blue);
//         color: #fff;
//         transform: translateY(-1px);
//       }
//       .dh-actions .btn[disabled] {
//         opacity: 0.45;
//         cursor: not-allowed;
//       }

//       /* ---------- Panels / states ---------- */
//       .panel {
//         background: #fff;
//         border: 1px solid var(--dh-line);
//         border-radius: 12px;
//         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
//         overflow: hidden;
//       }
//       .panel-body.pad {
//         padding: 22px 20px;
//         font-size: 14px;
//       }
//       .dh-hint {
//         color: var(--dh-muted);
//         border-left: 4px solid var(--dh-blue);
//       }
//       .dh-error {
//         color: var(--dh-orange-ink);
//         border-left: 4px solid var(--dh-orange);
//       }
//       .dh-error .btn {
//         margin-left: 10px;
//         padding: 6px 14px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: #fff;
//         background: var(--dh-orange);
//         border: 1px solid var(--dh-orange);
//         border-radius: 8px;
//         cursor: pointer;
//         transition: background 0.15s ease;
//       }
//       .dh-error .btn:hover {
//         background: var(--dh-orange-ink);
//         border-color: var(--dh-orange-ink);
//       }

//       /* ---------- Customer header ---------- */
//       .dh-cust {
//         display: flex;
//         align-items: center;
//         gap: 14px;
//         margin-bottom: 14px;
//       }
//       .dh-avatar {
//         flex: 0 0 auto;
//         width: 46px;
//         height: 46px;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         font-size: 19px;
//         font-weight: 700;
//         color: #fff;
//         background: var(--dh-blue);
//         border-radius: 50%;
//       }
//       .dh-cust h3 {
//         margin: 0;
//         font-family: var(--font-display);
//         font-size: 19px;
//         font-weight: 700;
//         color: var(--dh-text);
//       }
//       .dh-meta {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         gap: 6px 10px;
//         margin-top: 3px;
//         font-size: 12.5px;
//         color: var(--dh-muted);
//       }
//       .dh-chip {
//         padding: 2px 10px;
//         font-size: 11.5px;
//         font-weight: 600;
//         color: var(--dh-blue);
//         background: var(--dh-blue-soft);
//         border-radius: 999px;
//       }

//       .dh-live {
//         display: flex;
//         flex-wrap: wrap;
//         gap: 4px 24px;
//         margin: 0 0 16px;
//         padding: 11px 14px;
//         font-size: 12.5px;
//         color: var(--dh-muted);
//         background: var(--dh-orange-soft);
//         border: 1px solid var(--dh-line);
//         border-left: 4px solid var(--dh-orange);
//         border-radius: 10px;
//       }
//       .dh-live strong {
//         color: var(--dh-text);
//       }

//       /* ---------- KPI cards ---------- */
//       .kpi-grid {
//         display: grid;
//         gap: 14px;
//         margin-bottom: 18px;
//       }
//       .kpi {
//         padding: 14px 16px;
//         background: #fff;
//         border: 1px solid var(--dh-line);
//         border-top: 3px solid var(--dh-blue);
//         border-radius: 12px;
//         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
//         transition:
//           transform 0.18s ease,
//           box-shadow 0.18s ease;
//       }
//       .kpi:hover {
//         transform: translateY(-2px);
//         box-shadow: 0 8px 18px rgba(23, 59, 120, 0.12);
//       }
//       .kpi.alt,
//       .kpi.good {
//         border-top-color: var(--dh-teal);
//       }
//       .kpi.warn {
//         border-top-color: var(--dh-orange);
//       }
//       .kpi .lbl {
//         font-size: 11px;
//         font-weight: 600;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         color: var(--dh-muted);
//       }
//       .kpi .val {
//         margin-top: 4px;
//         font-size: 22px;
//         font-weight: 700;
//         color: var(--dh-text);
//       }
//       .kpi .sub {
//         margin-top: 2px;
//         font-size: 12px;
//         color: var(--dh-muted);
//       }

//       /* ---------- Table ---------- */
//       .table-wrap {
//         overflow-x: auto;
//       }
//       table.dh {
//         width: 100%;
//         border-collapse: collapse;
//         min-width: 1040px;
//         color: var(--dh-text);
//       }
//       table.dh thead th {
//         position: sticky;
//         top: 0;
//         z-index: 1;
//         padding: 12px;
//         font-size: 11.5px;
//         font-weight: 600;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         text-align: left;
//         color: #fff;
//         background: var(--dh-blue);
//         border: 0;
//         white-space: nowrap;
//       }
//       table.dh .right {
//         text-align: right;
//       }
//       table.dh tbody.day > tr > td {
//         padding: 10px 12px;
//         vertical-align: top;
//         font-size: 13.5px;
//         border-bottom: 1px solid var(--dh-line);
//         transition: background 0.15s ease;
//       }
//       table.dh tbody.day:not(:first-of-type) > tr:first-child > td {
//         border-top: 2px solid var(--dh-line);
//       }
//       table.dh td.dcol {
//         white-space: nowrap;
//         min-width: 112px;
//         background: var(--dh-surface);
//         border-right: 1px solid var(--dh-line);
//       }
//       table.dh td.dcol .dnum {
//         font-weight: 700;
//         color: var(--dh-text);
//       }
//       table.dh td.dcol .dwk {
//         margin-top: 2px;
//         font-size: 11.5px;
//         color: var(--dh-muted);
//       }
//       .today-badge {
//         display: inline-block;
//         margin-left: 4px;
//         padding: 0 7px;
//         font-size: 10.5px;
//         font-weight: 700;
//         letter-spacing: 0.3px;
//         text-transform: uppercase;
//         color: var(--dh-orange-ink);
//         background: var(--dh-orange-soft);
//         border-radius: 999px;
//       }
//       table.dh td.bal {
//         white-space: nowrap;
//         font-weight: 700;
//         min-width: 120px;
//         background: var(--dh-surface);
//         border-left: 1px solid var(--dh-line);
//       }
//       table.dh td.bal .bl {
//         display: block;
//         font-weight: 500;
//         font-size: 10.5px;
//         letter-spacing: 0.4px;
//         text-transform: uppercase;
//         color: var(--dh-muted);
//       }
//       tbody.day.weekend td.dcol {
//         background: #e9edf3;
//       }
//       tbody.day.today td.dcol {
//         box-shadow: inset 4px 0 0 var(--dh-orange);
//       }
//       tbody.day.future {
//         opacity: 0.55;
//       }
//       table.dh tbody.day:hover > tr > td {
//         background: var(--dh-blue-soft);
//       }
//       tr.quiet td {
//         color: var(--dh-muted);
//         font-style: italic;
//         font-size: 12.5px;
//       }
//       .num {
//         font-variant-numeric: tabular-nums;
//       }
//       .tx-tag {
//         display: inline-block;
//         padding: 2px 9px;
//         margin-right: 6px;
//         font-size: 11px;
//         font-weight: 600;
//         border-radius: 999px;
//         background: var(--dh-surface);
//         color: var(--dh-muted);
//       }
//       .tx-tag.bill {
//         background: var(--dh-blue-soft);
//         color: var(--dh-blue);
//       }
//       .tx-tag.payment,
//       .tx-tag.advance {
//         background: var(--dh-teal-soft);
//         color: var(--dh-teal);
//       }
//       .tx-tag.arrears {
//         background: var(--dh-orange-soft);
//         color: var(--dh-orange-ink);
//       }
//       .item {
//         padding: 3px 0;
//         font-size: 13px;
//         line-height: 1.4;
//       }
//       .item + .item {
//         border-top: 1px dashed var(--dh-line);
//       }
//       .item .meta,
//       .item.meta {
//         color: var(--dh-muted);
//         font-size: 11.5px;
//       }
//       .pos {
//         color: var(--dh-orange-ink);
//       }
//       .neg {
//         color: var(--dh-teal);
//       }
//       table.dh tbody.day td.bal.pos {
//         color: var(--dh-orange-ink);
//       }
//       table.dh tbody.day td.bal.neg {
//         color: var(--dh-teal);
//       }
//       table.dh tfoot td {
//         padding: 12px;
//         font-weight: 700;
//         color: var(--dh-blue-dark);
//         background: var(--dh-blue-soft);
//         border-top: 2px solid var(--dh-blue);
//       }
//       table.dh tbody .empty-row td {
//         padding: 28px 12px;
//         text-align: center;
//         color: var(--dh-muted);
//       }

//       @media (max-width: 640px) {
//         .dh-filters > * {
//           flex: 1 1 100%;
//         }
//         .dh-filters select {
//           width: 100%;
//         }
//         .dh-actions,
//         .dh-actions .btn {
//           width: 100%;
//           justify-content: center;
//         }
//         .kpi .val {
//           font-size: 19px;
//         }
//       }
//       @media (prefers-reduced-motion: reduce) {
//         .dh-cust,
//         .dh-live,
//         .kpi-grid,
//         .panel {
//           animation: none;
//         }
//         .kpi,
//         .dh-actions .btn {
//           transition: none;
//         }
//       }
//       @media print {
//         :host {
//           -webkit-print-color-adjust: exact;
//           print-color-adjust: exact;
//         }
//         .toolbar,
//         .dh-filters,
//         .dh-actions {
//           display: none !important;
//         }
//         .panel,
//         .kpi {
//           box-shadow: none;
//         }
//         table.dh {
//           min-width: 0;
//         }
//         tbody.day {
//           break-inside: avoid;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div class="toolbar">
//       <div class="left dh-filters">
//         <app-customer-select
//           [(ngModel)]="customerId"
//           (ngModelChange)="load()"
//           placeholder="— Search customer by name, city or phone —"
//           style="width:300px;"
//         ></app-customer-select>
//         <select [(ngModel)]="month" (ngModelChange)="load()">
//           <option *ngFor="let m of months" [value]="m">{{ label(m) }}</option>
//         </select>
//         <label class="dh-check">
//           <input
//             type="checkbox"
//             [(ngModel)]="onlyActive"
//             (ngModelChange)="rebuild()"
//           />
//           Only days with transactions
//         </label>
//       </div>
//       <div class="dh-actions">
//         <button
//           class="btn btn-outline btn-sm"
//           [disabled]="!data"
//           (click)="print()"
//         >
//           <i class="fa-solid fa-print"></i> Print
//         </button>
//       </div>
//     </div>

//     <div class="panel" *ngIf="!customerId">
//       <div class="panel-body pad dh-hint">
//         Select a customer and a month to see their transactions day by day.
//       </div>
//     </div>

//     <div class="panel" *ngIf="customerId && loading">
//       <div class="panel-body pad dh-hint">Loading daily history…</div>
//     </div>
//     <div class="panel" *ngIf="customerId && !loading && error">
//       <div class="panel-body pad dh-error">
//         {{ error }}
//         <button class="btn btn-outline btn-sm" (click)="load()">Retry</button>
//       </div>
//     </div>

//     <ng-container *ngIf="data && !loading && !error">
//       <div class="dh-cust">
//         <div class="dh-avatar">{{ initial() }}</div>
//         <div>
//           <h3>{{ data.customer.fullName }}</h3>
//           <div class="dh-meta">
//             <span>{{ data.customer.city }} · {{ data.customer.phone }}</span>
//             <span class="dh-chip"
//               >{{ label(data.month) }} · {{ data.daysInMonth }} days</span
//             >
//           </div>
//         </div>
//       </div>

//       <div class="dh-live" *ngIf="data.lastBill">
//         <span>
//           Last bill <strong>{{ data.lastBill.displayId }}</strong> ({{
//             data.lastBill.date
//           }}): total {{ fmtMoney(data.lastBill.grandTotal) }} · received
//           {{ fmtMoney(data.lastBill.receivedAmount) }} · remaining
//           <strong>{{ fmtMoney(data.lastBill.remainingBalance) }}</strong>
//         </span>
//         <span>
//           Balance on record now: arrears
//           <strong>{{ fmtMoney(data.current.arrears) }}</strong> · advance
//           <strong>{{ fmtMoney(data.current.advance) }}</strong>
//         </span>
//       </div>

//       <div
//         class="kpi-grid"
//         style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
//       >
//         <div class="kpi">
//           <div class="lbl">Total Purchases</div>
//           <div class="val">{{ fmtMoney(data.summary.purchases) }}</div>
//           <div class="sub">{{ data.summary.billCount }} bill(s)</div>
//         </div>
//         <div class="kpi alt">
//           <div class="lbl">Payments Received</div>
//           <div class="val">{{ fmtMoney(data.summary.paymentsReceived) }}</div>
//           <div class="sub">{{ data.summary.paymentCount }} payment(s)</div>
//         </div>
//         <div class="kpi" *ngIf="data.summary.arrearsAdded > 0">
//           <div class="lbl">Arrears Added</div>
//           <div class="val">{{ fmtMoney(data.summary.arrearsAdded) }}</div>
//           <div class="sub">entered this month</div>
//         </div>
//         <div class="kpi warn">
//           <div class="lbl">Arrears (Due)</div>
//           <div class="val">{{ fmtMoney(data.summary.arrears) }}</div>
//           <div class="sub">owed at end of {{ label(data.month) }}</div>
//         </div>
//         <div class="kpi good">
//           <div class="lbl">Advance (Credit)</div>
//           <div class="val">{{ fmtMoney(data.summary.advance) }}</div>
//           <div class="sub">held in advance</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Remaining Balance</div>
//           <div class="val">{{ fmtMoney(data.summary.remainingBalance) }}</div>
//           <div class="sub">arrears − advance</div>
//         </div>
//       </div>

//       <div class="panel">
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table class="dh">
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Transaction</th>
//                   <th>Merchandise Purchased</th>
//                   <th class="right">Purchase Amount</th>
//                   <th class="right">Payment Received</th>
//                   <th class="right">Arrears (Due)</th>
//                   <th class="right">Advance (Credit)</th>
//                   <th class="right">Remaining Balance</th>
//                 </tr>
//               </thead>

//               <tbody
//                 class="day"
//                 *ngFor="let v of views; trackBy: trackByDate"
//                 [class.weekend]="v.day.weekday === 'Sun'"
//                 [class.today]="v.day.isToday"
//                 [class.future]="v.day.isFuture"
//               >
//                 <tr
//                   *ngFor="let r of v.rows; let i = index"
//                   [class.quiet]="r.kind === 'none'"
//                 >
//                   <td
//                     class="dcol"
//                     *ngIf="i === 0"
//                     [attr.rowspan]="v.rows.length"
//                   >
//                     <div class="dnum">{{ v.label }}</div>
//                     <div class="dwk">
//                       {{ v.day.weekday
//                       }}<span class="today-badge" *ngIf="v.day.isToday"
//                         >Today</span
//                       >
//                     </div>
//                   </td>
//                   <td>
//                     <ng-container *ngIf="r.kind !== 'none'">
//                       <span class="tx-tag" [ngClass]="r.kind">{{
//                         tagLabel(r.kind)
//                       }}</span>
//                       <span class="num">{{ r.ref }}</span>
//                       <div class="item meta" *ngIf="r.note">{{ r.note }}</div>
//                     </ng-container>
//                     <ng-container *ngIf="r.kind === 'none'">{{
//                       v.day.isFuture ? 'Upcoming' : 'No transactions'
//                     }}</ng-container>
//                   </td>
//                   <td>
//                     <div class="item" *ngFor="let it of r.items">
//                       <strong>{{ it.productName || '—' }}</strong>
//                       <span *ngIf="it.type"> ({{ it.type }})</span>
//                       <div class="meta">
//                         {{ it.packets }} packet(s)
//                         <span *ngIf="it.qtyPerPacket">
//                           × {{ it.qtyPerPacket }}</span
//                         >
//                         <span *ngIf="it.totalQty">
//                           · {{ it.totalQty }} total qty</span
//                         >
//                         · {{ fmtMoney(it.total) }}
//                       </div>
//                     </div>
//                   </td>
//                   <td class="right num">
//                     {{ r.purchase !== null ? fmtMoney(r.purchase) : '' }}
//                   </td>
//                   <td class="right num neg">
//                     {{ r.payment !== null ? fmtMoney(r.payment) : '' }}
//                   </td>
//                   <td
//                     class="bal right num"
//                     *ngIf="i === 0"
//                     [attr.rowspan]="v.rows.length"
//                     [class.pos]="v.day.closingArrears > 0"
//                   >
//                     <span class="bl">end of day</span>
//                     {{
//                       v.day.closingArrears
//                         ? fmtMoney(v.day.closingArrears)
//                         : '—'
//                     }}
//                   </td>
//                   <td
//                     class="bal right num"
//                     *ngIf="i === 0"
//                     [attr.rowspan]="v.rows.length"
//                     [class.neg]="v.day.closingAdvance > 0"
//                   >
//                     <span class="bl">end of day</span>
//                     {{
//                       v.day.closingAdvance
//                         ? fmtMoney(v.day.closingAdvance)
//                         : '—'
//                     }}
//                   </td>
//                   <td
//                     class="bal right num"
//                     *ngIf="i === 0"
//                     [attr.rowspan]="v.rows.length"
//                     [class.pos]="v.day.closingBalance > 0"
//                     [class.neg]="v.day.closingBalance < 0"
//                   >
//                     <span class="bl">end of day</span>
//                     {{ fmtMoney(v.day.closingBalance) }}
//                   </td>
//                 </tr>
//               </tbody>

//               <tbody *ngIf="!views.length">
//                 <tr class="empty-row">
//                   <td colspan="8">No transactions in this month.</td>
//                 </tr>
//               </tbody>

//               <tfoot *ngIf="views.length">
//                 <tr>
//                   <td colspan="3" style="text-align:right;">Month total</td>
//                   <td class="right num">
//                     {{
//                       fmtMoney(
//                         data.summary.purchases + data.summary.arrearsAdded
//                       )
//                     }}
//                   </td>
//                   <td class="right num">
//                     {{ fmtMoney(data.summary.paymentsReceived) }}
//                   </td>
//                   <td class="right num">
//                     {{ fmtMoney(data.summary.arrears) }}
//                   </td>
//                   <td class="right num">
//                     {{ fmtMoney(data.summary.advance) }}
//                   </td>
//                   <td class="right num">
//                     {{ fmtMoney(data.summary.remainingBalance) }}
//                   </td>
//                 </tr>
//                 <tr *ngIf="data.summary.arrearsAdded > 0">
//                   <td
//                     colspan="8"
//                     style="font-weight:400;font-size:12px;color:var(--dh-muted);"
//                   >
//                     Purchase total includes
//                     {{ fmtMoney(data.summary.arrearsAdded) }} of manually added
//                     arrears.
//                   </td>
//                 </tr>
//               </tfoot>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>
//   `,
// })
// export class DailyHistoryComponent implements OnInit, OnDestroy {
//   customerId = '';
//   month = currentMonthKey();
//   months: string[] = [currentMonthKey()];
//   onlyActive = false;

//   data: DailyHistory | null = null;
//   views: DayView[] = [];
//   loading = false;
//   error = '';

//   fmtMoney = fmtMoney;
//   private sub?: Subscription;

//   constructor(
//     private service: MonthlyRecordService,
//     private toast: ToastService,
//   ) {}

//   ngOnInit(): void {
//     this.service.months().subscribe({
//       next: (res) => {
//         const list = (res.data.months || []).map((m) => m.key);
//         if (list.length) this.months = list;
//         if (!this.months.includes(this.month)) {
//           this.month = res.data.currentMonth || this.months[0];
//         }
//       },
//       error: () => this.toast.error('Could not load the list of months.'),
//     });
//   }

//   ngOnDestroy(): void {
//     this.sub?.unsubscribe();
//   }

//   label(key: string): string {
//     return monthLabel(key);
//   }

//   /** First letter of the customer's name, shown in the header avatar. */
//   initial(): string {
//     return (this.data?.customer?.fullName || '?')
//       .trim()
//       .charAt(0)
//       .toUpperCase();
//   }

//   /** (Re)loads from the database; a newer request cancels the previous one. */
//   load(): void {
//     this.sub?.unsubscribe();
//     if (!this.customerId || !this.month) {
//       this.data = null;
//       this.views = [];
//       return;
//     }
//     this.loading = true;
//     this.error = '';
//     this.sub = this.service.daily(this.customerId, this.month).subscribe({
//       next: (res) => {
//         this.data = res.data;
//         this.rebuild();
//         this.loading = false;
//       },
//       error: (err) => {
//         this.loading = false;
//         this.data = null;
//         this.views = [];
//         this.error =
//           err?.error?.message ||
//           'Could not load the daily history. Please retry.';
//       },
//     });
//   }

//   /** Turns each day into its printed rows once, so the template stays cheap. */
//   rebuild(): void {
//     if (!this.data) {
//       this.views = [];
//       return;
//     }
//     const monthShort = new Date(
//       Number(this.data.month.slice(0, 4)),
//       Number(this.data.month.slice(5, 7)) - 1,
//       1,
//     ).toLocaleDateString('en-GB', { month: 'short' });

//     const days = this.onlyActive
//       ? this.data.days.filter((d) => d.hasActivity)
//       : this.data.days;

//     this.views = days.map((day) => {
//       const rows: TxRow[] = [];
//       for (const b of day.purchases) {
//         rows.push({
//           kind: 'bill',
//           ref: b.displayId,
//           note: [
//             b.biltiNumber ? `Bilti # ${b.biltiNumber}` : '',
//             b.advanceUsed > 0
//               ? `Advance adjusted: ${fmtMoney(b.advanceUsed)}`
//               : '',
//             b.previousBalance !== 0
//               ? `Bill total ${fmtMoney(b.billTotal)} (incl. previous balance ${fmtMoney(b.previousBalance)})`
//               : '',
//           ]
//             .filter(Boolean)
//             .join(' · '),
//           items: b.items,
//           purchase: b.amount,
//           payment: null,
//         });
//       }
//       for (const p of day.payments) {
//         rows.push({
//           kind: p.kind === 'advance_deposit' ? 'advance' : 'payment',
//           ref: p.billRef || p.method || '',
//           note: [p.billRef ? p.method : '', p.remarks]
//             .filter(Boolean)
//             .join(' · '),
//           items: [],
//           purchase: null,
//           payment: p.amount,
//         });
//       }
//       for (const a of day.arrears) {
//         rows.push({
//           kind: 'arrears',
//           ref: 'Arrears added',
//           note: a.remarks,
//           items: [],
//           purchase: a.amount,
//           payment: null,
//         });
//       }
//       if (!rows.length) {
//         rows.push({
//           kind: 'none',
//           ref: '',
//           note: '',
//           items: [],
//           purchase: null,
//           payment: null,
//         });
//       }
//       return {
//         day,
//         label: `${String(day.day).padStart(2, '0')} ${monthShort}`,
//         rows,
//       };
//     });
//   }

//   trackByDate(_i: number, v: DayView): string {
//     return v.day.date;
//   }

//   tagLabel(kind: TxRow['kind']): string {
//     return (
//       {
//         bill: 'Purchase',
//         payment: 'Payment',
//         advance: 'Advance',
//         arrears: 'Arrears',
//         none: '',
//       } as const
//     )[kind];
//   }

//   print(): void {
//     window.print();
//   }
// }

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import {
  MonthlyRecordService,
  currentMonthKey,
  monthLabel,
} from '../../services/monthly-record.service';
import { ToastService } from '../../services/toast.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { DailyHistory, DailyHistoryDay, DailyItem } from '../../models';
import { fmtMoney } from '../../shared/format.util';

/** One printed line inside a day (a bill, a payment, or a manual arrears entry). */
interface TxRow {
  kind: 'bill' | 'payment' | 'advance' | 'arrears' | 'none';
  ref: string;
  note: string;
  items: DailyItem[];
  purchase: number | null;
  payment: number | null;
}

interface DayView {
  day: DailyHistoryDay;
  label: string;
  rows: TxRow[];
}

/**
 * Daily Customer History: pick a customer and a month and see EVERY day of
 * that calendar month (28-31 days) with its own transactions — what was
 * bought, the purchase amount, the payment received and the running balance.
 * All figures come from the database through /monthly-records/daily and use
 * the same ledger as the Monthly Records page, so the last day's balance
 * equals the month's remaining balance there.
 *
 * Colour scheme: STS logo blue as the main colour, logo orange only for
 * arrears / today. Every element uses a single colour (no gradients, no
 * mixed-colour parts). Change the --dh-* variables on :host to match the
 * exact logo colours.
 */
@Component({
  selector: 'app-daily-history',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSelectComponent],
  styles: [
    `
      :host {
        display: block;
        --dh-blue: #1f4e9c;
        --dh-blue-dark: #173b78;
        --dh-blue-soft: #e8eef8;
        --dh-orange: #f28c1b;
        --dh-orange-ink: #b8600a;
        --dh-orange-soft: #fdf0e1;
        --dh-text: #1b2433;
        --dh-muted: #6b7686;
        --dh-line: #e3e7ee;
        --dh-surface: #f4f6f9;
      }

      @keyframes dhFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .dh-cust,
      .dh-live,
      .kpi-grid,
      .panel {
        animation: dhFade 0.35s ease both;
      }

      /* ---------- Filter bar ---------- */
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        margin-bottom: 16px;
        background: #fff;
        border: 1px solid var(--dh-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
      }
      .dh-filters {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }
      .dh-filters select {
        min-width: 190px;
        padding: 9px 12px;
        font-size: 13.5px;
        color: var(--dh-text);
        background: #fff;
        border: 1px solid var(--dh-line);
        border-radius: 8px;
        cursor: pointer;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .dh-filters select:hover {
        border-color: var(--dh-blue);
      }
      .dh-filters select:focus {
        outline: none;
        border-color: var(--dh-blue);
        box-shadow: 0 0 0 3px var(--dh-blue-soft);
      }
      .dh-check {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        font-size: 13px;
        color: var(--dh-text);
        background: var(--dh-surface);
        border: 1px solid var(--dh-line);
        border-radius: 8px;
        cursor: pointer;
        user-select: none;
        transition:
          background 0.15s ease,
          border-color 0.15s ease;
      }
      .dh-check:hover {
        background: var(--dh-blue-soft);
        border-color: var(--dh-blue);
      }
      .dh-check input {
        accent-color: var(--dh-blue);
        width: 15px;
        height: 15px;
        cursor: pointer;
      }
      .dh-actions .btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 9px 16px;
        font-size: 13px;
        font-weight: 600;
        color: var(--dh-blue);
        background: #fff;
        border: 1px solid var(--dh-blue);
        border-radius: 8px;
        cursor: pointer;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          transform 0.15s ease;
      }
      .dh-actions .btn:hover:not([disabled]) {
        background: var(--dh-blue);
        color: #fff;
        transform: translateY(-1px);
      }
      .dh-actions .btn[disabled] {
        opacity: 0.45;
        cursor: not-allowed;
      }

      /* ---------- Customer search bar ---------- */
      .dh-search {
        position: relative;
        display: flex;
        align-items: center;
        width: 320px;
        max-width: 100%;
        background: #fff;
        border: 1px solid var(--dh-line);
        border-radius: 10px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .dh-search:hover {
        border-color: var(--dh-blue);
      }
      .dh-search:focus-within {
        border-color: var(--dh-blue);
        box-shadow: 0 0 0 3px var(--dh-blue-soft);
      }
      .dh-search > i {
        position: absolute;
        left: 13px;
        z-index: 2;
        font-size: 13px;
        color: var(--dh-muted);
        pointer-events: none;
        transition: color 0.15s ease;
      }
      .dh-search:focus-within > i {
        color: var(--dh-blue);
      }
      .dh-search app-customer-select {
        display: block;
        flex: 1;
        width: 100%;
      }
      .dh-search ::ng-deep input {
        width: 100%;
        padding: 10px 12px 10px 36px;
        font-size: 13.5px;
        color: var(--dh-text);
        background: transparent;
        border: 0 !important;
        border-radius: 10px;
        box-shadow: none !important;
        outline: none;
      }
      .dh-search ::ng-deep input::placeholder {
        color: var(--dh-muted);
      }

      /* ---------- Panels / states ---------- */
      .panel {
        background: #fff;
        border: 1px solid var(--dh-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
        overflow: hidden;
      }
      .panel-body.pad {
        padding: 22px 20px;
        font-size: 14px;
      }
      .dh-hint {
        color: var(--dh-muted);
        border-left: 4px solid var(--dh-blue);
      }
      .dh-error {
        color: var(--dh-orange-ink);
        border-left: 4px solid var(--dh-orange);
      }
      .dh-error .btn {
        margin-left: 10px;
        padding: 6px 14px;
        font-size: 12.5px;
        font-weight: 600;
        color: #fff;
        background: var(--dh-orange);
        border: 1px solid var(--dh-orange);
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .dh-error .btn:hover {
        background: var(--dh-orange-ink);
        border-color: var(--dh-orange-ink);
      }

      /* ---------- Customer header ---------- */
      .dh-cust {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 14px;
      }
      .dh-avatar {
        flex: 0 0 auto;
        width: 46px;
        height: 46px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 19px;
        font-weight: 700;
        color: #fff;
        background: var(--dh-blue);
        border-radius: 50%;
      }
      .dh-cust h3 {
        margin: 0;
        font-family: var(--font-display);
        font-size: 19px;
        font-weight: 700;
        color: var(--dh-text);
      }
      .dh-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 10px;
        margin-top: 3px;
        font-size: 12.5px;
        color: var(--dh-muted);
      }
      .dh-chip {
        padding: 2px 10px;
        font-size: 11.5px;
        font-weight: 600;
        color: var(--dh-blue);
        background: var(--dh-blue-soft);
        border-radius: 999px;
      }

      .dh-live {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 24px;
        margin: 0 0 16px;
        padding: 11px 14px;
        font-size: 12.5px;
        color: var(--dh-muted);
        background: var(--dh-surface);
        border: 1px solid var(--dh-line);
        border-left: 4px solid var(--dh-blue);
        border-radius: 10px;
      }
      .dh-live strong {
        color: var(--dh-text);
      }

      /* ---------- KPI cards ---------- */
      .kpi-grid {
        display: grid;
        gap: 14px;
        margin-bottom: 18px;
      }
      .kpi {
        padding: 14px 16px;
        background: #fff;
        border: 1px solid var(--dh-line);
        border-top: 3px solid var(--dh-blue);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
        transition:
          transform 0.18s ease,
          box-shadow 0.18s ease;
      }
      .kpi:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 18px rgba(23, 59, 120, 0.12);
      }
      .kpi.alt,
      .kpi.good {
        border-top-color: var(--dh-blue);
      }
      .kpi.warn {
        border-top-color: var(--dh-orange);
      }
      .kpi .lbl {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--dh-muted);
      }
      .kpi .val {
        margin-top: 4px;
        font-size: 22px;
        font-weight: 700;
        color: var(--dh-text);
      }
      .kpi .sub {
        margin-top: 2px;
        font-size: 12px;
        color: var(--dh-muted);
      }

      /* ---------- Table ---------- */
      .table-wrap {
        overflow-x: auto;
      }
      table.dh {
        width: 100%;
        border-collapse: collapse;
        min-width: 1040px;
        color: var(--dh-text);
      }
      table.dh thead th {
        position: sticky;
        top: 0;
        z-index: 1;
        padding: 12px;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        text-align: left;
        color: #fff;
        background: var(--dh-blue);
        border: 0;
        white-space: nowrap;
      }
      table.dh .right {
        text-align: right;
      }
      table.dh tbody.day > tr > td {
        padding: 10px 12px;
        vertical-align: top;
        font-size: 13.5px;
        border-bottom: 1px solid var(--dh-line);
        transition: background 0.15s ease;
      }
      table.dh tbody.day:not(:first-of-type) > tr:first-child > td {
        border-top: 2px solid var(--dh-line);
      }
      table.dh td.dcol {
        white-space: nowrap;
        min-width: 112px;
        background: var(--dh-surface);
        border-right: 1px solid var(--dh-line);
      }
      table.dh td.dcol .dnum {
        font-weight: 700;
        color: var(--dh-text);
      }
      table.dh td.dcol .dwk {
        margin-top: 2px;
        font-size: 11.5px;
        color: var(--dh-muted);
      }
      .today-badge {
        display: inline-block;
        margin-left: 4px;
        padding: 0 7px;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.3px;
        text-transform: uppercase;
        color: var(--dh-orange-ink);
        background: var(--dh-orange-soft);
        border-radius: 999px;
      }
      table.dh td.bal {
        white-space: nowrap;
        font-weight: 700;
        min-width: 120px;
        background: var(--dh-surface);
        border-left: 1px solid var(--dh-line);
      }
      table.dh td.bal .bl {
        display: block;
        font-weight: 500;
        font-size: 10.5px;
        letter-spacing: 0.4px;
        text-transform: uppercase;
        color: var(--dh-muted);
      }
      tbody.day.weekend td.dcol {
        background: #e9edf3;
      }
      tbody.day.today td.dcol {
        box-shadow: inset 4px 0 0 var(--dh-orange);
      }
      tbody.day.future {
        opacity: 0.55;
      }
      table.dh tbody.day:hover > tr > td {
        background: var(--dh-blue-soft);
      }
      tr.quiet td {
        color: var(--dh-muted);
        font-style: italic;
        font-size: 12.5px;
      }
      .num {
        font-variant-numeric: tabular-nums;
      }
      .tx-tag {
        display: inline-block;
        padding: 2px 9px;
        margin-right: 6px;
        font-size: 11px;
        font-weight: 600;
        border-radius: 999px;
        background: var(--dh-surface);
        color: var(--dh-muted);
      }
      .tx-tag.bill {
        background: var(--dh-surface);
        color: var(--dh-text);
        box-shadow: inset 0 0 0 1px var(--dh-line);
      }
      .tx-tag.payment,
      .tx-tag.advance {
        background: var(--dh-blue-soft);
        color: var(--dh-blue);
      }
      .tx-tag.arrears {
        background: var(--dh-orange-soft);
        color: var(--dh-orange-ink);
      }
      .item {
        padding: 3px 0;
        font-size: 13px;
        line-height: 1.4;
      }
      .item + .item {
        border-top: 1px dashed var(--dh-line);
      }
      .item .meta,
      .item.meta {
        color: var(--dh-muted);
        font-size: 11.5px;
      }
      .pos {
        color: var(--dh-orange-ink);
      }
      .neg {
        color: var(--dh-blue);
      }
      table.dh tbody.day td.bal.pos {
        color: var(--dh-orange-ink);
      }
      table.dh tbody.day td.bal.neg {
        color: var(--dh-blue);
      }
      table.dh tfoot td {
        padding: 12px;
        font-weight: 700;
        color: var(--dh-blue-dark);
        background: var(--dh-blue-soft);
        border-top: 2px solid var(--dh-blue);
      }
      table.dh tbody .empty-row td {
        padding: 28px 12px;
        text-align: center;
        color: var(--dh-muted);
      }

      @media (max-width: 640px) {
        .dh-filters > * {
          flex: 1 1 100%;
        }
        .dh-filters select,
        .dh-search {
          width: 100%;
        }
        .dh-actions,
        .dh-actions .btn {
          width: 100%;
          justify-content: center;
        }
        .kpi .val {
          font-size: 19px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .dh-cust,
        .dh-live,
        .kpi-grid,
        .panel {
          animation: none;
        }
        .kpi,
        .dh-actions .btn {
          transition: none;
        }
      }
      @media print {
        :host {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .toolbar,
        .dh-filters,
        .dh-actions {
          display: none !important;
        }
        .panel,
        .kpi {
          box-shadow: none;
        }
        table.dh {
          min-width: 0;
        }
        tbody.day {
          break-inside: avoid;
        }
      }
    `,
  ],
  template: `
    <div class="toolbar">
      <div class="left dh-filters">
        <div class="dh-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <app-customer-select
            [(ngModel)]="customerId"
            (ngModelChange)="load()"
            placeholder="Search customer by name, city or phone"
          ></app-customer-select>
        </div>
        <select [(ngModel)]="month" (ngModelChange)="load()">
          <option *ngFor="let m of months" [value]="m">{{ label(m) }}</option>
        </select>
        <label class="dh-check">
          <input
            type="checkbox"
            [(ngModel)]="onlyActive"
            (ngModelChange)="rebuild()"
          />
          Only days with transactions
        </label>
      </div>
      <div class="dh-actions">
        <button
          class="btn btn-outline btn-sm"
          [disabled]="!data"
          (click)="print()"
        >
          <i class="fa-solid fa-print"></i> Print
        </button>
      </div>
    </div>

    <div class="panel" *ngIf="!customerId">
      <div class="panel-body pad dh-hint">
        Select a customer and a month to see their transactions day by day.
      </div>
    </div>

    <div class="panel" *ngIf="customerId && loading">
      <div class="panel-body pad dh-hint">Loading daily history…</div>
    </div>
    <div class="panel" *ngIf="customerId && !loading && error">
      <div class="panel-body pad dh-error">
        {{ error }}
        <button class="btn btn-outline btn-sm" (click)="load()">Retry</button>
      </div>
    </div>

    <ng-container *ngIf="data && !loading && !error">
      <div class="dh-cust">
        <div class="dh-avatar">{{ initial() }}</div>
        <div>
          <h3>{{ data.customer.fullName }}</h3>
          <div class="dh-meta">
            <span>{{ data.customer.city }} · {{ data.customer.phone }}</span>
            <span class="dh-chip"
              >{{ label(data.month) }} · {{ data.daysInMonth }} days</span
            >
          </div>
        </div>
      </div>

      <div class="dh-live" *ngIf="data.lastBill">
        <span>
          Last bill <strong>{{ data.lastBill.displayId }}</strong> ({{
            data.lastBill.date
          }}): total {{ fmtMoney(data.lastBill.grandTotal) }} · received
          {{ fmtMoney(data.lastBill.receivedAmount) }} · remaining
          <strong>{{ fmtMoney(data.lastBill.remainingBalance) }}</strong>
        </span>
        <span>
          Balance on record now: arrears
          <strong>{{ fmtMoney(data.current.arrears) }}</strong> · advance
          <strong>{{ fmtMoney(data.current.advance) }}</strong>
        </span>
      </div>

      <div
        class="kpi-grid"
        style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
      >
        <div class="kpi">
          <div class="lbl">Total Purchases</div>
          <div class="val">{{ fmtMoney(data.summary.purchases) }}</div>
          <div class="sub">{{ data.summary.billCount }} bill(s)</div>
        </div>
        <div class="kpi alt">
          <div class="lbl">Payments Received</div>
          <div class="val">{{ fmtMoney(data.summary.paymentsReceived) }}</div>
          <div class="sub">{{ data.summary.paymentCount }} payment(s)</div>
        </div>
        <div class="kpi" *ngIf="data.summary.arrearsAdded > 0">
          <div class="lbl">Arrears Added</div>
          <div class="val">{{ fmtMoney(data.summary.arrearsAdded) }}</div>
          <div class="sub">entered this month</div>
        </div>
        <div class="kpi warn">
          <div class="lbl">Arrears (Due)</div>
          <div class="val">{{ fmtMoney(data.summary.arrears) }}</div>
          <div class="sub">owed at end of {{ label(data.month) }}</div>
        </div>
        <div class="kpi good">
          <div class="lbl">Advance (Credit)</div>
          <div class="val">{{ fmtMoney(data.summary.advance) }}</div>
          <div class="sub">held in advance</div>
        </div>
        <div class="kpi">
          <div class="lbl">Remaining Balance</div>
          <div class="val">{{ fmtMoney(data.summary.remainingBalance) }}</div>
          <div class="sub">arrears − advance</div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table class="dh">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Transaction</th>
                  <th>Merchandise Purchased</th>
                  <th class="right">Purchase Amount</th>
                  <th class="right">Payment Received</th>
                  <th class="right">Arrears (Due)</th>
                  <th class="right">Advance (Credit)</th>
                  <th class="right">Remaining Balance</th>
                </tr>
              </thead>

              <tbody
                class="day"
                *ngFor="let v of views; trackBy: trackByDate"
                [class.weekend]="v.day.weekday === 'Sun'"
                [class.today]="v.day.isToday"
                [class.future]="v.day.isFuture"
              >
                <tr
                  *ngFor="let r of v.rows; let i = index"
                  [class.quiet]="r.kind === 'none'"
                >
                  <td
                    class="dcol"
                    *ngIf="i === 0"
                    [attr.rowspan]="v.rows.length"
                  >
                    <div class="dnum">{{ v.label }}</div>
                    <div class="dwk">
                      {{ v.day.weekday
                      }}<span class="today-badge" *ngIf="v.day.isToday"
                        >Today</span
                      >
                    </div>
                  </td>
                  <td>
                    <ng-container *ngIf="r.kind !== 'none'">
                      <span class="tx-tag" [ngClass]="r.kind">{{
                        tagLabel(r.kind)
                      }}</span>
                      <span class="num">{{ r.ref }}</span>
                      <div class="item meta" *ngIf="r.note">{{ r.note }}</div>
                    </ng-container>
                    <ng-container *ngIf="r.kind === 'none'">{{
                      v.day.isFuture ? 'Upcoming' : 'No transactions'
                    }}</ng-container>
                  </td>
                  <td>
                    <div class="item" *ngFor="let it of r.items">
                      <strong>{{ it.productName || '—' }}</strong>
                      <span *ngIf="it.type"> ({{ it.type }})</span>
                      <div class="meta">
                        {{ it.packets }} packet(s)
                        <span *ngIf="it.qtyPerPacket">
                          × {{ it.qtyPerPacket }}</span
                        >
                        <span *ngIf="it.totalQty">
                          · {{ it.totalQty }} total qty</span
                        >
                        · {{ fmtMoney(it.total) }}
                      </div>
                    </div>
                  </td>
                  <td class="right num">
                    {{ r.purchase !== null ? fmtMoney(r.purchase) : '' }}
                  </td>
                  <td class="right num neg">
                    {{ r.payment !== null ? fmtMoney(r.payment) : '' }}
                  </td>
                  <td
                    class="bal right num"
                    *ngIf="i === 0"
                    [attr.rowspan]="v.rows.length"
                    [class.pos]="v.day.closingArrears > 0"
                  >
                    <span class="bl">end of day</span>
                    {{
                      v.day.closingArrears
                        ? fmtMoney(v.day.closingArrears)
                        : '—'
                    }}
                  </td>
                  <td
                    class="bal right num"
                    *ngIf="i === 0"
                    [attr.rowspan]="v.rows.length"
                    [class.neg]="v.day.closingAdvance > 0"
                  >
                    <span class="bl">end of day</span>
                    {{
                      v.day.closingAdvance
                        ? fmtMoney(v.day.closingAdvance)
                        : '—'
                    }}
                  </td>
                  <td
                    class="bal right num"
                    *ngIf="i === 0"
                    [attr.rowspan]="v.rows.length"
                    [class.pos]="v.day.closingBalance > 0"
                    [class.neg]="v.day.closingBalance < 0"
                  >
                    <span class="bl">end of day</span>
                    {{ fmtMoney(v.day.closingBalance) }}
                  </td>
                </tr>
              </tbody>

              <tbody *ngIf="!views.length">
                <tr class="empty-row">
                  <td colspan="8">No transactions in this month.</td>
                </tr>
              </tbody>

              <tfoot *ngIf="views.length">
                <tr>
                  <td colspan="3" style="text-align:right;">Month total</td>
                  <td class="right num">
                    {{
                      fmtMoney(
                        data.summary.purchases + data.summary.arrearsAdded
                      )
                    }}
                  </td>
                  <td class="right num">
                    {{ fmtMoney(data.summary.paymentsReceived) }}
                  </td>
                  <td class="right num">
                    {{ fmtMoney(data.summary.arrears) }}
                  </td>
                  <td class="right num">
                    {{ fmtMoney(data.summary.advance) }}
                  </td>
                  <td class="right num">
                    {{ fmtMoney(data.summary.remainingBalance) }}
                  </td>
                </tr>
                <tr *ngIf="data.summary.arrearsAdded > 0">
                  <td
                    colspan="8"
                    style="font-weight:400;font-size:12px;color:var(--dh-muted);"
                  >
                    Purchase total includes
                    {{ fmtMoney(data.summary.arrearsAdded) }} of manually added
                    arrears.
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class DailyHistoryComponent implements OnInit, OnDestroy {
  customerId = '';
  month = currentMonthKey();
  months: string[] = [currentMonthKey()];
  onlyActive = false;

  data: DailyHistory | null = null;
  views: DayView[] = [];
  loading = false;
  error = '';

  fmtMoney = fmtMoney;
  private sub?: Subscription;

  constructor(
    private service: MonthlyRecordService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.service.months().subscribe({
      next: (res) => {
        const list = (res.data.months || []).map((m) => m.key);
        if (list.length) this.months = list;
        if (!this.months.includes(this.month)) {
          this.month = res.data.currentMonth || this.months[0];
        }
      },
      error: () => this.toast.error('Could not load the list of months.'),
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  label(key: string): string {
    return monthLabel(key);
  }

  /** First letter of the customer's name, shown in the header avatar. */
  initial(): string {
    return (this.data?.customer?.fullName || '?')
      .trim()
      .charAt(0)
      .toUpperCase();
  }

  /** (Re)loads from the database; a newer request cancels the previous one. */
  load(): void {
    this.sub?.unsubscribe();
    if (!this.customerId || !this.month) {
      this.data = null;
      this.views = [];
      return;
    }
    this.loading = true;
    this.error = '';
    this.sub = this.service.daily(this.customerId, this.month).subscribe({
      next: (res) => {
        this.data = res.data;
        this.rebuild();
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.data = null;
        this.views = [];
        this.error =
          err?.error?.message ||
          'Could not load the daily history. Please retry.';
      },
    });
  }

  /** Turns each day into its printed rows once, so the template stays cheap. */
  rebuild(): void {
    if (!this.data) {
      this.views = [];
      return;
    }
    const monthShort = new Date(
      Number(this.data.month.slice(0, 4)),
      Number(this.data.month.slice(5, 7)) - 1,
      1,
    ).toLocaleDateString('en-GB', { month: 'short' });

    const days = this.onlyActive
      ? this.data.days.filter((d) => d.hasActivity)
      : this.data.days;

    this.views = days.map((day) => {
      const rows: TxRow[] = [];
      for (const b of day.purchases) {
        rows.push({
          kind: 'bill',
          ref: b.displayId,
          note: [
            b.biltiNumber ? `Bilti # ${b.biltiNumber}` : '',
            b.advanceUsed > 0
              ? `Advance adjusted: ${fmtMoney(b.advanceUsed)}`
              : '',
            b.previousBalance !== 0
              ? `Bill total ${fmtMoney(b.billTotal)} (incl. previous balance ${fmtMoney(b.previousBalance)})`
              : '',
          ]
            .filter(Boolean)
            .join(' · '),
          items: b.items,
          purchase: b.amount,
          payment: null,
        });
      }
      for (const p of day.payments) {
        rows.push({
          kind: p.kind === 'advance_deposit' ? 'advance' : 'payment',
          ref: p.billRef || p.method || '',
          note: [p.billRef ? p.method : '', p.remarks]
            .filter(Boolean)
            .join(' · '),
          items: [],
          purchase: null,
          payment: p.amount,
        });
      }
      for (const a of day.arrears) {
        rows.push({
          kind: 'arrears',
          ref: 'Arrears added',
          note: a.remarks,
          items: [],
          purchase: a.amount,
          payment: null,
        });
      }
      if (!rows.length) {
        rows.push({
          kind: 'none',
          ref: '',
          note: '',
          items: [],
          purchase: null,
          payment: null,
        });
      }
      return {
        day,
        label: `${String(day.day).padStart(2, '0')} ${monthShort}`,
        rows,
      };
    });
  }

  trackByDate(_i: number, v: DayView): string {
    return v.day.date;
  }

  tagLabel(kind: TxRow['kind']): string {
    return (
      {
        bill: 'Purchase',
        payment: 'Payment',
        advance: 'Advance',
        arrears: 'Arrears',
        none: '',
      } as const
    )[kind];
  }

  print(): void {
    window.print();
  }
}
