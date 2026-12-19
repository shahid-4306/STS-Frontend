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

// // /**
// //  * Payment History: the overall payments list (no customer selected) and the
// //  * per-customer ledger with its date-range filter.
// //  *
// //  * Colour scheme: STS logo blue as the main colour, logo orange only for
// //  * outstanding / adjustments / errors. Every element uses a single colour (no
// //  * gradients, no mixed-colour parts). Change the --ph-* variables on :host to
// //  * match the exact logo colours.
// //  */
// // @Component({
// //   selector: 'app-payment-history',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule, CustomerSelectComponent],
// //   styles: [
// //     `
// //       :host {
// //         display: block;
// //         --ph-blue: #1f4e9c;
// //         --ph-blue-dark: #173b78;
// //         --ph-blue-soft: #e8eef8;
// //         --ph-orange: #f28c1b;
// //         --ph-orange-ink: #b8600a;
// //         --ph-orange-soft: #fdf0e1;
// //         --ph-text: #1b2433;
// //         --ph-muted: #6b7686;
// //         --ph-line: #e3e7ee;
// //         --ph-surface: #f4f6f9;
// //       }

// //       @keyframes phFade {
// //         from {
// //           opacity: 0;
// //           transform: translateY(6px);
// //         }
// //         to {
// //           opacity: 1;
// //           transform: none;
// //         }
// //       }
// //       .kpi-grid,
// //       .panel {
// //         animation: phFade 0.35s ease both;
// //       }

// //       /* ---------- Filter bar ---------- */
// //       .toolbar {
// //         display: flex;
// //         flex-wrap: wrap;
// //         align-items: center;
// //         gap: 12px;
// //         padding: 12px 14px;
// //         margin-bottom: 16px;
// //         background: #fff;
// //         border: 1px solid var(--ph-line);
// //         border-radius: 12px;
// //         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
// //       }
// //       .ph-filters {
// //         display: flex;
// //         flex-wrap: wrap;
// //         align-items: center;
// //         gap: 10px;
// //         width: 100%;
// //       }

// //       /* search bars (customer picker + text search) */
// //       .ph-search {
// //         position: relative;
// //         display: flex;
// //         align-items: center;
// //         width: 300px;
// //         max-width: 100%;
// //         background: #fff;
// //         border: 1px solid var(--ph-line);
// //         border-radius: 10px;
// //         transition:
// //           border-color 0.15s ease,
// //           box-shadow 0.15s ease;
// //       }
// //       .ph-search:hover {
// //         border-color: var(--ph-blue);
// //       }
// //       .ph-search:focus-within {
// //         border-color: var(--ph-blue);
// //         box-shadow: 0 0 0 3px var(--ph-blue-soft);
// //       }
// //       .ph-search > i {
// //         position: absolute;
// //         left: 13px;
// //         z-index: 2;
// //         font-size: 13px;
// //         color: var(--ph-muted);
// //         pointer-events: none;
// //         transition: color 0.15s ease;
// //       }
// //       .ph-search:focus-within > i {
// //         color: var(--ph-blue);
// //       }
// //       .ph-search app-customer-select {
// //         display: block;
// //         flex: 1;
// //         width: 100%;
// //       }
// //       .ph-search ::ng-deep input {
// //         width: 100%;
// //         padding: 10px 12px 10px 36px;
// //         font-size: 13.5px;
// //         color: var(--ph-text);
// //         background: transparent;
// //         border: 0 !important;
// //         border-radius: 10px;
// //         box-shadow: none !important;
// //         outline: none;
// //       }
// //       .ph-search ::ng-deep input::placeholder {
// //         color: var(--ph-muted);
// //       }

// //       /* date fields */
// //       .ph-field {
// //         display: inline-flex;
// //         align-items: center;
// //         gap: 8px;
// //         font-size: 12.5px;
// //         font-weight: 600;
// //         color: var(--ph-muted);
// //       }
// //       .ph-date {
// //         padding: 9px 12px;
// //         font-size: 13.5px;
// //         color: var(--ph-text);
// //         background: #fff;
// //         border: 1px solid var(--ph-line);
// //         border-radius: 8px;
// //         transition:
// //           border-color 0.15s ease,
// //           box-shadow 0.15s ease;
// //       }
// //       .ph-date:hover {
// //         border-color: var(--ph-blue);
// //       }
// //       .ph-date:focus {
// //         outline: none;
// //         border-color: var(--ph-blue);
// //         box-shadow: 0 0 0 3px var(--ph-blue-soft);
// //       }

// //       /* buttons */
// //       .ph-btn {
// //         display: inline-flex;
// //         align-items: center;
// //         gap: 6px;
// //         padding: 8px 14px;
// //         font-size: 12.5px;
// //         font-weight: 600;
// //         color: var(--ph-blue);
// //         background: #fff;
// //         border: 1px solid var(--ph-blue);
// //         border-radius: 8px;
// //         cursor: pointer;
// //         transition:
// //           background 0.15s ease,
// //           color 0.15s ease,
// //           transform 0.15s ease;
// //       }
// //       .ph-btn:hover {
// //         background: var(--ph-blue);
// //         color: #fff;
// //         transform: translateY(-1px);
// //       }
// //       .ph-btn.warn {
// //         margin-left: 10px;
// //         color: #fff;
// //         background: var(--ph-orange);
// //         border-color: var(--ph-orange);
// //       }
// //       .ph-btn.warn:hover {
// //         background: var(--ph-orange-ink);
// //         border-color: var(--ph-orange-ink);
// //       }

// //       /* ---------- Alert ---------- */
// //       .ph-alert {
// //         margin-bottom: 16px;
// //         padding: 13px 16px;
// //         font-size: 13.5px;
// //         color: var(--ph-orange-ink);
// //         background: var(--ph-orange-soft);
// //         border: 1px solid var(--ph-line);
// //         border-left: 4px solid var(--ph-orange);
// //         border-radius: 10px;
// //         animation: phFade 0.3s ease both;
// //       }

// //       /* ---------- KPI cards ---------- */
// //       .kpi-grid {
// //         display: grid;
// //         gap: 14px;
// //         margin-bottom: 18px;
// //       }
// //       .kpi {
// //         padding: 14px 16px;
// //         background: #fff;
// //         border: 1px solid var(--ph-line);
// //         border-top: 3px solid var(--ph-blue);
// //         border-radius: 12px;
// //         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
// //         transition:
// //           transform 0.18s ease,
// //           box-shadow 0.18s ease;
// //       }
// //       .kpi:hover {
// //         transform: translateY(-2px);
// //         box-shadow: 0 8px 18px rgba(23, 59, 120, 0.12);
// //       }
// //       .kpi.warn {
// //         border-top-color: var(--ph-orange);
// //       }
// //       .kpi .lbl {
// //         font-size: 11px;
// //         font-weight: 600;
// //         letter-spacing: 0.5px;
// //         text-transform: uppercase;
// //         color: var(--ph-muted);
// //       }
// //       .kpi .val {
// //         margin-top: 4px;
// //         font-size: 22px;
// //         font-weight: 700;
// //         color: var(--ph-text);
// //       }

// //       /* ---------- Panels & tables ---------- */
// //       .panel {
// //         margin-bottom: 18px;
// //         background: #fff;
// //         border: 1px solid var(--ph-line);
// //         border-radius: 12px;
// //         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
// //         overflow: hidden;
// //       }
// //       .panel-head {
// //         padding: 14px 18px;
// //         border-bottom: 1px solid var(--ph-line);
// //         background: #fff;
// //       }
// //       .panel-head h3 {
// //         margin: 0;
// //         padding-left: 12px;
// //         font-family: var(--font-display);
// //         font-size: 16px;
// //         font-weight: 700;
// //         color: var(--ph-text);
// //         border-left: 4px solid var(--ph-blue);
// //       }
// //       .table-wrap {
// //         overflow-x: auto;
// //       }
// //       table.ph {
// //         width: 100%;
// //         border-collapse: collapse;
// //         color: var(--ph-text);
// //       }
// //       table.ph.ledger {
// //         min-width: 720px;
// //       }
// //       table.ph thead th {
// //         position: sticky;
// //         top: 0;
// //         z-index: 1;
// //         padding: 12px;
// //         font-size: 11.5px;
// //         font-weight: 600;
// //         letter-spacing: 0.5px;
// //         text-transform: uppercase;
// //         text-align: left;
// //         white-space: nowrap;
// //         color: #fff;
// //         background: var(--ph-blue);
// //         border: 0;
// //       }
// //       table.ph .right {
// //         text-align: right;
// //       }
// //       table.ph tbody td {
// //         padding: 11px 12px;
// //         font-size: 13.5px;
// //         vertical-align: middle;
// //         border-bottom: 1px solid var(--ph-line);
// //         transition: background 0.15s ease;
// //       }
// //       table.ph tbody tr:hover td {
// //         background: var(--ph-blue-soft);
// //       }
// //       table.ph tbody tr:last-child td {
// //         border-bottom: 0;
// //       }
// //       .num {
// //         font-variant-numeric: tabular-nums;
// //       }
// //       .muted {
// //         color: var(--ph-muted);
// //       }
// //       .amt {
// //         font-weight: 600;
// //         color: var(--ph-blue);
// //       }
// //       .pos {
// //         font-weight: 600;
// //         color: var(--ph-orange-ink);
// //       }

// //       /* type / method badges */
// //       .ph-badge {
// //         display: inline-block;
// //         padding: 2px 10px;
// //         font-size: 11.5px;
// //         font-weight: 600;
// //         white-space: nowrap;
// //         color: var(--ph-text);
// //         background: var(--ph-surface);
// //         border-radius: 999px;
// //         box-shadow: inset 0 0 0 1px var(--ph-line);
// //       }
// //       .ph-badge.k-payment {
// //         color: var(--ph-blue);
// //         background: var(--ph-blue-soft);
// //         box-shadow: none;
// //       }

// //       table.ph tbody tr.empty-row td {
// //         padding: 30px 12px;
// //         text-align: center;
// //         color: var(--ph-muted);
// //       }
// //       table.ph tbody tr.empty-row:hover td {
// //         background: transparent;
// //       }
// //       table.ph tbody tr.empty-row.err td {
// //         color: var(--ph-orange-ink);
// //       }

// //       @media (max-width: 640px) {
// //         .ph-filters > *,
// //         .ph-search {
// //           width: 100%;
// //           flex: 1 1 100%;
// //         }
// //         .ph-field {
// //           justify-content: space-between;
// //         }
// //         .ph-date {
// //           flex: 1;
// //         }
// //         .kpi .val {
// //           font-size: 19px;
// //         }
// //       }
// //       @media (prefers-reduced-motion: reduce) {
// //         .kpi-grid,
// //         .panel,
// //         .ph-alert {
// //           animation: none;
// //         }
// //         .kpi,
// //         .ph-btn {
// //           transition: none;
// //         }
// //       }
// //     `,
// //   ],
// //   template: `
// //     <div class="toolbar">
// //       <div class="left ph-filters">
// //         <div class="ph-search">
// //           <i class="fa-solid fa-magnifying-glass"></i>
// //           <app-customer-select
// //             [(ngModel)]="customerId"
// //             (ngModelChange)="onCustomerChange()"
// //             emptyLabel="All Customers"
// //           ></app-customer-select>
// //         </div>

// //         <!-- Overall list filters (no customer selected) -->
// //         <ng-container *ngIf="!customerId">
// //           <div class="ph-search">
// //             <i class="fa-solid fa-magnifying-glass"></i>
// //             <input
// //               type="text"
// //               [(ngModel)]="query"
// //               (ngModelChange)="onFilter()"
// //               placeholder="Search customer, phone or bill #…"
// //             />
// //           </div>
// //           <input
// //             class="ph-date"
// //             type="date"
// //             [(ngModel)]="dateFilter"
// //             (ngModelChange)="onFilter()"
// //           />
// //         </ng-container>

// //         <!-- Customer history range filters -->
// //         <ng-container *ngIf="customerId">
// //           <label class="ph-field">
// //             Start Date
// //             <input
// //               class="ph-date"
// //               type="date"
// //               [(ngModel)]="startDate"
// //               [max]="endDate || ''"
// //               (ngModelChange)="onRangeChange()"
// //             />
// //           </label>
// //           <label class="ph-field">
// //             End Date
// //             <input
// //               class="ph-date"
// //               type="date"
// //               [(ngModel)]="endDate"
// //               [min]="startDate || ''"
// //               (ngModelChange)="onRangeChange()"
// //             />
// //           </label>
// //           <button
// //             class="ph-btn"
// //             *ngIf="startDate || endDate"
// //             (click)="clearRange()"
// //           >
// //             <i class="fa-solid fa-xmark"></i> Clear dates
// //           </button>
// //         </ng-container>
// //       </div>
// //     </div>

// //     <!-- ============ CUSTOMER LEDGER ============ -->
// //     <ng-container *ngIf="customerId">
// //       <div *ngIf="rangeError" class="ph-alert">
// //         {{ rangeError }}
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
// //             <table class="ph ledger">
// //               <thead>
// //                 <tr>
// //                   <th>Date</th>
// //                   <th>Type</th>
// //                   <th>Bill #</th>
// //                   <th class="right">Payment</th>
// //                   <th>Method</th>
// //                   <th class="right">Remaining Balance</th>
// //                   <th>Remarks</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let e of entries; trackBy: trackByEntry">
// //                   <td>{{ fmtDate(e.date) }}</td>
// //                   <td>
// //                     <span class="ph-badge" [ngClass]="'k-' + e.kind">{{
// //                       kindLabel(e)
// //                     }}</span>
// //                   </td>
// //                   <td class="num muted">{{ e.billRef || '—' }}</td>
// //                   <td class="right num amt">
// //                     {{ e.paymentAmount ? fmtMoney(e.paymentAmount) : '—' }}
// //                   </td>
// //                   <td>{{ e.method || '—' }}</td>
// //                   <td
// //                     class="right num"
// //                     [class.pos]="(e.remainingBalance || 0) > 0"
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
// //                   <td colspan="7">Loading payment history…</td>
// //                 </tr>
// //                 <tr
// //                   class="empty-row err"
// //                   *ngIf="!loadingHistory && historyError"
// //                 >
// //                   <td colspan="7">
// //                     {{ historyError }}
// //                     <button class="ph-btn warn" (click)="loadHistory()">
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
// //                   <td colspan="7">
// //                     {{
// //                       startDate || endDate
// //                         ? 'No payments for this customer in the selected dates.'
// //                         : 'No payments recorded for this customer yet.'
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
// //           <table class="ph">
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
// //                 <td class="right num amt">
// //                   {{ fmtMoney(p.receivedAmount) }}
// //                 </td>
// //                 <td>
// //                   <span class="ph-badge">{{ p.method }}</span>
// //                 </td>
// //                 <td class="muted">{{ p.remarks || '—' }}</td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="loadingList">
// //                 <td colspan="6">Loading payments…</td>
// //               </tr>
// //               <tr class="empty-row err" *ngIf="!loadingList && listError">
// //                 <td colspan="6">{{ listError }}</td>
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
// //     // Advance / adjustment entry types are intentionally not shown in the
// //     // customer ledger anymore — only payments are displayed.
// //     return e.kind === 'payment' ? 'Payment' : e.kind;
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
// //           // Only payment rows are shown in the customer ledger; advance and
// //           // adjustment entries are filtered out here.
// //           this.entries = (res.data.entries || []).filter(
// //             (e) => e.kind === 'payment',
// //           );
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

// /** One normalised payment row, used for every analysis figure on the page. */
// interface AnalysisRow {
//   amount: number;
//   method: string;
//   customer: string;
//   date: string;
// }
// interface Share {
//   name: string;
//   count: number;
//   total: number;
//   pct: number;
//   bar: number;
// }
// interface Stats {
//   count: number;
//   total: number;
//   avg: number;
//   max: number;
//   last: string;
// }
// type Preset = '' | 'month' | '30' | 'year';

// const EMPTY_STATS: Stats = { count: 0, total: 0, avg: 0, max: 0, last: '' };

// function iso(d: Date): string {
//   const m = String(d.getMonth() + 1).padStart(2, '0');
//   const day = String(d.getDate()).padStart(2, '0');
//   return `${d.getFullYear()}-${m}-${day}`;
// }

// /**
//  * Payment History
//  *  - no customer selected: every payment received, with filters + analysis
//  *    (totals, average, largest, split by method, top customers)
//  *  - customer selected: that customer's payment ledger, date range + quick
//  *    ranges, current outstanding / advance and the same analysis.
//  *
//  * Colours: every colour comes from the global styles.css tokens (--blue,
//  * --orange ...). Change the logo colours there and this page follows. Each
//  * element uses one colour only (no gradients, no mixed-colour parts); orange
//  * is used sparingly for money still owed and errors.
//  */
// @Component({
//   selector: 'app-payment-history',
//   standalone: true,
//   imports: [CommonModule, FormsModule, CustomerSelectComponent],
//   styles: [
//     `
//       :host {
//         display: block;
//         --ph-blue: var(--blue);
//         --ph-blue-dark: var(--blue-dark);
//         --ph-blue-mid: var(--blue-mid);
//         --ph-blue-soft: var(--blue-soft);
//         --ph-orange: var(--orange);
//         --ph-orange-ink: var(--orange-ink);
//         --ph-orange-soft: var(--orange-soft);
//         --ph-text: var(--ink);
//         --ph-soft: var(--ink-soft);
//         --ph-muted: var(--ink-faint);
//         --ph-line: var(--line);
//         --ph-line-soft: var(--line-soft);
//         --ph-surface: var(--surface);
//         --ph-shadow: var(--shadow);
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
//       .ph-head,
//       .kpi-grid,
//       .an-grid,
//       .panel {
//         animation: phFade 0.35s ease both;
//       }

//       /* ---------- Page header ---------- */
//       .ph-head {
//         display: flex;
//         align-items: center;
//         flex-wrap: wrap;
//         gap: 16px;
//         padding: 18px 22px;
//         margin-bottom: 16px;
//         color: #fff;
//         background: var(--ph-blue);
//         border-radius: 12px;
//         box-shadow: var(--ph-shadow);
//       }
//       .ph-head .ico {
//         display: grid;
//         place-items: center;
//         width: 46px;
//         height: 46px;
//         font-size: 20px;
//         color: #fff;
//         background: rgba(255, 255, 255, 0.16);
//         border-radius: 12px;
//       }
//       .ph-head h2 {
//         margin: 0;
//         font-size: 21px;
//         font-weight: 700;
//         color: #fff;
//       }
//       .ph-head p {
//         margin: 2px 0 0;
//         font-size: 13px;
//         color: rgba(255, 255, 255, 0.78);
//       }
//       .ph-head .acts {
//         display: flex;
//         gap: 8px;
//         margin-left: auto;
//       }
//       .hbtn {
//         display: inline-flex;
//         align-items: center;
//         gap: 7px;
//         padding: 8px 14px;
//         font-size: 13px;
//         font-weight: 600;
//         color: #fff;
//         background: transparent;
//         border: 1.5px solid rgba(255, 255, 255, 0.7);
//         border-radius: 8px;
//         cursor: pointer;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease,
//           transform 0.15s ease;
//       }
//       .hbtn:hover:not(:disabled) {
//         background: rgba(255, 255, 255, 0.16);
//         transform: translateY(-1px);
//       }
//       .hbtn.solid {
//         color: var(--ph-blue-dark);
//         background: #fff;
//         border-color: #fff;
//       }
//       .hbtn.solid:hover:not(:disabled) {
//         background: var(--ph-blue-soft);
//       }
//       .hbtn:disabled {
//         opacity: 0.55;
//         cursor: not-allowed;
//       }
//       .hbtn:focus-visible {
//         outline: 2px solid #fff;
//         outline-offset: 2px;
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
//         box-shadow: var(--ph-shadow);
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
//         border: 1.5px solid var(--ph-line);
//         border-radius: 10px;
//         transition:
//           border-color 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .ph-search:hover {
//         border-color: var(--ph-blue-mid);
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
//         min-width: 0;
//       }
//       .ph-search ::ng-deep input {
//         width: 100%;
//         padding: 10px 32px 10px 36px;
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
//         border: 1.5px solid var(--ph-line);
//         border-radius: 8px;
//         transition:
//           border-color 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .ph-date:hover {
//         border-color: var(--ph-blue-mid);
//       }
//       .ph-date:focus {
//         outline: none;
//         border-color: var(--ph-blue);
//         box-shadow: 0 0 0 3px var(--ph-blue-soft);
//       }

//       /* quick range chips */
//       .ph-chips {
//         display: flex;
//         flex-wrap: wrap;
//         gap: 6px;
//       }
//       .ph-chip {
//         padding: 7px 13px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: var(--ph-soft);
//         background: #fff;
//         border: 1.5px solid var(--ph-line);
//         border-radius: 999px;
//         cursor: pointer;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease,
//           border-color 0.15s ease;
//       }
//       .ph-chip:hover {
//         color: var(--ph-blue);
//         border-color: var(--ph-blue);
//       }
//       .ph-chip.on {
//         color: #fff;
//         background: var(--ph-blue);
//         border-color: var(--ph-blue);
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
//         border: 1.5px solid var(--ph-blue);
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
//         grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
//         gap: 14px;
//         margin-bottom: 18px;
//       }
//       .kpi {
//         min-width: 0;
//         padding: 14px 16px;
//         background: #fff;
//         border: 1px solid var(--ph-line);
//         border-top: 3px solid var(--ph-blue);
//         border-radius: 12px;
//         box-shadow: var(--ph-shadow);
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
//         margin-top: 6px;
//         font-family: var(--font-mono);
//         font-size: 22px;
//         font-weight: 700;
//         color: var(--ph-text);
//         overflow-wrap: anywhere;
//       }
//       .kpi .sub {
//         margin-top: 3px;
//         font-size: 11.5px;
//         color: var(--ph-muted);
//       }

//       /* ---------- Analysis panels ---------- */
//       .an-grid {
//         display: grid;
//         grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//         gap: 18px;
//         margin-bottom: 18px;
//       }
//       .an-grid .panel {
//         margin-bottom: 0;
//       }
//       .bar-row + .bar-row {
//         margin-top: 14px;
//       }
//       .bar-top {
//         display: flex;
//         align-items: baseline;
//         justify-content: space-between;
//         gap: 10px;
//         margin-bottom: 6px;
//         font-size: 13px;
//       }
//       .bar-name {
//         min-width: 0;
//         font-weight: 600;
//         color: var(--ph-text);
//         overflow: hidden;
//         text-overflow: ellipsis;
//         white-space: nowrap;
//       }
//       .bar-val {
//         flex: none;
//         font-size: 12.5px;
//         color: var(--ph-soft);
//       }
//       .bar-val b {
//         color: var(--ph-text);
//       }
//       .bar-track {
//         height: 8px;
//         background: var(--ph-blue-soft);
//         border-radius: 99px;
//         overflow: hidden;
//       }
//       .bar-fill {
//         height: 100%;
//         background: var(--ph-blue);
//         border-radius: 99px;
//         transition: width 0.45s ease;
//       }

//       /* ---------- Panels & tables ---------- */
//       .panel {
//         margin-bottom: 18px;
//         background: #fff;
//         border: 1px solid var(--ph-line);
//         border-radius: 12px;
//         box-shadow: var(--ph-shadow);
//         overflow: hidden;
//       }
//       .panel-head {
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         gap: 10px;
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
//       .panel-head .cnt {
//         font-size: 12px;
//         font-weight: 600;
//         color: var(--ph-muted);
//       }
//       .panel-body.pad {
//         padding: 16px 18px;
//       }
//       .table-wrap {
//         max-height: 620px;
//         overflow: auto;
//         -webkit-overflow-scrolling: touch;
//       }
//       table.ph {
//         width: 100%;
//         border-collapse: collapse;
//         color: var(--ph-text);
//       }
//       table.ph.ledger {
//         min-width: 720px;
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
//         border-bottom: 1px solid var(--ph-line-soft);
//         transition: background 0.15s ease;
//       }
//       table.ph tbody tr:hover td {
//         background: var(--ph-blue-soft);
//       }
//       table.ph tbody tr:last-child td {
//         border-bottom: 0;
//       }
//       table.ph tfoot td {
//         padding: 12px;
//         font-size: 13.5px;
//         font-weight: 700;
//         color: var(--ph-blue-dark);
//         background: var(--ph-blue-soft);
//         border-top: 2px solid var(--ph-blue);
//       }
//       .num {
//         font-family: var(--font-mono);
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
//         color: var(--ph-soft);
//         background: var(--ph-surface);
//         border-radius: 999px;
//         box-shadow: inset 0 0 0 1px var(--ph-line);
//       }
//       .ph-badge.k-payment {
//         color: var(--ph-blue);
//         background: var(--ph-blue-soft);
//         box-shadow: none;
//       }

//       table.ph tbody tr.empty-row td {
//         padding: 34px 12px;
//         text-align: center;
//         color: var(--ph-muted);
//       }
//       table.ph tbody tr.empty-row:hover td {
//         background: transparent;
//       }
//       table.ph tbody tr.empty-row.err td {
//         color: var(--ph-orange-ink);
//       }
//       .empty-row i {
//         margin-right: 8px;
//       }

//       @media (max-width: 640px) {
//         .ph-head .acts {
//           width: 100%;
//           margin-left: 0;
//         }
//         .ph-head .hbtn {
//           flex: 1;
//           justify-content: center;
//         }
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
//         .ph-head,
//         .kpi-grid,
//         .an-grid,
//         .panel,
//         .ph-alert {
//           animation: none;
//         }
//         .kpi,
//         .ph-btn,
//         .hbtn,
//         .bar-fill {
//           transition: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <!-- ============ HEADER ============ -->
//     <section class="ph-head">
//       <span class="ico"><i class="fa-solid fa-money-bill-wave"></i></span>
//       <div>
//         <h2>Payment History</h2>
//         <p>{{ headSub() }}</p>
//       </div>
//       <div class="acts">
//         <button type="button" class="hbtn" (click)="refresh()">
//           <i class="fa-solid fa-rotate"></i> Refresh
//         </button>
//         <button
//           type="button"
//           class="hbtn solid"
//           [disabled]="!hasRows()"
//           (click)="exportCsv()"
//         >
//           <i class="fa-solid fa-file-csv"></i> Export CSV
//         </button>
//       </div>
//     </section>

//     <!-- ============ FILTERS ============ -->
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
//               aria-label="Search payments"
//             />
//           </div>
//           <input
//             class="ph-date"
//             type="date"
//             [(ngModel)]="dateFilter"
//             (ngModelChange)="onFilter()"
//             aria-label="Filter by date"
//           />
//           <button
//             type="button"
//             class="ph-btn"
//             *ngIf="query || dateFilter"
//             (click)="clearListFilters()"
//           >
//             <i class="fa-solid fa-xmark"></i> Clear filters
//           </button>
//         </ng-container>

//         <!-- Customer history range filters -->
//         <ng-container *ngIf="customerId">
//           <div class="ph-chips" aria-label="Quick date ranges">
//             <button
//               type="button"
//               class="ph-chip"
//               [class.on]="preset === 'month'"
//               (click)="setPreset('month')"
//             >
//               This month
//             </button>
//             <button
//               type="button"
//               class="ph-chip"
//               [class.on]="preset === '30'"
//               (click)="setPreset('30')"
//             >
//               Last 30 days
//             </button>
//             <button
//               type="button"
//               class="ph-chip"
//               [class.on]="preset === 'year'"
//               (click)="setPreset('year')"
//             >
//               This year
//             </button>
//           </div>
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
//             type="button"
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

//       <div class="kpi-grid" *ngIf="history">
//         <div class="kpi">
//           <div class="lbl">Payments{{ rangeLabel() }}</div>
//           <div class="val">{{ fmtMoney(history.summary.payments) }}</div>
//           <div class="sub">total received</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Payment Count</div>
//           <div class="val">{{ stats.count }}</div>
//           <div class="sub">
//             {{ stats.count === 1 ? 'payment' : 'payments' }} listed below
//           </div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Average Payment</div>
//           <div class="val">{{ fmtMoney(stats.avg) }}</div>
//           <div class="sub">largest {{ fmtMoney(stats.max) }}</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Last Payment</div>
//           <div class="val">{{ stats.last ? fmtDate(stats.last) : '—' }}</div>
//           <div class="sub">most recent in this view</div>
//         </div>
//         <div class="kpi warn">
//           <div class="lbl">Outstanding Now</div>
//           <div class="val">
//             {{ fmtMoney(history.summary.currentOutstanding) }}
//           </div>
//           <div class="sub">still to be paid</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Advance Balance Now</div>
//           <div class="val">
//             {{ fmtMoney(history.summary.currentAdvanceBalance) }}
//           </div>
//           <div class="sub">paid in advance</div>
//         </div>
//       </div>

//       <div class="an-grid" *ngIf="methods.length">
//         <div class="panel">
//           <div class="panel-head"><h3>Payments by Method</h3></div>
//           <div class="panel-body pad">
//             <div class="bar-row" *ngFor="let m of methods">
//               <div class="bar-top">
//                 <span class="bar-name">{{ m.name }}</span>
//                 <span class="bar-val num"
//                   ><b>{{ fmtMoney(m.total) }}</b> · {{ m.pct }}% ·
//                   {{ m.count }}</span
//                 >
//               </div>
//               <div class="bar-track">
//                 <div class="bar-fill" [style.width.%]="m.bar"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div class="panel">
//         <div class="panel-head">
//           <h3>
//             Payment History —
//             {{ history?.customer?.fullName || selectedName() }}
//           </h3>
//           <span class="cnt" *ngIf="entries.length"
//             >{{ entries.length }} record{{ entries.length === 1 ? '' : 's' }}</span
//           >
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
//                   <td colspan="7">
//                     <i class="fa-solid fa-circle-notch fa-spin"></i>Loading
//                     payment history…
//                   </td>
//                 </tr>
//                 <tr
//                   class="empty-row err"
//                   *ngIf="!loadingHistory && historyError"
//                 >
//                   <td colspan="7">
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
//                   <td colspan="7">
//                     {{
//                       startDate || endDate
//                         ? 'No payments for this customer in the selected dates.'
//                         : 'No payments recorded for this customer yet.'
//                     }}
//                   </td>
//                 </tr>
//               </tbody>
//               <tfoot *ngIf="entries.length">
//                 <tr>
//                   <td colspan="3">Total ({{ stats.count }})</td>
//                   <td class="right num">{{ fmtMoney(stats.total) }}</td>
//                   <td colspan="3"></td>
//                 </tr>
//               </tfoot>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <!-- ============ ALL PAYMENTS ============ -->
//     <ng-container *ngIf="!customerId">
//       <div class="kpi-grid" *ngIf="stats.count">
//         <div class="kpi">
//           <div class="lbl">Total Received</div>
//           <div class="val">{{ fmtMoney(stats.total) }}</div>
//           <div class="sub">{{ filterLabel() }}</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Payments</div>
//           <div class="val">{{ stats.count }}</div>
//           <div class="sub">
//             from {{ top.length ? customerCount : 0 }}
//             customer{{ customerCount === 1 ? '' : 's' }}
//           </div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Average Payment</div>
//           <div class="val">{{ fmtMoney(stats.avg) }}</div>
//           <div class="sub">per payment received</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Largest Payment</div>
//           <div class="val">{{ fmtMoney(stats.max) }}</div>
//           <div class="sub">
//             latest {{ stats.last ? fmtDate(stats.last) : '—' }}
//           </div>
//         </div>
//       </div>

//       <div class="an-grid" *ngIf="stats.count">
//         <div class="panel">
//           <div class="panel-head"><h3>Payments by Method</h3></div>
//           <div class="panel-body pad">
//             <div class="bar-row" *ngFor="let m of methods">
//               <div class="bar-top">
//                 <span class="bar-name">{{ m.name }}</span>
//                 <span class="bar-val num"
//                   ><b>{{ fmtMoney(m.total) }}</b> · {{ m.pct }}% ·
//                   {{ m.count }}</span
//                 >
//               </div>
//               <div class="bar-track">
//                 <div class="bar-fill" [style.width.%]="m.bar"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div class="panel" *ngIf="top.length">
//           <div class="panel-head"><h3>Top Customers</h3></div>
//           <div class="panel-body pad">
//             <div class="bar-row" *ngFor="let t of top">
//               <div class="bar-top">
//                 <span class="bar-name">{{ t.name }}</span>
//                 <span class="bar-val num"
//                   ><b>{{ fmtMoney(t.total) }}</b> · {{ t.pct }}% ·
//                   {{ t.count }}</span
//                 >
//               </div>
//               <div class="bar-track">
//                 <div class="bar-fill" [style.width.%]="t.bar"></div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div class="panel">
//         <div class="panel-head">
//           <h3>All Payments</h3>
//           <span class="cnt" *ngIf="payments.length"
//             >{{ payments.length }} record{{ payments.length === 1 ? '' : 's' }}</span
//           >
//         </div>
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table class="ph">
//               <thead>
//                 <tr>
//                   <th>Bill #</th>
//                   <th>Date</th>
//                   <th>Customer</th>
//                   <th class="right">Received</th>
//                   <th>Method</th>
//                   <th>Remarks</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let p of payments; trackBy: trackByPayment">
//                   <td class="num muted">{{ billLabel(p) }}</td>
//                   <td>{{ fmtDate(p.paymentDate) }}</td>
//                   <td>{{ customerName(p) }}</td>
//                   <td class="right num amt">
//                     {{ fmtMoney(p.receivedAmount) }}
//                   </td>
//                   <td>
//                     <span class="ph-badge">{{ p.method }}</span>
//                   </td>
//                   <td class="muted">{{ p.remarks || '—' }}</td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="loadingList">
//                   <td colspan="6">
//                     <i class="fa-solid fa-circle-notch fa-spin"></i>Loading
//                     payments…
//                   </td>
//                 </tr>
//                 <tr class="empty-row err" *ngIf="!loadingList && listError">
//                   <td colspan="6">
//                     {{ listError }}
//                     <button class="ph-btn warn" (click)="load()">Retry</button>
//                   </td>
//                 </tr>
//                 <tr
//                   class="empty-row"
//                   *ngIf="!loadingList && !listError && !payments.length"
//                 >
//                   <td colspan="6">No payments match your filters.</td>
//                 </tr>
//               </tbody>
//               <tfoot *ngIf="payments.length">
//                 <tr>
//                   <td colspan="3">Total ({{ stats.count }})</td>
//                   <td class="right num">{{ fmtMoney(stats.total) }}</td>
//                   <td colspan="2"></td>
//                 </tr>
//               </tfoot>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>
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
//   preset: Preset = '';
//   history: CustomerPaymentHistory | null = null;
//   entries: LedgerEntry[] = [];
//   loadingHistory = false;
//   historyError = '';
//   rangeError = '';
//   private historySub?: Subscription;

//   /* analysis of whatever list is on screen (computed once per load) */
//   stats: Stats = { ...EMPTY_STATS };
//   methods: Share[] = [];
//   top: Share[] = [];
//   customerCount = 0;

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

//   /* -------------------- header / shared -------------------- */

//   headSub(): string {
//     if (this.customerId) {
//       const n = this.history?.customer?.fullName || this.selectedName();
//       return n ? `Payment ledger for ${n}` : 'Payment ledger';
//     }
//     return 'Every payment received from customers, with a full breakdown.';
//   }

//   filterLabel(): string {
//     if (this.query && this.dateFilter) return 'matching search and date';
//     if (this.query) return 'matching your search';
//     if (this.dateFilter) return 'on the selected date';
//     return 'all payments';
//   }

//   hasRows(): boolean {
//     return this.customerId ? this.entries.length > 0 : this.payments.length > 0;
//   }

//   refresh(): void {
//     if (this.customerId) this.loadHistory();
//     else this.load();
//   }

//   /* -------------------- analysis -------------------- */

//   /** Groups rows by a key and returns the shares sorted by amount. */
//   private share(
//     rows: AnalysisRow[],
//     key: (r: AnalysisRow) => string,
//     limit: number,
//   ): Share[] {
//     const map = new Map<string, { count: number; total: number }>();
//     for (const r of rows) {
//       const k = key(r);
//       if (!k) continue;
//       const cur = map.get(k) || { count: 0, total: 0 };
//       cur.count += 1;
//       cur.total += r.amount;
//       map.set(k, cur);
//     }
//     const sum = [...map.values()].reduce((s, v) => s + v.total, 0);
//     const out = [...map.entries()]
//       .map(([name, v]) => ({
//         name,
//         count: v.count,
//         total: v.total,
//         pct: sum > 0 ? Math.round((v.total / sum) * 100) : 0,
//         bar: 0,
//       }))
//       .sort((a, b) => b.total - a.total)
//       .slice(0, limit);
//     const max = out.length ? out[0].total : 0;
//     out.forEach((s) => {
//       s.bar = max > 0 ? Math.max(2, Math.round((s.total / max) * 100)) : 0;
//     });
//     return out;
//   }

//   private analyse(rows: AnalysisRow[]): void {
//     if (!rows.length) {
//       this.stats = { ...EMPTY_STATS };
//       this.methods = [];
//       this.top = [];
//       this.customerCount = 0;
//       return;
//     }
//     const total = rows.reduce((s, r) => s + r.amount, 0);
//     let last = '';
//     let lastTime = -Infinity;
//     for (const r of rows) {
//       const t = Date.parse(r.date);
//       if (!isNaN(t) && t > lastTime) {
//         lastTime = t;
//         last = r.date;
//       }
//     }
//     this.stats = {
//       count: rows.length,
//       total,
//       avg: total / rows.length,
//       max: Math.max(...rows.map((r) => r.amount)),
//       last,
//     };
//     this.methods = this.share(rows, (r) => r.method || 'Other', 6);
//     this.top = this.share(rows, (r) => r.customer, 5);
//     this.customerCount = new Set(
//       rows.map((r) => r.customer).filter(Boolean),
//     ).size;
//   }

//   private analyseList(): void {
//     this.analyse(
//       this.payments.map((p) => ({
//         amount: Number(p.receivedAmount) || 0,
//         method: p.method,
//         customer: this.customerName(p) === '—' ? '' : this.customerName(p),
//         date: p.paymentDate as unknown as string,
//       })),
//     );
//   }

//   private analyseLedger(): void {
//     this.analyse(
//       this.entries.map((e) => ({
//         amount: Number(e.paymentAmount) || 0,
//         method: e.method || '',
//         customer: '',
//         date: e.date as unknown as string,
//       })),
//     );
//     this.top = [];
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
//           this.analyseList();
//         },
//         error: (err) => {
//           this.payments = [];
//           this.loadingList = false;
//           this.analyseList();
//           this.listError =
//             err?.error?.message || 'Could not load payments. Please try again.';
//         },
//       });
//   }

//   onFilter(): void {
//     clearTimeout(this.filterTimeout);
//     this.filterTimeout = setTimeout(() => this.load(), 300);
//   }

//   clearListFilters(): void {
//     clearTimeout(this.filterTimeout);
//     this.query = '';
//     this.dateFilter = '';
//     this.load();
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
//     this.analyse([]);
//     if (this.customerId) {
//       this.loadHistory();
//     } else {
//       this.historySub?.unsubscribe();
//       this.startDate = '';
//       this.endDate = '';
//       this.preset = '';
//       this.load();
//     }
//   }

//   onRangeChange(): void {
//     this.preset = '';
//     this.loadHistory();
//   }

//   setPreset(p: Preset): void {
//     const now = new Date();
//     this.endDate = iso(now);
//     if (p === 'month') {
//       this.startDate = iso(new Date(now.getFullYear(), now.getMonth(), 1));
//     } else if (p === '30') {
//       const d = new Date(now);
//       d.setDate(d.getDate() - 29);
//       this.startDate = iso(d);
//     } else {
//       this.startDate = iso(new Date(now.getFullYear(), 0, 1));
//     }
//     this.preset = p;
//     this.loadHistory();
//   }

//   clearRange(): void {
//     this.startDate = '';
//     this.endDate = '';
//     this.preset = '';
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
//     // Advance / adjustment entry types are intentionally not shown in the
//     // customer ledger anymore — only payments are displayed.
//     return e.kind === 'payment' ? 'Payment' : e.kind;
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
//       this.analyse([]);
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
//           // Only payment rows are shown in the customer ledger; advance and
//           // adjustment entries are filtered out here.
//           this.entries = (res.data.entries || []).filter(
//             (e) => e.kind === 'payment',
//           );
//           this.loadingHistory = false;
//           this.analyseLedger();
//         },
//         error: (err) => {
//           this.history = null;
//           this.entries = [];
//           this.loadingHistory = false;
//           this.analyse([]);
//           this.historyError =
//             err?.error?.message ||
//             "Could not load this customer's payment history.";
//         },
//       });
//   }

//   /* -------------------- export -------------------- */

//   /** Downloads exactly what is on screen as a CSV file (opens in Excel). */
//   exportCsv(): void {
//     if (!this.hasRows()) return;
//     const rows: (string | number)[][] = [];
//     let name = 'payment-history';

//     if (this.customerId) {
//       rows.push([
//         'Date',
//         'Type',
//         'Bill #',
//         'Payment',
//         'Method',
//         'Remaining Balance',
//         'Remarks',
//       ]);
//       for (const e of this.entries) {
//         rows.push([
//           fmtDate(e.date),
//           this.kindLabel(e),
//           e.billRef || '',
//           e.paymentAmount || 0,
//           e.method || '',
//           e.remainingBalance ?? '',
//           e.remarks || '',
//         ]);
//       }
//       const who = this.history?.customer?.fullName || this.selectedName();
//       if (who) name += '-' + who;
//     } else {
//       rows.push(['Bill #', 'Date', 'Customer', 'Received', 'Method', 'Remarks']);
//       for (const p of this.payments) {
//         rows.push([
//           this.billLabel(p),
//           fmtDate(p.paymentDate),
//           this.customerName(p),
//           Number(p.receivedAmount) || 0,
//           p.method || '',
//           p.remarks || '',
//         ]);
//       }
//       name += '-all';
//     }

//     const cell = (v: string | number): string => {
//       const s = String(v ?? '');
//       return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
//     };
//     const csv = '\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n');
//     const safe = name.replace(/[^\w\-]+/g, '_').replace(/_+/g, '_');
//     const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `${safe}-${iso(new Date())}.csv`;
//     document.body.appendChild(a);
//     a.click();
//     a.remove();
//     URL.revokeObjectURL(url);
//   }
// }
// STS Frontend - Payment History. Replace the WHOLE file with this content (Ctrl+A, then paste).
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

/** One normalised payment row, used for every analysis figure on the page. */
interface AnalysisRow {
  amount: number;
  method: string;
  customer: string;
  date: string;
}
interface Share {
  name: string;
  count: number;
  total: number;
  pct: number;
  bar: number;
}
interface Stats {
  count: number;
  total: number;
  avg: number;
  max: number;
  last: string;
}
type SortKey = 'date' | 'amount' | 'bill' | 'customer' | 'remaining';
type Preset = 'today' | 'month' | '30d' | 'year';

const EMPTY_STATS: Stats = { count: 0, total: 0, avg: 0, max: 0, last: '' };

/** YYYY-MM-DD in the user's own timezone */
function localIso(d: Date): string {
  return d.toLocaleDateString('en-CA');
}

/** Start / end date of a quick range, ending today. */
function presetRange(p: Preset): { start: string; end: string } {
  const today = new Date();
  const end = localIso(today);
  if (p === 'today') return { start: end, end };
  if (p === 'month')
    return {
      start: localIso(new Date(today.getFullYear(), today.getMonth(), 1)),
      end,
    };
  if (p === 'year')
    return { start: localIso(new Date(today.getFullYear(), 0, 1)), end };
  const d = new Date(today);
  d.setDate(d.getDate() - 29);
  return { start: localIso(d), end };
}

/**
 * Payment History (same design language as Billing History).
 *  - no customer selected: every payment received, with search / date / method
 *    filters, sortable columns and a full analysis (totals, average, largest,
 *    split by method, top customers)
 *  - customer selected: that customer's payment ledger with date range, quick
 *    ranges, find-in-results, current outstanding / advance and the analysis.
 *
 * Colours: everything comes from the global styles.css tokens (--blue,
 * --orange ...), so changing the logo colours there changes this page too.
 * Green is the one extra colour, used only for money received / settled.
 * Every element uses a single colour (no gradients, no mixed-colour parts).
 */
@Component({
  selector: 'app-payment-history',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSelectComponent],
  styles: [
    `
      :host {
        display: block;
        /* All colours come from the global tokens in styles.css */
        --ph-blue: var(--blue);
        --ph-blue-deep: var(--blue-dark);
        --ph-blue-mid: var(--blue-mid);
        --ph-blue-tint: var(--blue-soft);
        --ph-orange: var(--orange);
        --ph-orange-deep: var(--orange-ink);
        --ph-orange-tint: var(--orange-soft);
        /* the one extra colour: money received / settled */
        --ph-ok: #1f9d6b;
        --ph-ok-ink: #157a52;
        --ph-ok-tint: rgba(31, 157, 107, 0.14);
        --t-ink: var(--ink);
        --t-soft: var(--ink-soft);
        --t-faint: var(--ink-faint);
        --t-line: var(--line);
        --t-line-soft: var(--line-soft);
        --t-paper: var(--surface);
        --t-paper2: var(--paper-2);
        --t-shadow: var(--shadow);
      }

      /* ---------- header banner (solid blue) ---------- */
      .head {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 16px;
        padding: 20px 24px;
        margin-bottom: 18px;
        border-radius: 12px;
        color: #fff;
        background: var(--ph-blue);
        box-shadow: var(--t-shadow);
      }
      .head .ico {
        width: 46px;
        height: 46px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        font-size: 20px;
        background: rgba(255, 255, 255, 0.16);
        color: #fff;
      }
      .head h2 {
        margin: 0;
        font-size: 22px;
        color: #fff;
      }
      .head p {
        margin: 2px 0 0;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.78);
      }
      .head .push {
        display: flex;
        gap: 8px;
        margin-left: auto;
      }
      .hbtn {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 8px 14px;
        border-radius: 9px;
        font-size: 13px;
        font-weight: 700;
        color: #fff;
        border: 1.5px solid rgba(255, 255, 255, 0.7);
        transition:
          background 0.15s,
          transform 0.15s;
      }
      .hbtn:hover:not([disabled]) {
        background: rgba(255, 255, 255, 0.16);
        transform: translateY(-1px);
      }
      .hbtn.solid {
        color: var(--ph-blue-deep);
        background: #fff;
        border-color: #fff;
      }
      .hbtn.solid:hover:not([disabled]) {
        background: var(--ph-blue-tint);
      }
      .hbtn[disabled] {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .hbtn:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }

      /* ---------- filters ---------- */
      .filters {
        padding: 16px 18px;
        margin-bottom: 18px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        display: grid;
        gap: 14px;
      }
      .frow {
        display: flex;
        gap: 14px;
        flex-wrap: wrap;
        align-items: flex-end;
      }
      .fld {
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
      }
      .fld > span {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--t-faint);
      }
      .fld.cust {
        flex: 1 1 280px;
        max-width: 380px;
      }
      .fld input[type='date'],
      .search input {
        padding: 9px 11px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: var(--t-paper);
        color: var(--t-ink);
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background 0.15s;
      }
      .fld input[type='date']:hover,
      .search input:hover {
        border-color: var(--ph-blue-mid);
      }
      .fld input[type='date']:focus,
      .search input:focus {
        outline: none;
        background: #fff;
        border-color: var(--ph-blue);
        box-shadow: 0 0 0 3px var(--ph-blue-tint);
      }
      .search {
        position: relative;
        flex: 1 1 220px;
        max-width: 300px;
      }
      .search i.lens {
        position: absolute;
        left: 11px;
        bottom: 12px;
        font-size: 12.5px;
        color: var(--t-faint);
        pointer-events: none;
      }
      .search input {
        width: 100%;
        box-sizing: border-box;
        padding-left: 32px;
      }
      .chips {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        align-items: center;
      }
      .chip {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        padding: 7px 14px;
        border-radius: 99px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--t-soft);
        background: #fff;
        border: 1px solid var(--t-line);
        transition: all 0.15s;
      }
      .chip:hover {
        border-color: var(--ph-blue);
        color: var(--ph-blue);
      }
      .chip:focus-visible {
        outline: 2px solid var(--ph-blue);
        outline-offset: 2px;
      }
      .chip.on {
        color: #fff;
        background: var(--ph-blue);
        border-color: var(--ph-blue);
      }
      .btn-clear {
        all: unset;
        cursor: pointer;
        padding: 7px 12px;
        border-radius: 99px;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--ph-orange-deep);
        border: 1px solid var(--ph-orange);
        background: #fff;
        transition: all 0.15s;
      }
      .btn-clear:hover {
        background: var(--ph-orange);
        color: #fff;
      }
      .btn-clear:focus-visible {
        outline: 2px solid var(--ph-blue);
        outline-offset: 2px;
      }

      /* ---------- customer search box (logo blue; one colour per element) ---------- */
      .csw {
        position: relative;
      }
      .csw .lens {
        position: absolute;
        left: 15px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 2;
        font-size: 14px;
        color: var(--t-faint);
        pointer-events: none;
        transition: color 0.15s;
      }
      .csw:focus-within .lens {
        color: var(--ph-blue);
      }
      .cs-brand ::ng-deep app-customer-select {
        width: 100%;
      }
      .cs-brand ::ng-deep .cs-input {
        min-height: 44px;
        padding: 10px 40px 10px 40px;
        font-size: 14px;
        font-weight: 500;
        color: var(--t-ink);
        border: 1.5px solid var(--t-line);
        border-radius: 10px;
        background-color: var(--t-paper);
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background-color 0.15s;
      }
      .cs-brand ::ng-deep .cs-input::placeholder {
        color: var(--t-faint);
        font-weight: 400;
      }
      .cs-brand ::ng-deep .cs-input:hover:not(:disabled) {
        border-color: var(--ph-blue-mid);
      }
      .cs-brand ::ng-deep .cs-input:focus,
      .cs-brand ::ng-deep .cs-input.open {
        background-color: #fff;
        border-color: var(--ph-blue);
        box-shadow: 0 0 0 3px var(--ph-blue-tint);
      }
      .cs-brand ::ng-deep .cs-caret {
        right: 15px;
        font-size: 11px;
        color: var(--ph-blue);
        transition: transform 0.15s;
      }
      .cs-brand ::ng-deep .cs-input.open ~ .cs-caret {
        transform: translateY(-50%) rotate(180deg);
      }

      /* ---------- alert ---------- */
      .alert {
        margin-bottom: 18px;
        padding: 13px 16px;
        font-size: 13.5px;
        color: var(--ph-orange-deep);
        background: var(--ph-orange-tint);
        border: 1px solid var(--t-line);
        border-left: 4px solid var(--ph-orange);
        border-radius: 10px;
      }

      /* ---------- stat cards (one colour each) ---------- */
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 14px;
        margin-bottom: 18px;
      }
      .stat {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 3px;
        min-width: 0;
        padding: 14px 16px 13px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
        transition:
          transform 0.18s,
          box-shadow 0.18s;
      }
      .stat:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 18px rgba(23, 59, 120, 0.12);
      }
      .stat::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: var(--tone);
      }
      .stat.blue {
        --tone: var(--ph-blue);
      }
      .stat.green {
        --tone: var(--ph-ok);
      }
      .stat.orange {
        --tone: var(--ph-orange);
      }
      .stat .lbl {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        color: var(--t-soft);
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .stat .lbl i {
        color: var(--tone);
      }
      .stat .val {
        font-family: var(--font-mono);
        font-size: 23px;
        font-weight: 700;
        color: var(--t-ink);
        line-height: 1.25;
        overflow-wrap: anywhere;
      }
      .stat .sub {
        font-size: 12px;
        color: var(--t-faint);
      }

      /* ---------- analysis panels ---------- */
      .an-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 18px;
        margin-bottom: 18px;
      }
      .panel {
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
      }
      .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 13px 18px;
        border-bottom: 1px solid var(--t-line-soft);
      }
      .panel-head h3 {
        margin: 0;
        padding-left: 12px;
        font-family: var(--font-display);
        font-size: 15px;
        font-weight: 700;
        color: var(--t-ink);
        border-left: 4px solid var(--ph-blue);
      }
      .panel-head .hint {
        font-size: 11.5px;
        color: var(--t-faint);
      }
      .panel-body {
        padding: 12px 12px 14px;
      }
      .bar-row {
        all: unset;
        box-sizing: border-box;
        display: block;
        width: 100%;
        padding: 7px 8px;
        border-radius: 8px;
        transition: background 0.15s;
      }
      .bar-row + .bar-row {
        margin-top: 4px;
      }
      button.bar-row {
        cursor: pointer;
      }
      button.bar-row:hover {
        background: var(--t-paper);
      }
      button.bar-row.on {
        background: var(--ph-blue-tint);
      }
      button.bar-row:focus-visible {
        outline: 2px solid var(--ph-blue);
        outline-offset: 1px;
      }
      .bar-top {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 6px;
        font-size: 13px;
      }
      .bar-name {
        min-width: 0;
        font-weight: 600;
        color: var(--t-ink);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .bar-val {
        flex: none;
        font-family: var(--font-mono);
        font-size: 12.5px;
        color: var(--t-soft);
      }
      .bar-val b {
        color: var(--t-ink);
      }
      .bar-track {
        height: 8px;
        background: var(--ph-blue-tint);
        border-radius: 99px;
        overflow: hidden;
      }
      button.bar-row.on .bar-track {
        background: #fff;
      }
      .bar-fill {
        height: 100%;
        background: var(--ph-blue);
        border-radius: 99px;
        transition: width 0.45s ease;
      }

      /* ---------- table ---------- */
      .card {
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
      }
      .table-wrap {
        max-height: 640px;
        overflow: auto;
        -webkit-overflow-scrolling: touch;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      table.ledger {
        min-width: 720px;
      }
      thead th {
        position: sticky;
        top: 0;
        z-index: 1;
        padding: 12px 14px;
        text-align: left;
        background: var(--t-paper);
        color: var(--t-soft);
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        white-space: nowrap;
        border-bottom: 2px solid var(--t-line);
      }
      .right {
        text-align: right;
      }
      .th-btn {
        all: unset;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .th-btn:hover {
        color: var(--ph-blue);
      }
      .th-btn:focus-visible {
        outline: 2px solid var(--ph-blue);
        outline-offset: 2px;
        border-radius: 3px;
      }
      .th-btn i {
        font-size: 10.5px;
        opacity: 0.45;
      }
      .th-btn i.act {
        opacity: 1;
        color: var(--ph-blue);
      }
      tbody tr.row {
        transition: background 0.12s;
      }
      tbody tr.row:hover {
        background: var(--t-paper);
      }
      tbody td {
        padding: 11px 14px;
        font-size: 13.5px;
        color: var(--t-ink);
        vertical-align: middle;
        border-bottom: 1px solid var(--t-line-soft);
      }
      tbody tr:last-child td {
        border-bottom: 0;
      }
      .bn {
        display: inline-block;
        padding: 3px 9px;
        border-radius: 7px;
        font-family: var(--font-mono);
        font-size: 12.5px;
        font-weight: 700;
        color: var(--ph-blue-deep);
        background: var(--ph-blue-tint);
      }
      .nm {
        font-weight: 600;
        color: var(--t-ink);
      }
      .mono {
        font-family: var(--font-mono);
        font-variant-numeric: tabular-nums;
      }
      .muted {
        color: var(--t-faint);
      }
      .got {
        color: var(--ph-ok-ink);
        font-weight: 700;
      }
      .rem.due {
        color: var(--ph-orange-deep);
        font-weight: 700;
      }
      .rem.ok {
        color: var(--ph-ok-ink);
        font-weight: 700;
      }
      .pill {
        display: inline-block;
        padding: 3px 11px;
        border-radius: 99px;
        font-size: 11.5px;
        font-weight: 700;
        white-space: nowrap;
        color: var(--t-soft);
        background: var(--t-paper2);
      }
      .pill.pay {
        color: var(--ph-ok-ink);
        background: var(--ph-ok-tint);
      }
      .pill.meth {
        color: var(--ph-blue-deep);
        background: var(--ph-blue-tint);
      }
      .dim {
        opacity: 0.55;
        transition: opacity 0.15s;
      }
      .foot {
        padding: 11px 20px;
        font-size: 12px;
        color: var(--t-faint);
        background: var(--t-paper);
        border-top: 1px solid var(--t-line-soft);
        display: flex;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }
      .foot b {
        font-family: var(--font-mono);
        color: var(--ph-blue-deep);
      }

      /* ---------- skeleton / empty / error ---------- */
      .skel {
        height: 14px;
        border-radius: 6px;
        background: linear-gradient(
          90deg,
          var(--t-paper2) 25%,
          var(--t-paper) 50%,
          var(--t-paper2) 75%
        );
        background-size: 200% 100%;
        animation: shimmer 1.3s infinite linear;
      }
      @keyframes shimmer {
        from {
          background-position: 200% 0;
        }
        to {
          background-position: -200% 0;
        }
      }
      .none {
        padding: 44px 24px;
        text-align: center;
        color: var(--t-soft);
        font-size: 14px;
        line-height: 1.5;
      }
      .none i {
        display: block;
        font-size: 34px;
        margin-bottom: 12px;
        color: var(--ph-blue);
        opacity: 0.8;
      }
      .none.err i {
        color: var(--ph-orange);
      }
      .none h4 {
        margin: 0 0 4px;
        font-size: 17px;
        color: var(--t-ink);
      }
      .none button {
        all: unset;
        cursor: pointer;
        margin-top: 10px;
        font-weight: 700;
        color: var(--ph-blue);
        text-decoration: underline;
      }

      @media (max-width: 800px) {
        .fld.cust,
        .search {
          flex: 1 1 100%;
          max-width: none;
        }
        .col-hide {
          display: none;
        }
        .head .push {
          width: 100%;
          margin-left: 0;
        }
        .head .hbtn {
          flex: 1;
          justify-content: center;
        }
        .stat .val {
          font-size: 20px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .skel {
          animation: none;
        }
        .stat,
        .hbtn,
        .bar-fill {
          transition: none;
        }
      }
    `,
  ],
  template: `
    <!-- ============ HEADER ============ -->
    <section class="head">
      <span class="ico"><i class="fa-solid fa-money-bill-wave"></i></span>
      <div>
        <h2>Payment History</h2>
        <p>{{ headSub() }}</p>
      </div>
      <div class="push">
        <button type="button" class="hbtn" (click)="reload()">
          <i class="fa-solid fa-rotate"></i> Refresh
        </button>
        <button
          type="button"
          class="hbtn solid"
          [disabled]="!hasRows()"
          (click)="exportCsv()"
        >
          <i class="fa-solid fa-file-csv"></i> Export CSV
        </button>
      </div>
    </section>

    <!-- ============ FILTERS ============ -->
    <div class="filters">
      <div class="frow">
        <div class="fld cust cs-brand">
          <span>Customer</span>
          <div class="csw">
            <i class="fa-solid fa-magnifying-glass lens"></i>
            <app-customer-select
              [(ngModel)]="customerId"
              (ngModelChange)="onCustomerChange()"
              emptyLabel="All Customers"
            ></app-customer-select>
          </div>
        </div>

        <!-- Overall list filters (no customer selected) -->
        <ng-container *ngIf="!customerId">
          <label class="fld search">
            <span>Search payments</span>
            <i class="fa-solid fa-magnifying-glass lens"></i>
            <input
              type="search"
              [(ngModel)]="query"
              (ngModelChange)="onFilter()"
              placeholder="Customer, phone or bill #…"
              aria-label="Search payments"
            />
          </label>
          <label class="fld">
            <span>Date</span>
            <input
              type="date"
              [(ngModel)]="dateFilter"
              (ngModelChange)="onFilter()"
            />
          </label>
          <div class="chips" *ngIf="query || dateFilter">
            <button
              type="button"
              class="btn-clear"
              (click)="clearListFilters()"
            >
              <i class="fa-solid fa-xmark"></i> Clear filters
            </button>
          </div>
        </ng-container>

        <!-- Customer history range filters -->
        <ng-container *ngIf="customerId">
          <label class="fld">
            <span>Starting Date</span>
            <input
              type="date"
              [(ngModel)]="startDate"
              [max]="endDate || ''"
              (ngModelChange)="loadHistory()"
            />
          </label>
          <label class="fld">
            <span>Ending Date</span>
            <input
              type="date"
              [(ngModel)]="endDate"
              [min]="startDate || ''"
              (ngModelChange)="loadHistory()"
            />
          </label>
          <div class="chips" aria-label="Quick date ranges">
            <button
              type="button"
              class="chip"
              [class.on]="activePreset() === 'today'"
              (click)="setRange('today')"
            >
              Today
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="activePreset() === 'month'"
              (click)="setRange('month')"
            >
              This month
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="activePreset() === '30d'"
              (click)="setRange('30d')"
            >
              Last 30 days
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="activePreset() === 'year'"
              (click)="setRange('year')"
            >
              This year
            </button>
            <button
              type="button"
              class="btn-clear"
              *ngIf="startDate || endDate"
              (click)="clearDates()"
            >
              <i class="fa-solid fa-xmark"></i> Clear dates
            </button>
          </div>
        </ng-container>
      </div>

      <div class="frow" *ngIf="methodOptions.length > 1 || customerId">
        <div class="fld" *ngIf="methodOptions.length > 1">
          <span>Method</span>
          <div class="chips" aria-label="Filter by payment method">
            <button
              type="button"
              class="chip"
              [class.on]="!methodFilter"
              (click)="setMethod('')"
            >
              All Methods
            </button>
            <button
              type="button"
              class="chip"
              *ngFor="let m of methodOptions"
              [class.on]="methodFilter === m"
              (click)="setMethod(m)"
            >
              {{ m }}
            </button>
          </div>
        </div>
        <label class="fld search" *ngIf="customerId">
          <span>Find in results</span>
          <i class="fa-solid fa-magnifying-glass lens"></i>
          <input
            type="search"
            [(ngModel)]="findQuery"
            (ngModelChange)="refreshView()"
            placeholder="Bill #, method or remarks…"
            aria-label="Find in the listed payments"
          />
        </label>
      </div>
    </div>

    <div *ngIf="rangeError" class="alert">{{ rangeError }}</div>

    <!-- ============ CUSTOMER LEDGER ============ -->
    <ng-container *ngIf="customerId">
      <div class="stats" *ngIf="history">
        <div class="stat green">
          <span class="lbl"
            ><i class="fa-solid fa-hand-holding-dollar"></i> Total
            Received</span
          >
          <span class="val">{{ fmtMoney(stats.total) }}</span>
          <span class="sub">{{
            startDate || endDate ? 'in the selected dates' : 'all time'
          }}</span>
        </div>
        <div class="stat blue">
          <span class="lbl"><i class="fa-solid fa-receipt"></i> Payments</span>
          <span class="val">{{ stats.count }}</span>
          <span class="sub">{{ filterLabel() }}</span>
        </div>
        <div class="stat blue">
          <span class="lbl"
            ><i class="fa-solid fa-scale-balanced"></i> Average Payment</span
          >
          <span class="val">{{ fmtMoney(stats.avg) }}</span>
          <span class="sub">largest {{ fmtMoney(stats.max) }}</span>
        </div>
        <div class="stat blue">
          <span class="lbl"
            ><i class="fa-solid fa-calendar-check"></i> Last Payment</span
          >
          <span class="val">{{ stats.last ? fmtDate(stats.last) : '—' }}</span>
          <span class="sub">most recent in this view</span>
        </div>
        <div class="stat orange">
          <span class="lbl"
            ><i class="fa-solid fa-hourglass-half"></i> Outstanding Now</span
          >
          <span class="val">{{
            fmtMoney(history.summary.currentOutstanding)
          }}</span>
          <span class="sub">still to be paid</span>
        </div>
        <div class="stat blue">
          <span class="lbl"
            ><i class="fa-solid fa-piggy-bank"></i> Advance Balance</span
          >
          <span class="val">{{
            fmtMoney(history.summary.currentAdvanceBalance)
          }}</span>
          <span class="sub">paid in advance</span>
        </div>
      </div>

      <div class="an-grid" *ngIf="methods.length">
        <div class="panel">
          <div class="panel-head">
            <h3>Payments by Method</h3>
            <span class="hint">click a method to filter</span>
          </div>
          <div class="panel-body">
            <button
              type="button"
              class="bar-row"
              *ngFor="let m of methods"
              [class.on]="methodFilter === m.name"
              (click)="setMethod(methodFilter === m.name ? '' : m.name)"
            >
              <span class="bar-top">
                <span class="bar-name">{{ m.name }}</span>
                <span class="bar-val"
                  ><b>{{ fmtMoney(m.total) }}</b> · {{ m.pct }}% ·
                  {{ m.count }}</span
                >
              </span>
              <span class="bar-track" style="display:block"
                ><span
                  class="bar-fill"
                  style="display:block"
                  [style.width.%]="m.bar"
                ></span
              ></span>
            </button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="panel-head">
          <h3>
            Payments —
            {{ history?.customer?.fullName || selectedName() }}
          </h3>
        </div>
        <div class="table-wrap" [class.dim]="loadingHistory && entries.length">
          <table class="ledger">
            <thead>
              <tr>
                <th>
                  <button type="button" class="th-btn" (click)="sortBy('date')">
                    Date
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('date')"
                      [class.act]="sortKey === 'date'"
                    ></i>
                  </button>
                </th>
                <th class="col-hide">Type</th>
                <th>
                  <button type="button" class="th-btn" (click)="sortBy('bill')">
                    Bill #
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('bill')"
                      [class.act]="sortKey === 'bill'"
                    ></i>
                  </button>
                </th>
                <th class="right">
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('amount')"
                  >
                    Payment
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('amount')"
                      [class.act]="sortKey === 'amount'"
                    ></i>
                  </button>
                </th>
                <th>Method</th>
                <th class="right">
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('remaining')"
                  >
                    Remaining Balance
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('remaining')"
                      [class.act]="sortKey === 'remaining'"
                    ></i>
                  </button>
                </th>
                <th class="col-hide">Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr
                class="row"
                *ngFor="let e of viewEntries; trackBy: trackByEntry"
              >
                <td>{{ fmtDate(e.date) }}</td>
                <td class="col-hide">
                  <span class="pill pay">{{ kindLabel(e) }}</span>
                </td>
                <td>
                  <span class="bn" *ngIf="e.billRef">{{ e.billRef }}</span>
                  <span class="muted" *ngIf="!e.billRef">—</span>
                </td>
                <td class="right mono got">
                  {{ e.paymentAmount ? fmtMoney(e.paymentAmount) : '—' }}
                </td>
                <td>
                  <span class="pill meth" *ngIf="e.method">{{ e.method }}</span>
                  <span class="muted" *ngIf="!e.method">—</span>
                </td>
                <td
                  class="right mono rem"
                  [ngClass]="(e.remainingBalance || 0) > 0 ? 'due' : 'ok'"
                >
                  {{
                    e.remainingBalance === null
                      ? '—'
                      : fmtMoney(e.remainingBalance)
                  }}
                </td>
                <td class="muted col-hide">{{ e.remarks || '—' }}</td>
              </tr>

              <!-- loading skeleton -->
              <ng-container *ngIf="loadingHistory && !entries.length">
                <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                  <td><div class="skel" style="width:80px"></div></td>
                  <td class="col-hide">
                    <div class="skel" style="width:60px"></div>
                  </td>
                  <td><div class="skel" style="width:60px"></div></td>
                  <td>
                    <div class="skel" style="width:60%;margin-left:auto"></div>
                  </td>
                  <td><div class="skel" style="width:55px"></div></td>
                  <td>
                    <div class="skel" style="width:60%;margin-left:auto"></div>
                  </td>
                  <td class="col-hide">
                    <div class="skel" style="width:70%"></div>
                  </td>
                </tr>
              </ng-container>
            </tbody>
          </table>

          <div class="none err" *ngIf="!loadingHistory && historyError">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <h4>{{ historyError }}</h4>
            <button type="button" (click)="loadHistory()">Try again</button>
          </div>
          <div
            class="none"
            *ngIf="
              !loadingHistory && !historyError && !rangeError && !entries.length
            "
          >
            <i class="fa-solid fa-file-circle-xmark"></i>
            <h4>No payments found</h4>
            {{
              startDate || endDate
                ? 'No payments for this customer in the selected dates.'
                : 'No payments recorded for this customer yet.'
            }}
          </div>
          <div
            class="none"
            *ngIf="
              !loadingHistory &&
              !historyError &&
              entries.length &&
              !viewEntries.length
            "
          >
            <i class="fa-solid fa-magnifying-glass"></i>
            <h4>No payments match these filters</h4>
            <button type="button" (click)="clearViewFilters()">
              Clear filters
            </button>
          </div>
        </div>
        <div class="foot" *ngIf="entries.length">
          <span
            >Showing {{ viewEntries.length }} of
            {{ entries.length }} payments</span
          >
          <span *ngIf="sortKey"
            >Sorted by {{ sortLabel() }} ({{
              sortDir === 'asc' ? 'low → high' : 'high → low'
            }})</span
          >
          <span
            >Total shown: <b>{{ fmtMoney(stats.total) }}</b></span
          >
        </div>
      </div>
    </ng-container>

    <!-- ============ ALL PAYMENTS ============ -->
    <ng-container *ngIf="!customerId">
      <div class="stats" *ngIf="stats.count">
        <div class="stat green">
          <span class="lbl"
            ><i class="fa-solid fa-hand-holding-dollar"></i> Total
            Received</span
          >
          <span class="val">{{ fmtMoney(stats.total) }}</span>
          <span class="sub">{{ filterLabel() }}</span>
        </div>
        <div class="stat blue">
          <span class="lbl"><i class="fa-solid fa-receipt"></i> Payments</span>
          <span class="val">{{ stats.count }}</span>
          <span class="sub"
            >from {{ customerCount }} customer{{
              customerCount === 1 ? '' : 's'
            }}</span
          >
        </div>
        <div class="stat blue">
          <span class="lbl"
            ><i class="fa-solid fa-scale-balanced"></i> Average Payment</span
          >
          <span class="val">{{ fmtMoney(stats.avg) }}</span>
          <span class="sub">per payment received</span>
        </div>
        <div class="stat blue">
          <span class="lbl"
            ><i class="fa-solid fa-arrow-up-right-dots"></i> Largest
            Payment</span
          >
          <span class="val">{{ fmtMoney(stats.max) }}</span>
          <span class="sub"
            >latest {{ stats.last ? fmtDate(stats.last) : '—' }}</span
          >
        </div>
      </div>

      <div class="an-grid" *ngIf="methods.length">
        <div class="panel">
          <div class="panel-head">
            <h3>Payments by Method</h3>
            <span class="hint">click a method to filter</span>
          </div>
          <div class="panel-body">
            <button
              type="button"
              class="bar-row"
              *ngFor="let m of methods"
              [class.on]="methodFilter === m.name"
              (click)="setMethod(methodFilter === m.name ? '' : m.name)"
            >
              <span class="bar-top">
                <span class="bar-name">{{ m.name }}</span>
                <span class="bar-val"
                  ><b>{{ fmtMoney(m.total) }}</b> · {{ m.pct }}% ·
                  {{ m.count }}</span
                >
              </span>
              <span class="bar-track" style="display:block"
                ><span
                  class="bar-fill"
                  style="display:block"
                  [style.width.%]="m.bar"
                ></span
              ></span>
            </button>
          </div>
        </div>
        <div class="panel" *ngIf="top.length">
          <div class="panel-head"><h3>Top Customers</h3></div>
          <div class="panel-body">
            <div class="bar-row" *ngFor="let t of top">
              <div class="bar-top">
                <span class="bar-name">{{ t.name }}</span>
                <span class="bar-val"
                  ><b>{{ fmtMoney(t.total) }}</b> · {{ t.pct }}% ·
                  {{ t.count }}</span
                >
              </div>
              <div class="bar-track">
                <div class="bar-fill" [style.width.%]="t.bar"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="panel-head"><h3>All Payments</h3></div>
        <div class="table-wrap" [class.dim]="loadingList && payments.length">
          <table>
            <thead>
              <tr>
                <th>
                  <button type="button" class="th-btn" (click)="sortBy('bill')">
                    Bill #
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('bill')"
                      [class.act]="sortKey === 'bill'"
                    ></i>
                  </button>
                </th>
                <th>
                  <button type="button" class="th-btn" (click)="sortBy('date')">
                    Date
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('date')"
                      [class.act]="sortKey === 'date'"
                    ></i>
                  </button>
                </th>
                <th>
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('customer')"
                  >
                    Customer
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('customer')"
                      [class.act]="sortKey === 'customer'"
                    ></i>
                  </button>
                </th>
                <th class="right">
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('amount')"
                  >
                    Received
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('amount')"
                      [class.act]="sortKey === 'amount'"
                    ></i>
                  </button>
                </th>
                <th>Method</th>
                <th class="col-hide">Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr
                class="row"
                *ngFor="let p of viewPayments; trackBy: trackByPayment"
              >
                <td>
                  <span class="bn">{{ billLabel(p) }}</span>
                </td>
                <td>{{ fmtDate(p.paymentDate) }}</td>
                <td class="nm">{{ customerName(p) }}</td>
                <td class="right mono got">{{ fmtMoney(p.receivedAmount) }}</td>
                <td>
                  <span class="pill meth" *ngIf="p.method">{{ p.method }}</span>
                  <span class="muted" *ngIf="!p.method">—</span>
                </td>
                <td class="muted col-hide">{{ p.remarks || '—' }}</td>
              </tr>

              <!-- loading skeleton -->
              <ng-container *ngIf="loadingList && !payments.length">
                <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                  <td><div class="skel" style="width:60px"></div></td>
                  <td><div class="skel" style="width:80px"></div></td>
                  <td><div class="skel" style="width:70%"></div></td>
                  <td>
                    <div class="skel" style="width:60%;margin-left:auto"></div>
                  </td>
                  <td><div class="skel" style="width:55px"></div></td>
                  <td class="col-hide">
                    <div class="skel" style="width:70%"></div>
                  </td>
                </tr>
              </ng-container>
            </tbody>
          </table>

          <div class="none err" *ngIf="!loadingList && listError">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <h4>{{ listError }}</h4>
            <button type="button" (click)="load()">Try again</button>
          </div>
          <div
            class="none"
            *ngIf="!loadingList && !listError && !payments.length"
          >
            <i class="fa-solid fa-file-circle-xmark"></i>
            <h4>No payments match your filters</h4>
            Try a different search or date.
          </div>
          <div
            class="none"
            *ngIf="
              !loadingList &&
              !listError &&
              payments.length &&
              !viewPayments.length
            "
          >
            <i class="fa-solid fa-filter-circle-xmark"></i>
            <h4>No payments with this method</h4>
            <button type="button" (click)="clearViewFilters()">
              Show all methods
            </button>
          </div>
        </div>
        <div class="foot" *ngIf="payments.length">
          <span
            >Showing {{ viewPayments.length }} of
            {{ payments.length }} payments</span
          >
          <span *ngIf="sortKey"
            >Sorted by {{ sortLabel() }} ({{
              sortDir === 'asc' ? 'low → high' : 'high → low'
            }})</span
          >
          <span
            >Total shown: <b>{{ fmtMoney(stats.total) }}</b></span
          >
        </div>
      </div>
    </ng-container>
  `,
})
export class PaymentHistoryComponent implements OnInit, OnDestroy {
  customers: Customer[] = [];
  customerId = '';

  /* all-payments list (server filters: search + date) */
  payments: Payment[] = [];
  query = '';
  dateFilter = '';
  loadingList = false;
  listError = '';
  private filterTimeout: any;
  private listSub?: Subscription;

  /* customer ledger (server filter: date range) */
  startDate = '';
  endDate = '';
  history: CustomerPaymentHistory | null = null;
  entries: LedgerEntry[] = [];
  loadingHistory = false;
  historyError = '';
  rangeError = '';
  private historySub?: Subscription;

  /* client-side view state over whichever list is loaded */
  viewPayments: Payment[] = [];
  viewEntries: LedgerEntry[] = [];
  methodFilter = '';
  methodOptions: string[] = [];
  findQuery = '';
  sortKey: SortKey | '' = '';
  sortDir: 'asc' | 'desc' = 'asc';

  /* analysis of what is on screen (computed once per change) */
  stats: Stats = { ...EMPTY_STATS };
  methods: Share[] = [];
  top: Share[] = [];
  customerCount = 0;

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

  /* -------------------- header / shared -------------------- */

  headSub(): string {
    if (this.customerId) {
      const n = this.history?.customer?.fullName || this.selectedName();
      return n ? `Payment ledger for ${n}` : 'Payment ledger';
    }
    return 'Every payment received from customers, with a full breakdown.';
  }

  filterLabel(): string {
    const f: string[] = [];
    if (this.query) f.push('search');
    if (this.dateFilter) f.push('date');
    if (this.findQuery.trim()) f.push('find');
    if (this.methodFilter) f.push(this.methodFilter);
    return f.length ? 'filtered: ' + f.join(', ') : 'all payments';
  }

  hasRows(): boolean {
    return this.customerId
      ? this.viewEntries.length > 0
      : this.viewPayments.length > 0;
  }

  reload(): void {
    if (this.customerId) this.loadHistory();
    else this.load();
  }

  /* -------------------- analysis helpers -------------------- */

  private listRows(src: Payment[]): AnalysisRow[] {
    return src.map((p) => {
      const name = this.customerName(p);
      return {
        amount: Number(p.receivedAmount) || 0,
        method: p.method || 'Other',
        customer: name === '—' ? '' : name,
        date: p.paymentDate as unknown as string,
      };
    });
  }

  private ledgerRows(src: LedgerEntry[]): AnalysisRow[] {
    return src.map((e) => ({
      amount: Number(e.paymentAmount) || 0,
      method: e.method || 'Other',
      customer: '',
      date: e.date as unknown as string,
    }));
  }

  /** Groups rows by a key and returns the shares sorted by amount. */
  private share(
    rows: AnalysisRow[],
    key: (r: AnalysisRow) => string,
    limit: number,
  ): Share[] {
    const map = new Map<string, { count: number; total: number }>();
    for (const r of rows) {
      const k = key(r);
      if (!k) continue;
      const cur = map.get(k) || { count: 0, total: 0 };
      cur.count += 1;
      cur.total += r.amount;
      map.set(k, cur);
    }
    const sum = [...map.values()].reduce((s, v) => s + v.total, 0);
    const out = [...map.entries()]
      .map(([name, v]) => ({
        name,
        count: v.count,
        total: v.total,
        pct: sum > 0 ? Math.round((v.total / sum) * 100) : 0,
        bar: 0,
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
    const max = out.length ? out[0].total : 0;
    out.forEach((s) => {
      s.bar = max > 0 ? Math.max(2, Math.round((s.total / max) * 100)) : 0;
    });
    return out;
  }

  /** Totals / average / largest / customers of the rows currently shown. */
  private analyseView(rows: AnalysisRow[]): void {
    if (!rows.length) {
      this.stats = { ...EMPTY_STATS };
      this.top = [];
      this.customerCount = 0;
      return;
    }
    const total = rows.reduce((s, r) => s + r.amount, 0);
    let last = '';
    let lastTime = -Infinity;
    for (const r of rows) {
      const t = new Date(r.date as any).getTime();
      if (!isNaN(t) && t > lastTime) {
        lastTime = t;
        last = r.date;
      }
    }
    this.stats = {
      count: rows.length,
      total,
      avg: total / rows.length,
      max: Math.max(...rows.map((r) => r.amount)),
      last,
    };
    this.top = this.customerId ? [] : this.share(rows, (r) => r.customer, 5);
    this.customerCount = new Set(
      rows.map((r) => r.customer).filter(Boolean),
    ).size;
  }

  /* -------------------- sort / filter / view -------------------- */

  /** click a column: ascending -> descending -> back to the server's order */
  sortBy(k: SortKey): void {
    if (this.sortKey !== k) {
      this.sortKey = k;
      this.sortDir = 'asc';
    } else if (this.sortDir === 'asc') {
      this.sortDir = 'desc';
    } else {
      this.sortKey = '';
      this.sortDir = 'asc';
    }
    this.refreshView();
  }

  sortIcon(k: SortKey): string {
    if (this.sortKey !== k) return 'fa-sort';
    return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }

  sortLabel(): string {
    return (
      {
        date: 'date',
        amount: 'amount',
        bill: 'bill number',
        customer: 'customer',
        remaining: 'remaining balance',
      }[this.sortKey as SortKey] || ''
    );
  }

  setMethod(m: string): void {
    this.methodFilter = m;
    this.refreshView();
  }

  clearViewFilters(): void {
    this.methodFilter = '';
    this.findQuery = '';
    this.refreshView();
  }

  private cmp(a: string | number, b: string | number, dir: number): number {
    if (typeof a === 'number' && typeof b === 'number') return (a - b) * dir;
    return (
      String(a).localeCompare(String(b), undefined, {
        numeric: true,
        sensitivity: 'base',
      }) * dir
    );
  }

  private payKey(p: Payment, k: SortKey): string | number {
    switch (k) {
      case 'date':
        return new Date(p.paymentDate as any).getTime() || 0;
      case 'amount':
        return Number(p.receivedAmount) || 0;
      case 'bill':
        return this.billLabel(p);
      case 'customer':
        return this.customerName(p);
      default:
        return 0;
    }
  }

  private entryKey(e: LedgerEntry, k: SortKey): string | number {
    switch (k) {
      case 'date':
        return new Date(e.date as any).getTime() || 0;
      case 'amount':
        return Number(e.paymentAmount) || 0;
      case 'bill':
        return e.billRef || '';
      case 'remaining':
        return Number(e.remainingBalance) || 0;
      default:
        return 0;
    }
  }

  /** Rebuilds the visible rows, the method chips and every analysis figure. */
  refreshView(): void {
    const k = this.sortKey;
    const dir = this.sortDir === 'asc' ? 1 : -1;

    if (this.customerId) {
      this.methodOptions = [
        ...new Set(this.entries.map((e) => e.method || 'Other')),
      ].sort();
      if (this.methodFilter && !this.methodOptions.includes(this.methodFilter))
        this.methodFilter = '';

      const q = this.findQuery.trim().toLowerCase();
      const base = this.entries.filter(
        (e) =>
          !q ||
          [e.billRef, e.method, e.remarks].join(' ').toLowerCase().includes(q),
      );
      this.methods = this.share(this.ledgerRows(base), (r) => r.method, 6);
      let list = base.filter(
        (e) =>
          !this.methodFilter || (e.method || 'Other') === this.methodFilter,
      );
      if (k)
        list = [...list].sort((a, b) =>
          this.cmp(this.entryKey(a, k), this.entryKey(b, k), dir),
        );
      this.viewEntries = list;
      this.viewPayments = [];
      this.analyseView(this.ledgerRows(list));
      return;
    }

    this.methodOptions = [
      ...new Set(this.payments.map((p) => p.method || 'Other')),
    ].sort();
    if (this.methodFilter && !this.methodOptions.includes(this.methodFilter))
      this.methodFilter = '';

    this.methods = this.share(this.listRows(this.payments), (r) => r.method, 6);
    let list = this.payments.filter(
      (p) => !this.methodFilter || (p.method || 'Other') === this.methodFilter,
    );
    if (k)
      list = [...list].sort((a, b) =>
        this.cmp(this.payKey(a, k), this.payKey(b, k), dir),
      );
    this.viewPayments = list;
    this.viewEntries = [];
    this.analyseView(this.listRows(list));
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
          this.refreshView();
        },
        error: (err) => {
          this.payments = [];
          this.loadingList = false;
          this.refreshView();
          this.listError =
            err?.error?.message || 'Could not load payments. Please try again.';
        },
      });
  }

  onFilter(): void {
    clearTimeout(this.filterTimeout);
    this.filterTimeout = setTimeout(() => this.load(), 300);
  }

  clearListFilters(): void {
    clearTimeout(this.filterTimeout);
    this.query = '';
    this.dateFilter = '';
    this.load();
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
    this.methodFilter = '';
    this.findQuery = '';
    this.sortKey = '';
    this.sortDir = 'asc';
    if (this.customerId) {
      this.refreshView();
      this.loadHistory();
    } else {
      this.historySub?.unsubscribe();
      this.startDate = '';
      this.endDate = '';
      this.load();
    }
  }

  /** quick date ranges (the two date boxes stay editable) */
  setRange(p: Preset): void {
    const r = presetRange(p);
    this.startDate = r.start;
    this.endDate = r.end;
    this.loadHistory();
  }

  activePreset(): Preset | '' {
    if (!this.startDate || !this.endDate) return '';
    for (const p of ['today', 'month', '30d', 'year'] as Preset[]) {
      const r = presetRange(p);
      if (r.start === this.startDate && r.end === this.endDate) return p;
    }
    return '';
  }

  clearDates(): void {
    this.startDate = '';
    this.endDate = '';
    this.loadHistory();
  }

  selectedName(): string {
    return (
      this.customers.find((c) => c._id === this.customerId)?.fullName || ''
    );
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
      this.refreshView();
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
          this.refreshView();
        },
        error: (err) => {
          this.history = null;
          this.entries = [];
          this.loadingHistory = false;
          this.refreshView();
          this.historyError =
            err?.error?.message ||
            "Could not load this customer's payment history.";
        },
      });
  }

  /* -------------------- export -------------------- */

  /** Downloads exactly the rows shown on screen as a CSV file (opens in Excel). */
  exportCsv(): void {
    if (!this.hasRows()) return;
    const rows: (string | number)[][] = [];
    let name = 'payment-history';

    if (this.customerId) {
      rows.push([
        'Date',
        'Type',
        'Bill #',
        'Payment',
        'Method',
        'Remaining Balance',
        'Remarks',
      ]);
      for (const e of this.viewEntries) {
        rows.push([
          fmtDate(e.date),
          this.kindLabel(e),
          e.billRef || '',
          e.paymentAmount || 0,
          e.method || '',
          e.remainingBalance ?? '',
          e.remarks || '',
        ]);
      }
      const who = this.history?.customer?.fullName || this.selectedName();
      if (who) name += '-' + who;
    } else {
      rows.push([
        'Bill #',
        'Date',
        'Customer',
        'Received',
        'Method',
        'Remarks',
      ]);
      for (const p of this.viewPayments) {
        rows.push([
          this.billLabel(p),
          fmtDate(p.paymentDate),
          this.customerName(p),
          Number(p.receivedAmount) || 0,
          p.method || '',
          p.remarks || '',
        ]);
      }
      name += '-all';
    }

    const cell = (v: string | number): string => {
      const s = String(v ?? '');
      return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const csv = '\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n');
    const safe = name.replace(/[^\w\-]+/g, '_').replace(/_+/g, '_');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safe}-${localIso(new Date())}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
}
