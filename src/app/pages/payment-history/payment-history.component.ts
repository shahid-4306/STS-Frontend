// // import { Component, OnDestroy, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { Subscription } from 'rxjs';
// // import { PaymentService } from '../../services/payment.service';
// // import { CustomerService } from '../../services/customer.service';
// // import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// // import { ToastService } from '../../services/toast.service';
// // import {
// //   Customer,
// //   CustomerPaymentHistory,
// //   LedgerEntry,
// //   Payment,
// // } from '../../models';
// // import { fmtDate, fmtMoney } from '../../shared/format.util';

// // @Component({
// //   selector: 'app-payment-history',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule, CustomerSelectComponent],
// //   template: `
// //     <div class="toolbar">
// //       <div class="left" style="flex-wrap:wrap;gap:10px;">
// //         <app-customer-select
// //           [(ngModel)]="customerId"
// //           (ngModelChange)="onCustomerChange()"
// //           emptyLabel="All Customers"
// //         ></app-customer-select>

// //         <!-- Overall list filters (no customer selected) -->
// //         <ng-container *ngIf="!customerId">
// //           <input
// //             type="text"
// //             [(ngModel)]="query"
// //             (ngModelChange)="onFilter()"
// //             placeholder="Search customer, phone or bill #…"
// //             style="width:280px;"
// //           />
// //           <input
// //             type="date"
// //             [(ngModel)]="dateFilter"
// //             (ngModelChange)="onFilter()"
// //           />
// //         </ng-container>

// //         <!-- Customer history range filters -->
// //         <ng-container *ngIf="customerId">
// //           <label
// //             class="muted"
// //             style="display:flex;align-items:center;gap:6px;font-size:13px;"
// //           >
// //             Start Date
// //             <input
// //               type="date"
// //               [(ngModel)]="startDate"
// //               [max]="endDate || ''"
// //               (ngModelChange)="onRangeChange()"
// //             />
// //           </label>
// //           <label
// //             class="muted"
// //             style="display:flex;align-items:center;gap:6px;font-size:13px;"
// //           >
// //             End Date
// //             <input
// //               type="date"
// //               [(ngModel)]="endDate"
// //               [min]="startDate || ''"
// //               (ngModelChange)="onRangeChange()"
// //             />
// //           </label>
// //           <button
// //             class="btn btn-sm btn-outline"
// //             *ngIf="startDate || endDate"
// //             (click)="clearRange()"
// //           >
// //             Clear dates
// //           </button>
// //         </ng-container>
// //       </div>
// //     </div>

// //     <!-- ============ CUSTOMER LEDGER ============ -->
// //     <ng-container *ngIf="customerId">
// //       <div *ngIf="rangeError" class="panel" style="border-color:var(--rust);">
// //         <div class="panel-body pad" style="color:var(--rust);">
// //           {{ rangeError }}
// //         </div>
// //       </div>

// //       <div
// //         class="kpi-grid"
// //         *ngIf="history"
// //         style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
// //       >
// //         <div class="kpi">
// //           <div class="lbl">Payments{{ rangeLabel() }}</div>
// //           <div class="val">{{ fmtMoney(history.summary.payments) }}</div>
// //         </div>
// //         <div class="kpi">
// //           <div class="lbl">Advance Deposited</div>
// //           <div class="val">
// //             {{ fmtMoney(history.summary.advancesDeposited) }}
// //           </div>
// //         </div>
// //         <div class="kpi">
// //           <div class="lbl">Advance Applied</div>
// //           <div class="val">{{ fmtMoney(history.summary.advancesApplied) }}</div>
// //         </div>
// //         <div class="kpi">
// //           <div class="lbl">Adjustments (Arrears)</div>
// //           <div class="val">{{ fmtMoney(history.summary.adjustments) }}</div>
// //         </div>
// //         <div class="kpi warn">
// //           <div class="lbl">Outstanding Now</div>
// //           <div class="val">
// //             {{ fmtMoney(history.summary.currentOutstanding) }}
// //           </div>
// //         </div>
// //         <div class="kpi">
// //           <div class="lbl">Advance Balance Now</div>
// //           <div class="val">
// //             {{ fmtMoney(history.summary.currentAdvanceBalance) }}
// //           </div>
// //         </div>
// //       </div>

// //       <div class="panel">
// //         <div class="panel-head">
// //           <h3>
// //             Payment History —
// //             {{ history?.customer?.fullName || selectedName() }}
// //           </h3>
// //         </div>
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead>
// //                 <tr>
// //                   <th>Date</th>
// //                   <th>Type</th>
// //                   <th>Bill #</th>
// //                   <th class="right">Payment</th>
// //                   <th class="right">Advance</th>
// //                   <th class="right">Adjustment</th>
// //                   <th>Method</th>
// //                   <th class="right">Remaining Balance</th>
// //                   <th>Remarks</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let e of entries; trackBy: trackByEntry">
// //                   <td>{{ fmtDate(e.date) }}</td>
// //                   <td>
// //                     <span class="badge badge-neutral">{{ kindLabel(e) }}</span>
// //                   </td>
// //                   <td class="num muted">{{ e.billRef || '—' }}</td>
// //                   <td class="right num" style="color:var(--green)">
// //                     {{ e.paymentAmount ? fmtMoney(e.paymentAmount) : '—' }}
// //                   </td>
// //                   <td class="right num">
// //                     {{ e.advanceAmount ? fmtMoney(e.advanceAmount) : '—' }}
// //                   </td>
// //                   <td class="right num">
// //                     {{
// //                       e.adjustmentAmount ? fmtMoney(e.adjustmentAmount) : '—'
// //                     }}
// //                   </td>
// //                   <td>{{ e.method || '—' }}</td>
// //                   <td
// //                     class="right num"
// //                     [style.color]="
// //                       (e.remainingBalance || 0) > 0 ? 'var(--rust)' : 'inherit'
// //                     "
// //                   >
// //                     {{
// //                       e.remainingBalance === null
// //                         ? '—'
// //                         : fmtMoney(e.remainingBalance)
// //                     }}
// //                   </td>
// //                   <td class="muted">{{ e.remarks || '—' }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="loadingHistory">
// //                   <td colspan="9">Loading payment history…</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!loadingHistory && historyError">
// //                   <td colspan="9" style="color:var(--rust);">
// //                     {{ historyError }}
// //                     <button
// //                       class="btn btn-sm btn-outline"
// //                       (click)="loadHistory()"
// //                     >
// //                       Retry
// //                     </button>
// //                   </td>
// //                 </tr>
// //                 <tr
// //                   class="empty-row"
// //                   *ngIf="
// //                     !loadingHistory &&
// //                     !historyError &&
// //                     !rangeError &&
// //                     !entries.length
// //                   "
// //                 >
// //                   <td colspan="9">
// //                     {{
// //                       startDate || endDate
// //                         ? 'No transactions for this customer in the selected dates.'
// //                         : 'No transactions recorded for this customer yet.'
// //                     }}
// //                   </td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <!-- ============ ALL PAYMENTS (unchanged) ============ -->
// //     <div class="panel" *ngIf="!customerId">
// //       <div class="panel-body">
// //         <div class="table-wrap">
// //           <table>
// //             <thead>
// //               <tr>
// //                 <th>Bill #</th>
// //                 <th>Date</th>
// //                 <th>Customer</th>
// //                 <th class="right">Received</th>
// //                 <th>Method</th>
// //                 <th>Remarks</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               <tr *ngFor="let p of payments; trackBy: trackByPayment">
// //                 <td class="num muted">{{ billLabel(p) }}</td>
// //                 <td>{{ fmtDate(p.paymentDate) }}</td>
// //                 <td>{{ customerName(p) }}</td>
// //                 <td class="right num" style="color:var(--green)">
// //                   {{ fmtMoney(p.receivedAmount) }}
// //                 </td>
// //                 <td>
// //                   <span class="badge badge-neutral">{{ p.method }}</span>
// //                 </td>
// //                 <td class="muted">{{ p.remarks || '—' }}</td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="loadingList">
// //                 <td colspan="6">Loading payments…</td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="!loadingList && listError">
// //                 <td colspan="6" style="color:var(--rust);">{{ listError }}</td>
// //               </tr>
// //               <tr
// //                 class="empty-row"
// //                 *ngIf="!loadingList && !listError && !payments.length"
// //               >
// //                 <td colspan="6">No payments match your filters.</td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>
// //   `,
// // })
// // export class PaymentHistoryComponent implements OnInit, OnDestroy {
// //   customers: Customer[] = [];
// //   customerId = '';

// //   /* all-payments list */
// //   payments: Payment[] = [];
// //   query = '';
// //   dateFilter = '';
// //   loadingList = false;
// //   listError = '';
// //   private filterTimeout: any;
// //   private listSub?: Subscription;

// //   /* customer ledger */
// //   startDate = '';
// //   endDate = '';
// //   history: CustomerPaymentHistory | null = null;
// //   entries: LedgerEntry[] = [];
// //   loadingHistory = false;
// //   historyError = '';
// //   rangeError = '';
// //   private historySub?: Subscription;

// //   fmtDate = fmtDate;
// //   fmtMoney = fmtMoney;

// //   constructor(
// //     private paymentService: PaymentService,
// //     private customerService: CustomerService,
// //     private toast: ToastService,
// //   ) {}

// //   ngOnInit(): void {
// //     this.customerService.all().subscribe({
// //       next: (res) => (this.customers = res.data),
// //       error: () => this.toast.error('Could not load the customer list.'),
// //     });
// //     this.load();
// //   }

// //   ngOnDestroy(): void {
// //     clearTimeout(this.filterTimeout);
// //     this.listSub?.unsubscribe();
// //     this.historySub?.unsubscribe();
// //   }

// //   /* -------------------- all payments -------------------- */

// //   load(): void {
// //     this.loadingList = true;
// //     this.listError = '';
// //     this.listSub?.unsubscribe();
// //     this.listSub = this.paymentService
// //       .list({ q: this.query, date: this.dateFilter })
// //       .subscribe({
// //         next: (res) => {
// //           this.payments = Array.isArray(res.data) ? res.data : [];
// //           this.loadingList = false;
// //         },
// //         error: (err) => {
// //           this.payments = [];
// //           this.loadingList = false;
// //           this.listError =
// //             err?.error?.message || 'Could not load payments. Please try again.';
// //         },
// //       });
// //   }

// //   onFilter(): void {
// //     clearTimeout(this.filterTimeout);
// //     this.filterTimeout = setTimeout(() => this.load(), 300);
// //   }

// //   customerName(p: Payment): string {
// //     return typeof p.customerId === 'string'
// //       ? '—'
// //       : p.customerId?.fullName || '—';
// //   }
// //   billLabel(p: Payment): string {
// //     return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
// //   }

// //   /* -------------------- customer ledger -------------------- */

// //   onCustomerChange(): void {
// //     this.history = null;
// //     this.entries = [];
// //     this.historyError = '';
// //     this.rangeError = '';
// //     if (this.customerId) {
// //       this.loadHistory();
// //     } else {
// //       this.historySub?.unsubscribe();
// //       this.load();
// //     }
// //   }

// //   onRangeChange(): void {
// //     this.loadHistory();
// //   }

// //   clearRange(): void {
// //     this.startDate = '';
// //     this.endDate = '';
// //     this.loadHistory();
// //   }

// //   selectedName(): string {
// //     return (
// //       this.customers.find((c) => c._id === this.customerId)?.fullName || ''
// //     );
// //   }

// //   rangeLabel(): string {
// //     if (!this.startDate && !this.endDate) return '';
// //     return ' (selected dates)';
// //   }

// //   kindLabel(e: LedgerEntry): string {
// //     switch (e.kind) {
// //       case 'payment':
// //         return 'Payment';
// //       case 'advance_deposit':
// //         return 'Advance';
// //       case 'advance_applied':
// //         return 'Advance applied';
// //       case 'arrears_adjustment':
// //         return 'Adjustment';
// //       default:
// //         return e.kind;
// //     }
// //   }

// //   trackByPayment(_i: number, p: { _id: string }): string {
// //     return p._id;
// //   }

// //   trackByEntry(_i: number, e: LedgerEntry): string {
// //     return e.kind + e.id;
// //   }

// //   loadHistory(): void {
// //     if (!this.customerId) return;
// //     this.rangeError = '';
// //     if (this.startDate && this.endDate && this.startDate > this.endDate) {
// //       this.historySub?.unsubscribe();
// //       this.loadingHistory = false;
// //       this.entries = [];
// //       this.history = null;
// //       this.rangeError = 'Start Date cannot be after End Date.';
// //       return;
// //     }
// //     this.loadingHistory = true;
// //     this.historyError = '';
// //     this.historySub?.unsubscribe(); // a newer request supersedes an older, slower one
// //     this.historySub = this.paymentService
// //       .customerHistory(this.customerId, {
// //         startDate: this.startDate,
// //         endDate: this.endDate,
// //       })
// //       .subscribe({
// //         next: (res) => {
// //           this.history = res.data;
// //           this.entries = res.data.entries || [];
// //           this.loadingHistory = false;
// //         },
// //         error: (err) => {
// //           this.history = null;
// //           this.entries = [];
// //           this.loadingHistory = false;
// //           this.historyError =
// //             err?.error?.message ||
// //             "Could not load this customer's payment history.";
// //         },
// //       });
// //   }
// // }

// import { Component, OnDestroy, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Subscription } from 'rxjs';
// import { PaymentService } from '../../services/payment.service';
// import { CustomerService } from '../../services/customer.service';
// import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// import { ToastService } from '../../services/toast.service';
// import {
//   Customer,
//   CustomerPaymentHistory,
//   LedgerEntry,
//   Payment,
// } from '../../models';
// import { fmtDate, fmtMoney } from '../../shared/format.util';

// /**
//  * Payment History: the overall payments list (no customer selected) and the
//  * per-customer ledger with its date-range filter.
//  *
//  * Colour scheme: STS logo blue as the main colour, logo orange only for
//  * outstanding / adjustments / errors. Every element uses a single colour (no
//  * gradients, no mixed-colour parts). Change the --ph-* variables on :host to
//  * match the exact logo colours.
//  */
// @Component({
//   selector: 'app-payment-history',
//   standalone: true,
//   imports: [CommonModule, FormsModule, CustomerSelectComponent],
//   styles: [
//     `
//       :host {
//         display: block;
//         --ph-blue: #1f4e9c;
//         --ph-blue-dark: #173b78;
//         --ph-blue-soft: #e8eef8;
//         --ph-orange: #f28c1b;
//         --ph-orange-ink: #b8600a;
//         --ph-orange-soft: #fdf0e1;
//         --ph-text: #1b2433;
//         --ph-muted: #6b7686;
//         --ph-line: #e3e7ee;
//         --ph-surface: #f4f6f9;
//       }

//       @keyframes phFade {
//         from {
//           opacity: 0;
//           transform: translateY(6px);
//         }
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }
//       .kpi-grid,
//       .panel {
//         animation: phFade 0.35s ease both;
//       }

//       /* ---------- Filter bar ---------- */
//       .toolbar {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         gap: 12px;
//         padding: 12px 14px;
//         margin-bottom: 16px;
//         background: #fff;
//         border: 1px solid var(--ph-line);
//         border-radius: 12px;
//         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
//       }
//       .ph-filters {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         gap: 10px;
//         width: 100%;
//       }

//       /* search bars (customer picker + text search) */
//       .ph-search {
//         position: relative;
//         display: flex;
//         align-items: center;
//         width: 300px;
//         max-width: 100%;
//         background: #fff;
//         border: 1px solid var(--ph-line);
//         border-radius: 10px;
//         transition:
//           border-color 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .ph-search:hover {
//         border-color: var(--ph-blue);
//       }
//       .ph-search:focus-within {
//         border-color: var(--ph-blue);
//         box-shadow: 0 0 0 3px var(--ph-blue-soft);
//       }
//       .ph-search > i {
//         position: absolute;
//         left: 13px;
//         z-index: 2;
//         font-size: 13px;
//         color: var(--ph-muted);
//         pointer-events: none;
//         transition: color 0.15s ease;
//       }
//       .ph-search:focus-within > i {
//         color: var(--ph-blue);
//       }
//       .ph-search app-customer-select {
//         display: block;
//         flex: 1;
//         width: 100%;
//       }
//       .ph-search ::ng-deep input {
//         width: 100%;
//         padding: 10px 12px 10px 36px;
//         font-size: 13.5px;
//         color: var(--ph-text);
//         background: transparent;
//         border: 0 !important;
//         border-radius: 10px;
//         box-shadow: none !important;
//         outline: none;
//       }
//       .ph-search ::ng-deep input::placeholder {
//         color: var(--ph-muted);
//       }

//       /* date fields */
//       .ph-field {
//         display: inline-flex;
//         align-items: center;
//         gap: 8px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: var(--ph-muted);
//       }
//       .ph-date {
//         padding: 9px 12px;
//         font-size: 13.5px;
//         color: var(--ph-text);
//         background: #fff;
//         border: 1px solid var(--ph-line);
//         border-radius: 8px;
//         transition:
//           border-color 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .ph-date:hover {
//         border-color: var(--ph-blue);
//       }
//       .ph-date:focus {
//         outline: none;
//         border-color: var(--ph-blue);
//         box-shadow: 0 0 0 3px var(--ph-blue-soft);
//       }

//       /* buttons */
//       .ph-btn {
//         display: inline-flex;
//         align-items: center;
//         gap: 6px;
//         padding: 8px 14px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: var(--ph-blue);
//         background: #fff;
//         border: 1px solid var(--ph-blue);
//         border-radius: 8px;
//         cursor: pointer;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease,
//           transform 0.15s ease;
//       }
//       .ph-btn:hover {
//         background: var(--ph-blue);
//         color: #fff;
//         transform: translateY(-1px);
//       }
//       .ph-btn.warn {
//         margin-left: 10px;
//         color: #fff;
//         background: var(--ph-orange);
//         border-color: var(--ph-orange);
//       }
//       .ph-btn.warn:hover {
//         background: var(--ph-orange-ink);
//         border-color: var(--ph-orange-ink);
//       }

//       /* ---------- Alert ---------- */
//       .ph-alert {
//         margin-bottom: 16px;
//         padding: 13px 16px;
//         font-size: 13.5px;
//         color: var(--ph-orange-ink);
//         background: var(--ph-orange-soft);
//         border: 1px solid var(--ph-line);
//         border-left: 4px solid var(--ph-orange);
//         border-radius: 10px;
//         animation: phFade 0.3s ease both;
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
//         border: 1px solid var(--ph-line);
//         border-top: 3px solid var(--ph-blue);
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
//       .kpi.warn {
//         border-top-color: var(--ph-orange);
//       }
//       .kpi .lbl {
//         font-size: 11px;
//         font-weight: 600;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         color: var(--ph-muted);
//       }
//       .kpi .val {
//         margin-top: 4px;
//         font-size: 22px;
//         font-weight: 700;
//         color: var(--ph-text);
//       }

//       /* ---------- Panels & tables ---------- */
//       .panel {
//         margin-bottom: 18px;
//         background: #fff;
//         border: 1px solid var(--ph-line);
//         border-radius: 12px;
//         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
//         overflow: hidden;
//       }
//       .panel-head {
//         padding: 14px 18px;
//         border-bottom: 1px solid var(--ph-line);
//         background: #fff;
//       }
//       .panel-head h3 {
//         margin: 0;
//         padding-left: 12px;
//         font-family: var(--font-display);
//         font-size: 16px;
//         font-weight: 700;
//         color: var(--ph-text);
//         border-left: 4px solid var(--ph-blue);
//       }
//       .table-wrap {
//         overflow-x: auto;
//       }
//       table.ph {
//         width: 100%;
//         border-collapse: collapse;
//         color: var(--ph-text);
//       }
//       table.ph.ledger {
//         min-width: 960px;
//       }
//       table.ph thead th {
//         position: sticky;
//         top: 0;
//         z-index: 1;
//         padding: 12px;
//         font-size: 11.5px;
//         font-weight: 600;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         text-align: left;
//         white-space: nowrap;
//         color: #fff;
//         background: var(--ph-blue);
//         border: 0;
//       }
//       table.ph .right {
//         text-align: right;
//       }
//       table.ph tbody td {
//         padding: 11px 12px;
//         font-size: 13.5px;
//         vertical-align: middle;
//         border-bottom: 1px solid var(--ph-line);
//         transition: background 0.15s ease;
//       }
//       table.ph tbody tr:hover td {
//         background: var(--ph-blue-soft);
//       }
//       table.ph tbody tr:last-child td {
//         border-bottom: 0;
//       }
//       .num {
//         font-variant-numeric: tabular-nums;
//       }
//       .muted {
//         color: var(--ph-muted);
//       }
//       .amt {
//         font-weight: 600;
//         color: var(--ph-blue);
//       }
//       .pos {
//         font-weight: 600;
//         color: var(--ph-orange-ink);
//       }

//       /* type / method badges */
//       .ph-badge {
//         display: inline-block;
//         padding: 2px 10px;
//         font-size: 11.5px;
//         font-weight: 600;
//         white-space: nowrap;
//         color: var(--ph-text);
//         background: var(--ph-surface);
//         border-radius: 999px;
//         box-shadow: inset 0 0 0 1px var(--ph-line);
//       }
//       .ph-badge.k-payment {
//         color: var(--ph-blue);
//         background: var(--ph-blue-soft);
//         box-shadow: none;
//       }
//       .ph-badge.k-arrears_adjustment {
//         color: var(--ph-orange-ink);
//         background: var(--ph-orange-soft);
//         box-shadow: none;
//       }

//       table.ph tbody tr.empty-row td {
//         padding: 30px 12px;
//         text-align: center;
//         color: var(--ph-muted);
//       }
//       table.ph tbody tr.empty-row:hover td {
//         background: transparent;
//       }
//       table.ph tbody tr.empty-row.err td {
//         color: var(--ph-orange-ink);
//       }

//       @media (max-width: 640px) {
//         .ph-filters > *,
//         .ph-search {
//           width: 100%;
//           flex: 1 1 100%;
//         }
//         .ph-field {
//           justify-content: space-between;
//         }
//         .ph-date {
//           flex: 1;
//         }
//         .kpi .val {
//           font-size: 19px;
//         }
//       }
//       @media (prefers-reduced-motion: reduce) {
//         .kpi-grid,
//         .panel,
//         .ph-alert {
//           animation: none;
//         }
//         .kpi,
//         .ph-btn {
//           transition: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div class="toolbar">
//       <div class="left ph-filters">
//         <div class="ph-search">
//           <i class="fa-solid fa-magnifying-glass"></i>
//           <app-customer-select
//             [(ngModel)]="customerId"
//             (ngModelChange)="onCustomerChange()"
//             emptyLabel="All Customers"
//           ></app-customer-select>
//         </div>

//         <!-- Overall list filters (no customer selected) -->
//         <ng-container *ngIf="!customerId">
//           <div class="ph-search">
//             <i class="fa-solid fa-magnifying-glass"></i>
//             <input
//               type="text"
//               [(ngModel)]="query"
//               (ngModelChange)="onFilter()"
//               placeholder="Search customer, phone or bill #…"
//             />
//           </div>
//           <input
//             class="ph-date"
//             type="date"
//             [(ngModel)]="dateFilter"
//             (ngModelChange)="onFilter()"
//           />
//         </ng-container>

//         <!-- Customer history range filters -->
//         <ng-container *ngIf="customerId">
//           <label class="ph-field">
//             Start Date
//             <input
//               class="ph-date"
//               type="date"
//               [(ngModel)]="startDate"
//               [max]="endDate || ''"
//               (ngModelChange)="onRangeChange()"
//             />
//           </label>
//           <label class="ph-field">
//             End Date
//             <input
//               class="ph-date"
//               type="date"
//               [(ngModel)]="endDate"
//               [min]="startDate || ''"
//               (ngModelChange)="onRangeChange()"
//             />
//           </label>
//           <button
//             class="ph-btn"
//             *ngIf="startDate || endDate"
//             (click)="clearRange()"
//           >
//             <i class="fa-solid fa-xmark"></i> Clear dates
//           </button>
//         </ng-container>
//       </div>
//     </div>

//     <!-- ============ CUSTOMER LEDGER ============ -->
//     <ng-container *ngIf="customerId">
//       <div *ngIf="rangeError" class="ph-alert">
//         {{ rangeError }}
//       </div>

//       <div
//         class="kpi-grid"
//         *ngIf="history"
//         style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
//       >
//         <div class="kpi">
//           <div class="lbl">Payments{{ rangeLabel() }}</div>
//           <div class="val">{{ fmtMoney(history.summary.payments) }}</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Advance Deposited</div>
//           <div class="val">
//             {{ fmtMoney(history.summary.advancesDeposited) }}
//           </div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Advance Applied</div>
//           <div class="val">{{ fmtMoney(history.summary.advancesApplied) }}</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Adjustments (Arrears)</div>
//           <div class="val">{{ fmtMoney(history.summary.adjustments) }}</div>
//         </div>
//         <div class="kpi warn">
//           <div class="lbl">Outstanding Now</div>
//           <div class="val">
//             {{ fmtMoney(history.summary.currentOutstanding) }}
//           </div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Advance Balance Now</div>
//           <div class="val">
//             {{ fmtMoney(history.summary.currentAdvanceBalance) }}
//           </div>
//         </div>
//       </div>

//       <div class="panel">
//         <div class="panel-head">
//           <h3>
//             Payment History —
//             {{ history?.customer?.fullName || selectedName() }}
//           </h3>
//         </div>
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table class="ph ledger">
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Type</th>
//                   <th>Bill #</th>
//                   <th class="right">Payment</th>
//                   <th class="right">Advance</th>
//                   <th class="right">Adjustment</th>
//                   <th>Method</th>
//                   <th class="right">Remaining Balance</th>
//                   <th>Remarks</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let e of entries; trackBy: trackByEntry">
//                   <td>{{ fmtDate(e.date) }}</td>
//                   <td>
//                     <span class="ph-badge" [ngClass]="'k-' + e.kind">{{
//                       kindLabel(e)
//                     }}</span>
//                   </td>
//                   <td class="num muted">{{ e.billRef || '—' }}</td>
//                   <td class="right num amt">
//                     {{ e.paymentAmount ? fmtMoney(e.paymentAmount) : '—' }}
//                   </td>
//                   <td class="right num">
//                     {{ e.advanceAmount ? fmtMoney(e.advanceAmount) : '—' }}
//                   </td>
//                   <td class="right num">
//                     {{
//                       e.adjustmentAmount ? fmtMoney(e.adjustmentAmount) : '—'
//                     }}
//                   </td>
//                   <td>{{ e.method || '—' }}</td>
//                   <td
//                     class="right num"
//                     [class.pos]="(e.remainingBalance || 0) > 0"
//                   >
//                     {{
//                       e.remainingBalance === null
//                         ? '—'
//                         : fmtMoney(e.remainingBalance)
//                     }}
//                   </td>
//                   <td class="muted">{{ e.remarks || '—' }}</td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="loadingHistory">
//                   <td colspan="9">Loading payment history…</td>
//                 </tr>
//                 <tr
//                   class="empty-row err"
//                   *ngIf="!loadingHistory && historyError"
//                 >
//                   <td colspan="9">
//                     {{ historyError }}
//                     <button class="ph-btn warn" (click)="loadHistory()">
//                       Retry
//                     </button>
//                   </td>
//                 </tr>
//                 <tr
//                   class="empty-row"
//                   *ngIf="
//                     !loadingHistory &&
//                     !historyError &&
//                     !rangeError &&
//                     !entries.length
//                   "
//                 >
//                   <td colspan="9">
//                     {{
//                       startDate || endDate
//                         ? 'No transactions for this customer in the selected dates.'
//                         : 'No transactions recorded for this customer yet.'
//                     }}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <!-- ============ ALL PAYMENTS (unchanged) ============ -->
//     <div class="panel" *ngIf="!customerId">
//       <div class="panel-body">
//         <div class="table-wrap">
//           <table class="ph">
//             <thead>
//               <tr>
//                 <th>Bill #</th>
//                 <th>Date</th>
//                 <th>Customer</th>
//                 <th class="right">Received</th>
//                 <th>Method</th>
//                 <th>Remarks</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr *ngFor="let p of payments; trackBy: trackByPayment">
//                 <td class="num muted">{{ billLabel(p) }}</td>
//                 <td>{{ fmtDate(p.paymentDate) }}</td>
//                 <td>{{ customerName(p) }}</td>
//                 <td class="right num amt">
//                   {{ fmtMoney(p.receivedAmount) }}
//                 </td>
//                 <td>
//                   <span class="ph-badge">{{ p.method }}</span>
//                 </td>
//                 <td class="muted">{{ p.remarks || '—' }}</td>
//               </tr>
//               <tr class="empty-row" *ngIf="loadingList">
//                 <td colspan="6">Loading payments…</td>
//               </tr>
//               <tr class="empty-row err" *ngIf="!loadingList && listError">
//                 <td colspan="6">{{ listError }}</td>
//               </tr>
//               <tr
//                 class="empty-row"
//                 *ngIf="!loadingList && !listError && !payments.length"
//               >
//                 <td colspan="6">No payments match your filters.</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class PaymentHistoryComponent implements OnInit, OnDestroy {
//   customers: Customer[] = [];
//   customerId = '';

//   /* all-payments list */
//   payments: Payment[] = [];
//   query = '';
//   dateFilter = '';
//   loadingList = false;
//   listError = '';
//   private filterTimeout: any;
//   private listSub?: Subscription;

//   /* customer ledger */
//   startDate = '';
//   endDate = '';
//   history: CustomerPaymentHistory | null = null;
//   entries: LedgerEntry[] = [];
//   loadingHistory = false;
//   historyError = '';
//   rangeError = '';
//   private historySub?: Subscription;

//   fmtDate = fmtDate;
//   fmtMoney = fmtMoney;

//   constructor(
//     private paymentService: PaymentService,
//     private customerService: CustomerService,
//     private toast: ToastService,
//   ) {}

//   ngOnInit(): void {
//     this.customerService.all().subscribe({
//       next: (res) => (this.customers = res.data),
//       error: () => this.toast.error('Could not load the customer list.'),
//     });
//     this.load();
//   }

//   ngOnDestroy(): void {
//     clearTimeout(this.filterTimeout);
//     this.listSub?.unsubscribe();
//     this.historySub?.unsubscribe();
//   }

//   /* -------------------- all payments -------------------- */

//   load(): void {
//     this.loadingList = true;
//     this.listError = '';
//     this.listSub?.unsubscribe();
//     this.listSub = this.paymentService
//       .list({ q: this.query, date: this.dateFilter })
//       .subscribe({
//         next: (res) => {
//           this.payments = Array.isArray(res.data) ? res.data : [];
//           this.loadingList = false;
//         },
//         error: (err) => {
//           this.payments = [];
//           this.loadingList = false;
//           this.listError =
//             err?.error?.message || 'Could not load payments. Please try again.';
//         },
//       });
//   }

//   onFilter(): void {
//     clearTimeout(this.filterTimeout);
//     this.filterTimeout = setTimeout(() => this.load(), 300);
//   }

//   customerName(p: Payment): string {
//     return typeof p.customerId === 'string'
//       ? '—'
//       : p.customerId?.fullName || '—';
//   }
//   billLabel(p: Payment): string {
//     return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
//   }

//   /* -------------------- customer ledger -------------------- */

//   onCustomerChange(): void {
//     this.history = null;
//     this.entries = [];
//     this.historyError = '';
//     this.rangeError = '';
//     if (this.customerId) {
//       this.loadHistory();
//     } else {
//       this.historySub?.unsubscribe();
//       this.load();
//     }
//   }

//   onRangeChange(): void {
//     this.loadHistory();
//   }

//   clearRange(): void {
//     this.startDate = '';
//     this.endDate = '';
//     this.loadHistory();
//   }

//   selectedName(): string {
//     return (
//       this.customers.find((c) => c._id === this.customerId)?.fullName || ''
//     );
//   }

//   rangeLabel(): string {
//     if (!this.startDate && !this.endDate) return '';
//     return ' (selected dates)';
//   }

//   kindLabel(e: LedgerEntry): string {
//     switch (e.kind) {
//       case 'payment':
//         return 'Payment';
//       case 'advance_deposit':
//         return 'Advance';
//       case 'advance_applied':
//         return 'Advance applied';
//       case 'arrears_adjustment':
//         return 'Adjustment';
//       default:
//         return e.kind;
//     }
//   }

//   trackByPayment(_i: number, p: { _id: string }): string {
//     return p._id;
//   }

//   trackByEntry(_i: number, e: LedgerEntry): string {
//     return e.kind + e.id;
//   }

//   loadHistory(): void {
//     if (!this.customerId) return;
//     this.rangeError = '';
//     if (this.startDate && this.endDate && this.startDate > this.endDate) {
//       this.historySub?.unsubscribe();
//       this.loadingHistory = false;
//       this.entries = [];
//       this.history = null;
//       this.rangeError = 'Start Date cannot be after End Date.';
//       return;
//     }
//     this.loadingHistory = true;
//     this.historyError = '';
//     this.historySub?.unsubscribe(); // a newer request supersedes an older, slower one
//     this.historySub = this.paymentService
//       .customerHistory(this.customerId, {
//         startDate: this.startDate,
//         endDate: this.endDate,
//       })
//       .subscribe({
//         next: (res) => {
//           this.history = res.data;
//           this.entries = res.data.entries || [];
//           this.loadingHistory = false;
//         },
//         error: (err) => {
//           this.history = null;
//           this.entries = [];
//           this.loadingHistory = false;
//           this.historyError =
//             err?.error?.message ||
//             "Could not load this customer's payment history.";
//         },
//       });
//   }
// }

import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { PaymentService } from '../../services/payment.service';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { ToastService } from '../../services/toast.service';
import {
  Customer,
  CustomerPaymentHistory,
  LedgerEntry,
  Payment,
} from '../../models';
import { fmtDate, fmtMoney } from '../../shared/format.util';

/**
 * Payment History: the overall payments list (no customer selected) and the
 * per-customer ledger with its date-range filter.
 *
 * Colour scheme: STS logo blue as the main colour, logo orange only for
 * outstanding / adjustments / errors. Every element uses a single colour (no
 * gradients, no mixed-colour parts). Change the --ph-* variables on :host to
 * match the exact logo colours.
 */
@Component({
  selector: 'app-payment-history',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSelectComponent],
  styles: [
    `
      :host {
        display: block;
        --ph-blue: #1f4e9c;
        --ph-blue-dark: #173b78;
        --ph-blue-soft: #e8eef8;
        --ph-orange: #f28c1b;
        --ph-orange-ink: #b8600a;
        --ph-orange-soft: #fdf0e1;
        --ph-text: #1b2433;
        --ph-muted: #6b7686;
        --ph-line: #e3e7ee;
        --ph-surface: #f4f6f9;
      }

      @keyframes phFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .kpi-grid,
      .panel {
        animation: phFade 0.35s ease both;
      }

      /* ---------- Filter bar ---------- */
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 12px;
        padding: 12px 14px;
        margin-bottom: 16px;
        background: #fff;
        border: 1px solid var(--ph-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
      }
      .ph-filters {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        width: 100%;
      }

      /* search bars (customer picker + text search) */
      .ph-search {
        position: relative;
        display: flex;
        align-items: center;
        width: 300px;
        max-width: 100%;
        background: #fff;
        border: 1px solid var(--ph-line);
        border-radius: 10px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .ph-search:hover {
        border-color: var(--ph-blue);
      }
      .ph-search:focus-within {
        border-color: var(--ph-blue);
        box-shadow: 0 0 0 3px var(--ph-blue-soft);
      }
      .ph-search > i {
        position: absolute;
        left: 13px;
        z-index: 2;
        font-size: 13px;
        color: var(--ph-muted);
        pointer-events: none;
        transition: color 0.15s ease;
      }
      .ph-search:focus-within > i {
        color: var(--ph-blue);
      }
      .ph-search app-customer-select {
        display: block;
        flex: 1;
        width: 100%;
      }
      .ph-search ::ng-deep input {
        width: 100%;
        padding: 10px 12px 10px 36px;
        font-size: 13.5px;
        color: var(--ph-text);
        background: transparent;
        border: 0 !important;
        border-radius: 10px;
        box-shadow: none !important;
        outline: none;
      }
      .ph-search ::ng-deep input::placeholder {
        color: var(--ph-muted);
      }

      /* date fields */
      .ph-field {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ph-muted);
      }
      .ph-date {
        padding: 9px 12px;
        font-size: 13.5px;
        color: var(--ph-text);
        background: #fff;
        border: 1px solid var(--ph-line);
        border-radius: 8px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .ph-date:hover {
        border-color: var(--ph-blue);
      }
      .ph-date:focus {
        outline: none;
        border-color: var(--ph-blue);
        box-shadow: 0 0 0 3px var(--ph-blue-soft);
      }

      /* buttons */
      .ph-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ph-blue);
        background: #fff;
        border: 1px solid var(--ph-blue);
        border-radius: 8px;
        cursor: pointer;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          transform 0.15s ease;
      }
      .ph-btn:hover {
        background: var(--ph-blue);
        color: #fff;
        transform: translateY(-1px);
      }
      .ph-btn.warn {
        margin-left: 10px;
        color: #fff;
        background: var(--ph-orange);
        border-color: var(--ph-orange);
      }
      .ph-btn.warn:hover {
        background: var(--ph-orange-ink);
        border-color: var(--ph-orange-ink);
      }

      /* ---------- Alert ---------- */
      .ph-alert {
        margin-bottom: 16px;
        padding: 13px 16px;
        font-size: 13.5px;
        color: var(--ph-orange-ink);
        background: var(--ph-orange-soft);
        border: 1px solid var(--ph-line);
        border-left: 4px solid var(--ph-orange);
        border-radius: 10px;
        animation: phFade 0.3s ease both;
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
        border: 1px solid var(--ph-line);
        border-top: 3px solid var(--ph-blue);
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
      .kpi.warn {
        border-top-color: var(--ph-orange);
      }
      .kpi .lbl {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--ph-muted);
      }
      .kpi .val {
        margin-top: 4px;
        font-size: 22px;
        font-weight: 700;
        color: var(--ph-text);
      }

      /* ---------- Panels & tables ---------- */
      .panel {
        margin-bottom: 18px;
        background: #fff;
        border: 1px solid var(--ph-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
        overflow: hidden;
      }
      .panel-head {
        padding: 14px 18px;
        border-bottom: 1px solid var(--ph-line);
        background: #fff;
      }
      .panel-head h3 {
        margin: 0;
        padding-left: 12px;
        font-family: var(--font-display);
        font-size: 16px;
        font-weight: 700;
        color: var(--ph-text);
        border-left: 4px solid var(--ph-blue);
      }
      .table-wrap {
        overflow-x: auto;
      }
      table.ph {
        width: 100%;
        border-collapse: collapse;
        color: var(--ph-text);
      }
      table.ph.ledger {
        min-width: 720px;
      }
      table.ph thead th {
        position: sticky;
        top: 0;
        z-index: 1;
        padding: 12px;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        text-align: left;
        white-space: nowrap;
        color: #fff;
        background: var(--ph-blue);
        border: 0;
      }
      table.ph .right {
        text-align: right;
      }
      table.ph tbody td {
        padding: 11px 12px;
        font-size: 13.5px;
        vertical-align: middle;
        border-bottom: 1px solid var(--ph-line);
        transition: background 0.15s ease;
      }
      table.ph tbody tr:hover td {
        background: var(--ph-blue-soft);
      }
      table.ph tbody tr:last-child td {
        border-bottom: 0;
      }
      .num {
        font-variant-numeric: tabular-nums;
      }
      .muted {
        color: var(--ph-muted);
      }
      .amt {
        font-weight: 600;
        color: var(--ph-blue);
      }
      .pos {
        font-weight: 600;
        color: var(--ph-orange-ink);
      }

      /* type / method badges */
      .ph-badge {
        display: inline-block;
        padding: 2px 10px;
        font-size: 11.5px;
        font-weight: 600;
        white-space: nowrap;
        color: var(--ph-text);
        background: var(--ph-surface);
        border-radius: 999px;
        box-shadow: inset 0 0 0 1px var(--ph-line);
      }
      .ph-badge.k-payment {
        color: var(--ph-blue);
        background: var(--ph-blue-soft);
        box-shadow: none;
      }

      table.ph tbody tr.empty-row td {
        padding: 30px 12px;
        text-align: center;
        color: var(--ph-muted);
      }
      table.ph tbody tr.empty-row:hover td {
        background: transparent;
      }
      table.ph tbody tr.empty-row.err td {
        color: var(--ph-orange-ink);
      }

      @media (max-width: 640px) {
        .ph-filters > *,
        .ph-search {
          width: 100%;
          flex: 1 1 100%;
        }
        .ph-field {
          justify-content: space-between;
        }
        .ph-date {
          flex: 1;
        }
        .kpi .val {
          font-size: 19px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .kpi-grid,
        .panel,
        .ph-alert {
          animation: none;
        }
        .kpi,
        .ph-btn {
          transition: none;
        }
      }
    `,
  ],
  template: `
    <div class="toolbar">
      <div class="left ph-filters">
        <div class="ph-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <app-customer-select
            [(ngModel)]="customerId"
            (ngModelChange)="onCustomerChange()"
            emptyLabel="All Customers"
          ></app-customer-select>
        </div>

        <!-- Overall list filters (no customer selected) -->
        <ng-container *ngIf="!customerId">
          <div class="ph-search">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input
              type="text"
              [(ngModel)]="query"
              (ngModelChange)="onFilter()"
              placeholder="Search customer, phone or bill #…"
            />
          </div>
          <input
            class="ph-date"
            type="date"
            [(ngModel)]="dateFilter"
            (ngModelChange)="onFilter()"
          />
        </ng-container>

        <!-- Customer history range filters -->
        <ng-container *ngIf="customerId">
          <label class="ph-field">
            Start Date
            <input
              class="ph-date"
              type="date"
              [(ngModel)]="startDate"
              [max]="endDate || ''"
              (ngModelChange)="onRangeChange()"
            />
          </label>
          <label class="ph-field">
            End Date
            <input
              class="ph-date"
              type="date"
              [(ngModel)]="endDate"
              [min]="startDate || ''"
              (ngModelChange)="onRangeChange()"
            />
          </label>
          <button
            class="ph-btn"
            *ngIf="startDate || endDate"
            (click)="clearRange()"
          >
            <i class="fa-solid fa-xmark"></i> Clear dates
          </button>
        </ng-container>
      </div>
    </div>

    <!-- ============ CUSTOMER LEDGER ============ -->
    <ng-container *ngIf="customerId">
      <div *ngIf="rangeError" class="ph-alert">
        {{ rangeError }}
      </div>

      <div
        class="kpi-grid"
        *ngIf="history"
        style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
      >
        <div class="kpi">
          <div class="lbl">Payments{{ rangeLabel() }}</div>
          <div class="val">{{ fmtMoney(history.summary.payments) }}</div>
        </div>
        <div class="kpi warn">
          <div class="lbl">Outstanding Now</div>
          <div class="val">
            {{ fmtMoney(history.summary.currentOutstanding) }}
          </div>
        </div>
        <div class="kpi">
          <div class="lbl">Advance Balance Now</div>
          <div class="val">
            {{ fmtMoney(history.summary.currentAdvanceBalance) }}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h3>
            Payment History —
            {{ history?.customer?.fullName || selectedName() }}
          </h3>
        </div>
        <div class="panel-body">
          <div class="table-wrap">
            <table class="ph ledger">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Bill #</th>
                  <th class="right">Payment</th>
                  <th>Method</th>
                  <th class="right">Remaining Balance</th>
                  <th>Remarks</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let e of entries; trackBy: trackByEntry">
                  <td>{{ fmtDate(e.date) }}</td>
                  <td>
                    <span class="ph-badge" [ngClass]="'k-' + e.kind">{{
                      kindLabel(e)
                    }}</span>
                  </td>
                  <td class="num muted">{{ e.billRef || '—' }}</td>
                  <td class="right num amt">
                    {{ e.paymentAmount ? fmtMoney(e.paymentAmount) : '—' }}
                  </td>
                  <td>{{ e.method || '—' }}</td>
                  <td
                    class="right num"
                    [class.pos]="(e.remainingBalance || 0) > 0"
                  >
                    {{
                      e.remainingBalance === null
                        ? '—'
                        : fmtMoney(e.remainingBalance)
                    }}
                  </td>
                  <td class="muted">{{ e.remarks || '—' }}</td>
                </tr>
                <tr class="empty-row" *ngIf="loadingHistory">
                  <td colspan="7">Loading payment history…</td>
                </tr>
                <tr
                  class="empty-row err"
                  *ngIf="!loadingHistory && historyError"
                >
                  <td colspan="7">
                    {{ historyError }}
                    <button class="ph-btn warn" (click)="loadHistory()">
                      Retry
                    </button>
                  </td>
                </tr>
                <tr
                  class="empty-row"
                  *ngIf="
                    !loadingHistory &&
                    !historyError &&
                    !rangeError &&
                    !entries.length
                  "
                >
                  <td colspan="7">
                    {{
                      startDate || endDate
                        ? 'No payments for this customer in the selected dates.'
                        : 'No payments recorded for this customer yet.'
                    }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>

    <!-- ============ ALL PAYMENTS (unchanged) ============ -->
    <div class="panel" *ngIf="!customerId">
      <div class="panel-body">
        <div class="table-wrap">
          <table class="ph">
            <thead>
              <tr>
                <th>Bill #</th>
                <th>Date</th>
                <th>Customer</th>
                <th class="right">Received</th>
                <th>Method</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of payments; trackBy: trackByPayment">
                <td class="num muted">{{ billLabel(p) }}</td>
                <td>{{ fmtDate(p.paymentDate) }}</td>
                <td>{{ customerName(p) }}</td>
                <td class="right num amt">
                  {{ fmtMoney(p.receivedAmount) }}
                </td>
                <td>
                  <span class="ph-badge">{{ p.method }}</span>
                </td>
                <td class="muted">{{ p.remarks || '—' }}</td>
              </tr>
              <tr class="empty-row" *ngIf="loadingList">
                <td colspan="6">Loading payments…</td>
              </tr>
              <tr class="empty-row err" *ngIf="!loadingList && listError">
                <td colspan="6">{{ listError }}</td>
              </tr>
              <tr
                class="empty-row"
                *ngIf="!loadingList && !listError && !payments.length"
              >
                <td colspan="6">No payments match your filters.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
})
export class PaymentHistoryComponent implements OnInit, OnDestroy {
  customers: Customer[] = [];
  customerId = '';

  /* all-payments list */
  payments: Payment[] = [];
  query = '';
  dateFilter = '';
  loadingList = false;
  listError = '';
  private filterTimeout: any;
  private listSub?: Subscription;

  /* customer ledger */
  startDate = '';
  endDate = '';
  history: CustomerPaymentHistory | null = null;
  entries: LedgerEntry[] = [];
  loadingHistory = false;
  historyError = '';
  rangeError = '';
  private historySub?: Subscription;

  fmtDate = fmtDate;
  fmtMoney = fmtMoney;

  constructor(
    private paymentService: PaymentService,
    private customerService: CustomerService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.customerService.all().subscribe({
      next: (res) => (this.customers = res.data),
      error: () => this.toast.error('Could not load the customer list.'),
    });
    this.load();
  }

  ngOnDestroy(): void {
    clearTimeout(this.filterTimeout);
    this.listSub?.unsubscribe();
    this.historySub?.unsubscribe();
  }

  /* -------------------- all payments -------------------- */

  load(): void {
    this.loadingList = true;
    this.listError = '';
    this.listSub?.unsubscribe();
    this.listSub = this.paymentService
      .list({ q: this.query, date: this.dateFilter })
      .subscribe({
        next: (res) => {
          this.payments = Array.isArray(res.data) ? res.data : [];
          this.loadingList = false;
        },
        error: (err) => {
          this.payments = [];
          this.loadingList = false;
          this.listError =
            err?.error?.message || 'Could not load payments. Please try again.';
        },
      });
  }

  onFilter(): void {
    clearTimeout(this.filterTimeout);
    this.filterTimeout = setTimeout(() => this.load(), 300);
  }

  customerName(p: Payment): string {
    return typeof p.customerId === 'string'
      ? '—'
      : p.customerId?.fullName || '—';
  }
  billLabel(p: Payment): string {
    return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
  }

  /* -------------------- customer ledger -------------------- */

  onCustomerChange(): void {
    this.history = null;
    this.entries = [];
    this.historyError = '';
    this.rangeError = '';
    if (this.customerId) {
      this.loadHistory();
    } else {
      this.historySub?.unsubscribe();
      this.load();
    }
  }

  onRangeChange(): void {
    this.loadHistory();
  }

  clearRange(): void {
    this.startDate = '';
    this.endDate = '';
    this.loadHistory();
  }

  selectedName(): string {
    return (
      this.customers.find((c) => c._id === this.customerId)?.fullName || ''
    );
  }

  rangeLabel(): string {
    if (!this.startDate && !this.endDate) return '';
    return ' (selected dates)';
  }

  kindLabel(e: LedgerEntry): string {
    // Advance / adjustment entry types are intentionally not shown in the
    // customer ledger anymore — only payments are displayed.
    return e.kind === 'payment' ? 'Payment' : e.kind;
  }

  trackByPayment(_i: number, p: { _id: string }): string {
    return p._id;
  }

  trackByEntry(_i: number, e: LedgerEntry): string {
    return e.kind + e.id;
  }

  loadHistory(): void {
    if (!this.customerId) return;
    this.rangeError = '';
    if (this.startDate && this.endDate && this.startDate > this.endDate) {
      this.historySub?.unsubscribe();
      this.loadingHistory = false;
      this.entries = [];
      this.history = null;
      this.rangeError = 'Start Date cannot be after End Date.';
      return;
    }
    this.loadingHistory = true;
    this.historyError = '';
    this.historySub?.unsubscribe(); // a newer request supersedes an older, slower one
    this.historySub = this.paymentService
      .customerHistory(this.customerId, {
        startDate: this.startDate,
        endDate: this.endDate,
      })
      .subscribe({
        next: (res) => {
          this.history = res.data;
          // Only payment rows are shown in the customer ledger; advance and
          // adjustment entries are filtered out here.
          this.entries = (res.data.entries || []).filter(
            (e) => e.kind === 'payment',
          );
          this.loadingHistory = false;
        },
        error: (err) => {
          this.history = null;
          this.entries = [];
          this.loadingHistory = false;
          this.historyError =
            err?.error?.message ||
            "Could not load this customer's payment history.";
        },
      });
  }
}
