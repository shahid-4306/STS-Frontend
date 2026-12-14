// import { Component, HostListener, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { BillService } from '../../services/bill.service';
// import { CustomerService } from '../../services/customer.service';
// import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// import { InvoiceImageService } from '../../services/invoice-image.service';
// import { ToastService } from '../../services/toast.service';
// import { Bill, Customer, InvoiceImage } from '../../models';
// import { fmtDate, fmtMoney } from '../../shared/format.util';
// import { InvoicePreviewComponent } from '../../components/invoice-preview/invoice-preview.component';

// /** Derives the same paid/partial/due status used elsewhere from a bill's balances. */
// type BillStatus = 'paid' | 'partial' | 'due';
// type SortKey =
//   | 'displayId'
//   | 'date'
//   | 'grandTotal'
//   | 'receivedAmount'
//   | 'remainingBalance';
// type Preset = 'today' | 'month' | '30d';

// function billStatus(b: Bill): BillStatus {
//   if (Number(b.remainingBalance) <= 0) return 'paid';
//   if (Number(b.receivedAmount) > 0) return 'partial';
//   return 'due';
// }

// /** YYYY-MM-DD in the user's own timezone */
// function localIso(d: Date): string {
//   return d.toLocaleDateString('en-CA');
// }

// @Component({
//   selector: 'app-billing-history',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     InvoicePreviewComponent,
//     CustomerSelectComponent,
//   ],
//   styles: [
//     `
//       :host {
//         display: block;
//         /* STS logo colours. Rule: every element uses ONE colour (plus white / grey neutrals). */
//         --blue: #0b63c9;
//         --blue-deep: #0a4fa3;
//         --blue-tint: rgba(11, 99, 201, 0.1);
//         --orange: #ff6a00;
//         --orange-deep: #e05a00;
//         --orange-tint: rgba(255, 106, 0, 0.13);
//         --ok: #1f9d6b;
//         --ok-tint: rgba(31, 157, 107, 0.14);
//         --t-ink: #12253f;
//         --t-soft: #4d5f78;
//         --t-faint: #7b8aa0;
//         --t-line: #d8e2f0;
//         --t-line-soft: #e8eef7;
//         --t-paper: #f5f8fd;
//         --t-paper2: #e9f0fa;
//         --t-shadow:
//           0 1px 3px rgba(11, 42, 85, 0.08), 0 8px 20px rgba(11, 42, 85, 0.06);
//       }

//       /* ---------- header banner (solid blue) ---------- */
//       .head {
//         display: flex;
//         align-items: center;
//         gap: 16px;
//         padding: 20px 24px;
//         margin-bottom: 18px;
//         border-radius: 12px;
//         color: #fff;
//         background: var(--blue-deep);
//         box-shadow: var(--t-shadow);
//       }
//       .head .ico {
//         width: 46px;
//         height: 46px;
//         border-radius: 12px;
//         display: grid;
//         place-items: center;
//         font-size: 20px;
//         background: rgba(255, 255, 255, 0.16);
//         color: #fff;
//       }
//       .head h2 {
//         margin: 0;
//         font-size: 22px;
//         color: #fff;
//       }
//       .head p {
//         margin: 2px 0 0;
//         font-size: 13px;
//         color: rgba(255, 255, 255, 0.78);
//       }

//       /* ---------- filters ---------- */
//       .filters {
//         padding: 16px 18px;
//         margin-bottom: 18px;
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//         display: grid;
//         gap: 14px;
//       }
//       .frow {
//         display: flex;
//         gap: 14px;
//         flex-wrap: wrap;
//         align-items: flex-end;
//       }
//       .fld {
//         display: flex;
//         flex-direction: column;
//         gap: 5px;
//         min-width: 0;
//       }
//       .fld > span,
//       .tag {
//         font-size: 11.5px;
//         font-weight: 700;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         color: var(--t-faint);
//       }
//       .fld.cust {
//         flex: 1 1 280px;
//         max-width: 380px;
//       }
//       .fld input[type='date'],
//       .search input {
//         padding: 9px 11px;
//         border: 1.5px solid var(--t-line);
//         border-radius: 9px;
//         background: var(--t-paper);
//         transition:
//           border-color 0.15s,
//           box-shadow 0.15s,
//           background 0.15s;
//       }
//       .fld input[type='date']:focus,
//       .search input:focus {
//         outline: none;
//         background: #fff;
//         border-color: var(--blue);
//         box-shadow: 0 0 0 3px var(--blue-tint);
//       }
//       .search {
//         position: relative;
//         flex: 1 1 200px;
//         max-width: 280px;
//       }
//       .search i.lens {
//         position: absolute;
//         left: 11px;
//         bottom: 12px;
//         font-size: 12.5px;
//         color: var(--t-faint);
//       }
//       .search input {
//         width: 100%;
//         box-sizing: border-box;
//         padding-left: 32px;
//       }
//       .chips {
//         display: flex;
//         gap: 6px;
//         flex-wrap: wrap;
//         align-items: center;
//       }
//       .chip {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         padding: 7px 14px;
//         border-radius: 99px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: var(--t-soft);
//         background: #fff;
//         border: 1px solid var(--t-line);
//         transition: all 0.15s;
//       }
//       .chip:hover {
//         border-color: var(--blue);
//         color: var(--blue);
//       }
//       .chip:focus-visible {
//         outline: 2px solid var(--orange);
//         outline-offset: 2px;
//       }
//       .chip.on {
//         color: #fff;
//         background: var(--blue);
//         border-color: var(--blue);
//       }
//       .chip.on.paid {
//         background: var(--ok);
//         border-color: var(--ok);
//       }
//       .chip.on.due {
//         background: var(--orange);
//         border-color: var(--orange);
//       }
//       .btn-clear {
//         all: unset;
//         cursor: pointer;
//         padding: 7px 12px;
//         border-radius: 99px;
//         font-size: 12.5px;
//         font-weight: 700;
//         color: var(--orange-deep);
//         border: 1px solid var(--orange);
//         background: #fff;
//       }
//       .btn-clear:hover {
//         background: var(--orange);
//         color: #fff;
//       }
//       .btn-clear:focus-visible {
//         outline: 2px solid var(--blue);
//         outline-offset: 2px;
//       }

//       /* ---------- stat cards (one colour each) ---------- */
//       .stats {
//         display: grid;
//         grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
//         gap: 14px;
//         margin-bottom: 18px;
//       }
//       .stat {
//         position: relative;
//         display: flex;
//         flex-direction: column;
//         gap: 3px;
//         padding: 14px 16px 13px;
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//         overflow: hidden;
//       }
//       .stat::before {
//         content: '';
//         position: absolute;
//         left: 0;
//         top: 0;
//         bottom: 0;
//         width: 4px;
//         background: var(--tone);
//       }
//       .stat.blue {
//         --tone: var(--blue);
//       }
//       .stat.green {
//         --tone: var(--ok);
//       }
//       .stat.orange {
//         --tone: var(--orange);
//       }
//       .stat .lbl {
//         font-size: 11.5px;
//         font-weight: 700;
//         letter-spacing: 0.6px;
//         text-transform: uppercase;
//         color: var(--t-soft);
//         display: flex;
//         align-items: center;
//         gap: 7px;
//       }
//       .stat .lbl i {
//         color: var(--tone);
//       }
//       .stat .val {
//         font-family: var(--font-mono);
//         font-size: 23px;
//         font-weight: 700;
//         color: var(--t-ink);
//         line-height: 1.25;
//       }
//       .stat .sub {
//         font-size: 12px;
//         color: var(--t-faint);
//       }

//       /* ---------- table ---------- */
//       .card {
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//         overflow: hidden;
//       }
//       table {
//         width: 100%;
//         border-collapse: collapse;
//       }
//       thead th {
//         background: var(--t-paper);
//         color: var(--t-soft);
//         font-size: 11.5px;
//         text-transform: uppercase;
//         letter-spacing: 0.5px;
//         white-space: nowrap;
//         border-bottom: 2px solid var(--t-line);
//       }
//       .th-btn {
//         all: unset;
//         cursor: pointer;
//         display: inline-flex;
//         align-items: center;
//         gap: 6px;
//       }
//       .th-btn:hover {
//         color: var(--blue);
//       }
//       .th-btn:focus-visible {
//         outline: 2px solid var(--orange);
//         outline-offset: 2px;
//         border-radius: 3px;
//       }
//       .th-btn i {
//         font-size: 10.5px;
//         opacity: 0.45;
//       }
//       .th-btn i.act {
//         opacity: 1;
//         color: var(--blue);
//       }
//       tbody tr.row {
//         transition: background 0.12s;
//       }
//       tbody tr.row:hover {
//         background: var(--t-paper);
//       }
//       tbody tr.row.busy {
//         opacity: 0.55;
//       }
//       tbody td {
//         border-bottom: 1px solid var(--t-line-soft);
//       }
//       .bn {
//         display: inline-block;
//         padding: 3px 9px;
//         border-radius: 7px;
//         font-family: var(--font-mono);
//         font-size: 12.5px;
//         font-weight: 700;
//         color: var(--blue-deep);
//         background: var(--blue-tint);
//       }
//       .nm {
//         font-weight: 600;
//         color: var(--t-ink);
//       }
//       .mono {
//         font-family: var(--font-mono);
//       }
//       .rem.due {
//         color: var(--orange-deep);
//         font-weight: 700;
//       }
//       .rem.ok {
//         color: #157a52;
//         font-weight: 700;
//       }
//       .pill {
//         display: inline-block;
//         padding: 3px 11px;
//         border-radius: 99px;
//         font-size: 11.5px;
//         font-weight: 700;
//       }
//       .pill.paid {
//         color: #157a52;
//         background: var(--ok-tint);
//       }
//       .pill.partial {
//         color: var(--blue-deep);
//         background: var(--blue-tint);
//       }
//       .pill.due {
//         color: var(--orange-deep);
//         background: var(--orange-tint);
//       }
//       .acts {
//         display: flex;
//         gap: 6px;
//         justify-content: flex-end;
//         opacity: 0.6;
//         transition: opacity 0.15s;
//       }
//       tr.row:hover .acts,
//       .acts:focus-within {
//         opacity: 1;
//       }
//       .ibtn {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         width: 32px;
//         height: 32px;
//         border-radius: 8px;
//         display: grid;
//         place-items: center;
//         font-size: 13px;
//         color: var(--blue);
//         background: var(--blue-tint);
//         transition: all 0.15s;
//       }
//       .ibtn:hover:not([disabled]) {
//         background: var(--blue);
//         color: #fff;
//       }
//       .ibtn.del {
//         color: var(--orange-deep);
//         background: var(--orange-tint);
//       }
//       .ibtn.del:hover:not([disabled]) {
//         background: var(--orange-deep);
//         color: #fff;
//       }
//       .ibtn[disabled] {
//         opacity: 0.45;
//         cursor: not-allowed;
//       }
//       .ibtn:focus-visible {
//         outline: 2px solid var(--t-ink);
//         outline-offset: 2px;
//       }
//       .dim {
//         opacity: 0.55;
//         transition: opacity 0.15s;
//       }
//       .foot {
//         padding: 11px 20px;
//         font-size: 12px;
//         color: var(--t-faint);
//         background: var(--t-paper);
//         border-top: 1px solid var(--t-line-soft);
//         display: flex;
//         justify-content: space-between;
//         gap: 10px;
//         flex-wrap: wrap;
//       }

//       /* ---------- skeleton / empty / error ---------- */
//       .skel {
//         height: 14px;
//         border-radius: 6px;
//         background: linear-gradient(
//           90deg,
//           var(--t-paper2) 25%,
//           var(--t-paper) 50%,
//           var(--t-paper2) 75%
//         );
//         background-size: 200% 100%;
//         animation: shimmer 1.3s infinite linear;
//       }
//       @keyframes shimmer {
//         from {
//           background-position: 200% 0;
//         }
//         to {
//           background-position: -200% 0;
//         }
//       }
//       .none {
//         padding: 44px 24px;
//         text-align: center;
//         color: var(--t-soft);
//         font-size: 14px;
//         line-height: 1.5;
//       }
//       .none i {
//         display: block;
//         font-size: 34px;
//         margin-bottom: 12px;
//         color: var(--blue);
//         opacity: 0.8;
//       }
//       .none.err i {
//         color: var(--orange);
//       }
//       .none h4 {
//         margin: 0 0 4px;
//         font-size: 17px;
//         color: var(--t-ink);
//       }
//       .none button {
//         all: unset;
//         cursor: pointer;
//         margin-top: 10px;
//         font-weight: 700;
//         color: var(--blue);
//         text-decoration: underline;
//       }

//       /* ---------- saved image modal ---------- */
//       .backdrop {
//         position: fixed;
//         inset: 0;
//         z-index: 1000;
//         display: grid;
//         place-items: center;
//         padding: 16px;
//         background: rgba(11, 42, 85, 0.55);
//         backdrop-filter: blur(3px);
//         animation: fade 0.15s ease-out;
//       }
//       @keyframes fade {
//         from {
//           opacity: 0;
//         }
//         to {
//           opacity: 1;
//         }
//       }
//       .dlg {
//         width: 100%;
//         max-width: 860px;
//         max-height: 94vh;
//         display: flex;
//         flex-direction: column;
//         background: #fff;
//         border-radius: 14px;
//         overflow: hidden;
//         box-shadow: 0 24px 60px rgba(11, 42, 85, 0.35);
//         animation: pop 0.2s ease-out;
//       }
//       @keyframes pop {
//         from {
//           opacity: 0;
//           transform: translateY(10px) scale(0.98);
//         }
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }
//       .dlg-head {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         padding: 16px 20px;
//         color: #fff;
//         background: var(--blue-deep);
//       }
//       .dlg-head .ico {
//         width: 38px;
//         height: 38px;
//         border-radius: 10px;
//         display: grid;
//         place-items: center;
//         background: rgba(255, 255, 255, 0.16);
//         color: #fff;
//       }
//       .dlg-head h3 {
//         margin: 0;
//         font-size: 17px;
//         color: #fff;
//       }
//       .dlg-head .x {
//         all: unset;
//         cursor: pointer;
//         margin-left: auto;
//         width: 32px;
//         height: 32px;
//         border-radius: 8px;
//         display: grid;
//         place-items: center;
//         color: #fff;
//       }
//       .dlg-head .x:hover {
//         background: rgba(255, 255, 255, 0.2);
//       }
//       .dlg-body {
//         padding: 18px 20px;
//         overflow: auto;
//         text-align: center;
//         background: var(--t-paper);
//       }
//       .dlg-body select {
//         padding: 8px 10px;
//         border: 1.5px solid var(--t-line);
//         border-radius: 9px;
//         background: #fff;
//         margin-bottom: 12px;
//         max-width: 100%;
//       }
//       .dlg-body img {
//         max-width: 100%;
//         height: auto;
//         border: 1px solid var(--t-line);
//         background: #fff;
//         border-radius: 6px;
//       }
//       .dlg-foot {
//         display: flex;
//         justify-content: flex-end;
//         gap: 10px;
//         padding: 14px 20px;
//         background: #fff;
//         border-top: 1px solid var(--t-line-soft);
//       }
//       .b {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         padding: 10px 20px;
//         border-radius: 9px;
//         font-weight: 700;
//         font-size: 14px;
//         transition: all 0.15s;
//       }
//       .b.ghost {
//         color: var(--t-soft);
//         border: 1.5px solid var(--t-line);
//         background: #fff;
//       }
//       .b.ghost:hover {
//         border-color: var(--blue);
//         color: var(--blue);
//       }
//       .b.go {
//         color: #fff;
//         background: var(--orange);
//       }
//       .b.go:hover {
//         background: var(--orange-deep);
//       }
//       .b:focus-visible {
//         outline: 2px solid var(--blue);
//         outline-offset: 2px;
//       }

//       @media (max-width: 800px) {
//         .fld.cust,
//         .search {
//           flex: 1 1 100%;
//           max-width: none;
//         }
//         .col-hide {
//           display: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <!-- ============ HEADER ============ -->
//     <section class="head">
//       <span class="ico"><i class="fa-solid fa-file-invoice"></i></span>
//       <div>
//         <h2>Billing History</h2>
//         <p>Find, print, edit or delete a customer's bills.</p>
//       </div>
//     </section>

//     <!-- ============ FILTERS ============ -->
//     <div class="filters">
//       <div class="frow">
//         <div class="fld cust">
//           <span>Customer</span>
//           <app-customer-select
//             [(ngModel)]="customerId"
//             (ngModelChange)="load()"
//             emptyLabel="Select Customer *"
//           ></app-customer-select>
//         </div>
//         <label class="fld">
//           <span>Starting Date</span>
//           <input
//             type="date"
//             [(ngModel)]="startDate"
//             [max]="endDate || ''"
//             (ngModelChange)="load()"
//           />
//         </label>
//         <label class="fld">
//           <span>Ending Date</span>
//           <input
//             type="date"
//             [(ngModel)]="endDate"
//             [min]="startDate || ''"
//             (ngModelChange)="load()"
//           />
//         </label>
//         <div class="chips" aria-label="Quick date ranges">
//           <button
//             type="button"
//             class="chip"
//             [class.on]="activePreset() === 'today'"
//             (click)="setRange('today')"
//           >
//             Today
//           </button>
//           <button
//             type="button"
//             class="chip"
//             [class.on]="activePreset() === 'month'"
//             (click)="setRange('month')"
//           >
//             This month
//           </button>
//           <button
//             type="button"
//             class="chip"
//             [class.on]="activePreset() === '30d'"
//             (click)="setRange('30d')"
//           >
//             Last 30 days
//           </button>
//           <button
//             type="button"
//             class="btn-clear"
//             *ngIf="startDate || endDate"
//             (click)="clearDates()"
//           >
//             <i class="fa-solid fa-xmark"></i> Clear dates
//           </button>
//         </div>
//       </div>

//       <div class="frow">
//         <div class="fld">
//           <span>Status</span>
//           <div class="chips" aria-label="Filter by status">
//             <button
//               type="button"
//               class="chip"
//               [class.on]="status === ''"
//               (click)="setStatus('')"
//             >
//               All Status
//             </button>
//             <button
//               type="button"
//               class="chip paid"
//               [class.on]="status === 'paid'"
//               (click)="setStatus('paid')"
//             >
//               Paid
//             </button>
//             <button
//               type="button"
//               class="chip"
//               [class.on]="status === 'partial'"
//               (click)="setStatus('partial')"
//             >
//               Partial
//             </button>
//             <button
//               type="button"
//               class="chip due"
//               [class.on]="status === 'due'"
//               (click)="setStatus('due')"
//             >
//               Due
//             </button>
//           </div>
//         </div>
//         <label class="fld search" *ngIf="customerId">
//           <span>Find in results</span>
//           <i class="fa-solid fa-magnifying-glass lens"></i>
//           <input
//             type="search"
//             [(ngModel)]="query"
//             (ngModelChange)="refresh()"
//             placeholder="Bill number…"
//             aria-label="Find a bill number in the results"
//           />
//         </label>
//       </div>
//     </div>

//     <!-- ============ STATS (of the bills currently loaded) ============ -->
//     <div class="stats" *ngIf="customerId && bills.length">
//       <div class="stat blue">
//         <span class="lbl"><i class="fa-solid fa-file-invoice"></i> Bills</span>
//         <span class="val">{{ bills.length }}</span>
//         <span class="sub">matching your filters</span>
//       </div>
//       <div class="stat green">
//         <span class="lbl"
//           ><i class="fa-solid fa-hand-holding-dollar"></i> Total Received</span
//         >
//         <span class="val">{{ fmtMoney(stats.received) }}</span>
//         <span class="sub">across these bills</span>
//       </div>
//       <div class="stat orange">
//         <span class="lbl"
//           ><i class="fa-solid fa-hourglass-half"></i> Unpaid Bills</span
//         >
//         <span class="val">{{ stats.unpaid }}</span>
//         <span class="sub">still have a balance</span>
//       </div>
//     </div>

//     <!-- ============ TABLE ============ -->
//     <div class="card">
//       <div class="none" *ngIf="!customerId">
//         <i class="fa-solid fa-user-tag"></i>
//         <h4>Select a customer first</h4>
//         Please select a customer to view bill history.
//       </div>

//       <ng-container *ngIf="customerId">
//         <div class="table-wrap" [class.dim]="loading && bills.length">
//           <table>
//             <thead>
//               <tr>
//                 <th>
//                   <button
//                     type="button"
//                     class="th-btn"
//                     (click)="sortBy('displayId')"
//                   >
//                     Bill #
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('displayId')"
//                       [class.act]="sortKey === 'displayId'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th>
//                   <button type="button" class="th-btn" (click)="sortBy('date')">
//                     Date
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('date')"
//                       [class.act]="sortKey === 'date'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th class="col-hide">Customer</th>
//                 <th class="right">
//                   <button
//                     type="button"
//                     class="th-btn"
//                     (click)="sortBy('grandTotal')"
//                   >
//                     Total
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('grandTotal')"
//                       [class.act]="sortKey === 'grandTotal'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th class="right col-hide">
//                   <button
//                     type="button"
//                     class="th-btn"
//                     (click)="sortBy('receivedAmount')"
//                   >
//                     Received
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('receivedAmount')"
//                       [class.act]="sortKey === 'receivedAmount'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th class="right">
//                   <button
//                     type="button"
//                     class="th-btn"
//                     (click)="sortBy('remainingBalance')"
//                   >
//                     Remaining
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('remainingBalance')"
//                       [class.act]="sortKey === 'remainingBalance'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th>Status</th>
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr
//                 class="row"
//                 *ngFor="let b of view; trackBy: trackByBillId"
//                 [class.busy]="busyBillId === b._id"
//               >
//                 <td>
//                   <span class="bn">{{ b.displayId }}</span>
//                 </td>
//                 <td>{{ fmtDate(b.date) }}</td>
//                 <td class="nm col-hide">{{ customerName(b) }}</td>
//                 <td class="right mono">{{ fmtMoney(b.grandTotal) }}</td>
//                 <td class="right mono col-hide">
//                   {{ fmtMoney(b.receivedAmount) }}
//                 </td>
//                 <td
//                   class="right mono rem"
//                   [ngClass]="b.remainingBalance > 0 ? 'due' : 'ok'"
//                 >
//                   {{ fmtMoney(b.remainingBalance) }}
//                 </td>
//                 <td>
//                   <span class="pill paid" *ngIf="statusOf(b) === 'paid'"
//                     >Paid</span
//                   >
//                   <span class="pill partial" *ngIf="statusOf(b) === 'partial'"
//                     >Partial</span
//                   >
//                   <span class="pill due" *ngIf="statusOf(b) === 'due'"
//                     >Due</span
//                   >
//                 </td>
//                 <td>
//                   <div class="acts">
//                     <button
//                       type="button"
//                       class="ibtn"
//                       title="Edit Bill"
//                       aria-label="Edit bill"
//                       (click)="editBill(b)"
//                     >
//                       <i class="fa-solid fa-pen"></i>
//                     </button>
//                     <button
//                       type="button"
//                       class="ibtn"
//                       title="View / Print"
//                       aria-label="View or print bill"
//                       (click)="viewBill = b"
//                     >
//                       <i class="fa-solid fa-print"></i>
//                     </button>
//                     <button
//                       type="button"
//                       class="ibtn"
//                       title="View saved bill image"
//                       aria-label="View saved bill image"
//                       [disabled]="busyBillId === b._id"
//                       (click)="viewImage(b)"
//                     >
//                       <i class="fa-solid fa-eye"></i>
//                     </button>
//                     <button
//                       type="button"
//                       class="ibtn del"
//                       title="Delete Bill"
//                       aria-label="Delete bill"
//                       [disabled]="busyBillId === b._id"
//                       (click)="deleteBill(b)"
//                     >
//                       <i class="fa-solid fa-trash"></i>
//                     </button>
//                   </div>
//                 </td>
//               </tr>

//               <!-- loading skeleton -->
//               <ng-container *ngIf="loading && !bills.length">
//                 <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
//                   <td><div class="skel" style="width:70px"></div></td>
//                   <td><div class="skel" style="width:80px"></div></td>
//                   <td class="col-hide">
//                     <div class="skel" style="width:70%"></div>
//                   </td>
//                   <td>
//                     <div class="skel" style="width:60%;margin-left:auto"></div>
//                   </td>
//                   <td class="col-hide">
//                     <div class="skel" style="width:60%;margin-left:auto"></div>
//                   </td>
//                   <td>
//                     <div class="skel" style="width:60%;margin-left:auto"></div>
//                   </td>
//                   <td><div class="skel" style="width:55px"></div></td>
//                   <td></td>
//                 </tr>
//               </ng-container>
//             </tbody>
//           </table>

//           <div class="none err" *ngIf="!loading && loadError">
//             <i class="fa-solid fa-triangle-exclamation"></i>
//             <h4>{{ loadError }}</h4>
//             <button type="button" (click)="load()">Try again</button>
//           </div>
//           <div class="none" *ngIf="!loading && !loadError && !bills.length">
//             <i class="fa-solid fa-file-circle-xmark"></i>
//             <h4>No bills match this filter</h4>
//             Try a different status or date range.
//           </div>
//           <div
//             class="none"
//             *ngIf="!loading && !loadError && bills.length && !view.length"
//           >
//             <i class="fa-solid fa-magnifying-glass"></i>
//             <h4>No bill number matches "{{ query }}"</h4>
//             <button type="button" (click)="query = ''; refresh()">
//               Clear search
//             </button>
//           </div>
//         </div>
//         <div class="foot" *ngIf="bills.length">
//           <span>Showing {{ view.length }} of {{ bills.length }} bills</span>
//           <span *ngIf="sortKey"
//             >Sorted by {{ sortLabel() }} ({{
//               sortDir === 'asc' ? 'low → high' : 'high → low'
//             }})</span
//           >
//         </div>
//       </ng-container>
//     </div>

//     <app-invoice-preview
//       [bill]="viewBill"
//       (close)="viewBill = null"
//     ></app-invoice-preview>

//     <!-- ============ SAVED IMAGE MODAL ============ -->
//     <div class="backdrop" *ngIf="imageBill" (click)="onImageBackdrop($event)">
//       <div
//         class="dlg"
//         role="dialog"
//         aria-modal="true"
//         aria-label="Saved bill image"
//       >
//         <div class="dlg-head">
//           <span class="ico"><i class="fa-solid fa-image"></i></span>
//           <h3>Saved Bill Image — {{ imageBill.displayId }}</h3>
//           <button
//             type="button"
//             class="x"
//             aria-label="Close"
//             (click)="closeImage()"
//           >
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="dlg-body">
//           <div *ngIf="savedImages.length > 1">
//             <select [(ngModel)]="selectedImageId">
//               <option
//                 *ngFor="let im of savedImages; let i = index"
//                 [value]="im._id"
//               >
//                 {{ i === 0 ? 'Latest — ' : '' }}{{ im.fileName }} ({{
//                   fmtDate(im.createdAt)
//                 }})
//               </option>
//             </select>
//           </div>
//           <img
//             *ngIf="selectedImageUrl() as src"
//             [src]="src"
//             [alt]="'Saved image of bill ' + imageBill.displayId"
//           />
//         </div>
//         <div class="dlg-foot">
//           <a
//             *ngIf="selectedImageUrl() as src"
//             class="b go"
//             [href]="src"
//             target="_blank"
//             rel="noopener"
//             >Open in new tab</a
//           >
//           <button type="button" class="b ghost" (click)="closeImage()">
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class BillingHistoryComponent implements OnInit {
//   bills: Bill[] = [];
//   customers: Customer[] = [];
//   customerId = '';
//   status = '';
//   viewBill: Bill | null = null;

//   startDate = '';
//   endDate = '';
//   imageBill: Bill | null = null;
//   savedImages: InvoiceImage[] = [];
//   selectedImageId = '';
//   busyBillId = '';

//   loading = false;
//   loadError = '';

//   fmtDate = fmtDate;
//   fmtMoney = fmtMoney;
//   statusOf = billStatus;

//   /* ---- view state (client-side sort / find over the loaded bills) ---- */
//   view: Bill[] = [];
//   query = '';
//   sortKey: SortKey | '' = '';
//   sortDir: 'asc' | 'desc' = 'asc';
//   stats = { received: 0, unpaid: 0 };

//   constructor(
//     private billService: BillService,
//     private customerService: CustomerService,
//     private invoiceImageService: InvoiceImageService,
//     private toast: ToastService,
//     private router: Router,
//   ) {}

//   ngOnInit(): void {
//     this.customerService.all().subscribe({
//       next: (res) => (this.customers = res.data),
//       error: () =>
//         this.toast.error('Could not load the customer list for filtering.'),
//     });
//     this.load();
//   }

//   load(): void {
//     if (!this.customerId) {
//       this.bills = [];
//       this.loading = false;
//       this.loadError = '';
//       this.refresh();
//       return;
//     }
//     if (this.startDate && this.endDate && this.startDate > this.endDate) {
//       this.bills = [];
//       this.loading = false;
//       this.loadError = 'Starting Date cannot be after Ending Date.';
//       this.refresh();
//       return;
//     }
//     this.loading = true;
//     this.loadError = '';
//     this.billService
//       .list({
//         customerId: this.customerId,
//         status: this.status,
//         startDate: this.startDate,
//         endDate: this.endDate,
//       })
//       .subscribe({
//         next: (res) => {
//           this.bills = Array.isArray(res.data) ? res.data : [];
//           this.loading = false;
//           this.refresh();
//         },
//         error: (err) => {
//           this.loading = false;
//           this.bills = [];
//           this.loadError =
//             err?.error?.message || 'Could not load bills. Please try again.';
//           this.refresh();
//         },
//       });
//   }

//   clearDates(): void {
//     this.startDate = '';
//     this.endDate = '';
//     this.load();
//   }

//   /** status chips: same server-side filter the dropdown used */
//   setStatus(s: string): void {
//     this.status = s;
//     this.load();
//   }

//   /** quick date ranges (the two date boxes stay editable) */
//   setRange(p: Preset): void {
//     const today = new Date();
//     const end = localIso(today);
//     let start = end;
//     if (p === 'month')
//       start = localIso(new Date(today.getFullYear(), today.getMonth(), 1));
//     if (p === '30d') {
//       const d = new Date(today);
//       d.setDate(d.getDate() - 29);
//       start = localIso(d);
//     }
//     this.startDate = start;
//     this.endDate = end;
//     this.load();
//   }

//   activePreset(): Preset | '' {
//     if (!this.startDate || !this.endDate) return '';
//     const today = new Date();
//     const end = localIso(today);
//     if (this.endDate !== end) return '';
//     if (this.startDate === end) return 'today';
//     if (
//       this.startDate ===
//       localIso(new Date(today.getFullYear(), today.getMonth(), 1))
//     )
//       return 'month';
//     const d = new Date(today);
//     d.setDate(d.getDate() - 29);
//     return this.startDate === localIso(d) ? '30d' : '';
//   }

//   trackByBillId(_index: number, b: Bill): string {
//     return b._id;
//   }

//   customerName(b: Bill): string {
//     return typeof b.customerId === 'string'
//       ? '—'
//       : b.customerId?.fullName || '—';
//   }

//   editBill(b: Bill): void {
//     this.router.navigate(['/newbill', b._id]);
//   }

//   viewImage(b: Bill): void {
//     this.busyBillId = b._id;
//     this.invoiceImageService.listForBill(b._id).subscribe({
//       next: (res) => {
//         this.busyBillId = '';
//         const images = res.data || [];
//         if (!images.length) {
//           this.toast.error(
//             'No saved image exists for this bill yet. Open it with the print button and use "Download as Image" to save one.',
//           );
//           return;
//         }
//         this.savedImages = images;
//         this.selectedImageId = images[0]._id;
//         this.imageBill = b;
//       },
//       error: () => {
//         this.busyBillId = '';
//       },
//     });
//   }

//   selectedImageUrl(): string {
//     const img = this.savedImages.find((i) => i._id === this.selectedImageId);
//     return img ? this.invoiceImageService.toAbsoluteUrl(img.url) : '';
//   }

//   closeImage(): void {
//     this.imageBill = null;
//     this.savedImages = [];
//     this.selectedImageId = '';
//   }

//   onImageBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('backdrop'))
//       this.closeImage();
//   }

//   @HostListener('document:keydown.escape')
//   onEscape(): void {
//     if (this.imageBill) this.closeImage();
//   }

//   deleteBill(b: Bill): void {
//     const ok = confirm(
//       `Delete bill ${b.displayId}?\n\nThis permanently removes the bill, its payment records and its saved images, gives back any advance it used, and corrects the balances of this customer's other bills. This cannot be undone.`,
//     );
//     if (!ok) return;
//     this.busyBillId = b._id;
//     this.billService.delete(b._id).subscribe({
//       next: () => {
//         this.busyBillId = '';
//         this.toast.success(`Bill ${b.displayId} deleted.`);
//         if (this.viewBill?._id === b._id) this.viewBill = null;
//         this.load();
//       },
//       error: () => {
//         this.busyBillId = '';
//       },
//     });
//   }

//   /* ---------------------------- sort / find ---------------------------- */
//   /** click a column: ascending -> descending -> back to the server's order */
//   sortBy(k: SortKey): void {
//     if (this.sortKey !== k) {
//       this.sortKey = k;
//       this.sortDir = 'asc';
//     } else if (this.sortDir === 'asc') {
//       this.sortDir = 'desc';
//     } else {
//       this.sortKey = '';
//       this.sortDir = 'asc';
//     }
//     this.refresh();
//   }

//   sortIcon(k: SortKey): string {
//     if (this.sortKey !== k) return 'fa-sort';
//     return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
//   }

//   sortLabel(): string {
//     return (
//       {
//         displayId: 'bill number',
//         date: 'date',
//         grandTotal: 'total',
//         receivedAmount: 'received',
//         remainingBalance: 'remaining',
//       }[this.sortKey as SortKey] || ''
//     );
//   }

//   refresh(): void {
//     this.stats = {
//       received: this.bills.reduce(
//         (s, b) => s + (Number(b.receivedAmount) || 0),
//         0,
//       ),
//       unpaid: this.bills.filter((b) => Number(b.remainingBalance) > 0).length,
//     };
//     const q = this.query.trim().toLowerCase();
//     let list = this.bills.filter(
//       (b) =>
//         !q ||
//         String(b.displayId || '')
//           .toLowerCase()
//           .includes(q),
//     );
//     const k = this.sortKey;
//     if (k) {
//       const dir = this.sortDir === 'asc' ? 1 : -1;
//       list = [...list].sort((a: any, b: any) => {
//         if (k === 'displayId')
//           return (
//             String(a[k] || '').localeCompare(String(b[k] || ''), undefined, {
//               numeric: true,
//               sensitivity: 'base',
//             }) * dir
//           );
//         if (k === 'date')
//           return ((Date.parse(a[k]) || 0) - (Date.parse(b[k]) || 0)) * dir;
//         return ((Number(a[k]) || 0) - (Number(b[k]) || 0)) * dir;
//       });
//     }
//     this.view = list;
//   }
// }

// STS Frontend - Billing History. Replace the WHOLE file with this content (Ctrl+A, then paste).
import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BillService } from '../../services/bill.service';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { InvoiceImageService } from '../../services/invoice-image.service';
import { ToastService } from '../../services/toast.service';
import { Bill, Customer, InvoiceImage } from '../../models';
import { fmtDate, fmtMoney } from '../../shared/format.util';
import { InvoicePreviewComponent } from '../../components/invoice-preview/invoice-preview.component';

/** Derives the same paid/partial/due status used elsewhere from a bill's balances. */
type BillStatus = 'paid' | 'partial' | 'due';
type SortKey =
  | 'displayId'
  | 'date'
  | 'grandTotal'
  | 'receivedAmount'
  | 'remainingBalance';
type Preset = 'today' | 'month' | '30d';

function billStatus(b: Bill): BillStatus {
  if (Number(b.remainingBalance) <= 0) return 'paid';
  if (Number(b.receivedAmount) > 0) return 'partial';
  return 'due';
}

/** YYYY-MM-DD in the user's own timezone */
function localIso(d: Date): string {
  return d.toLocaleDateString('en-CA');
}

@Component({
  selector: 'app-billing-history',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InvoicePreviewComponent,
    CustomerSelectComponent,
  ],
  styles: [
    `
      :host {
        display: block;
        /* STS logo colours. Rule: every element uses ONE colour (plus white / grey neutrals). */
        --blue: #0b63c9;
        --blue-deep: #0a4fa3;
        --blue-tint: rgba(11, 99, 201, 0.1);
        --orange: #ff6a00;
        --orange-deep: #e05a00;
        --orange-tint: rgba(255, 106, 0, 0.13);
        --ok: #1f9d6b;
        --ok-tint: rgba(31, 157, 107, 0.14);
        --t-ink: #12253f;
        --t-soft: #4d5f78;
        --t-faint: #7b8aa0;
        --t-line: #d8e2f0;
        --t-line-soft: #e8eef7;
        --t-paper: #f5f8fd;
        --t-paper2: #e9f0fa;
        --t-shadow:
          0 1px 3px rgba(11, 42, 85, 0.08), 0 8px 20px rgba(11, 42, 85, 0.06);
      }

      /* ---------- header banner (solid blue) ---------- */
      .head {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 20px 24px;
        margin-bottom: 18px;
        border-radius: 12px;
        color: #fff;
        background: var(--blue-deep);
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
      .fld > span,
      .tag {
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
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background 0.15s;
      }
      .fld input[type='date']:focus,
      .search input:focus {
        outline: none;
        background: #fff;
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-tint);
      }
      .search {
        position: relative;
        flex: 1 1 200px;
        max-width: 280px;
      }
      .search i.lens {
        position: absolute;
        left: 11px;
        bottom: 12px;
        font-size: 12.5px;
        color: var(--t-faint);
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
        border-color: var(--blue);
        color: var(--blue);
      }
      .chip:focus-visible {
        outline: 2px solid var(--orange);
        outline-offset: 2px;
      }
      .chip.on {
        color: #fff;
        background: var(--blue);
        border-color: var(--blue);
      }
      .chip.on.paid {
        background: var(--ok);
        border-color: var(--ok);
      }
      .chip.on.due {
        background: var(--orange);
        border-color: var(--orange);
      }
      .btn-clear {
        all: unset;
        cursor: pointer;
        padding: 7px 12px;
        border-radius: 99px;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--orange-deep);
        border: 1px solid var(--orange);
        background: #fff;
      }
      .btn-clear:hover {
        background: var(--orange);
        color: #fff;
      }
      .btn-clear:focus-visible {
        outline: 2px solid var(--blue);
        outline-offset: 2px;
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
        padding: 14px 16px 13px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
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
        --tone: var(--blue);
      }
      .stat.green {
        --tone: var(--ok);
      }
      .stat.orange {
        --tone: var(--orange);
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
      }
      .stat .sub {
        font-size: 12px;
        color: var(--t-faint);
      }

      /* ---------- table ---------- */
      .card {
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      thead th {
        background: var(--t-paper);
        color: var(--t-soft);
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        white-space: nowrap;
        border-bottom: 2px solid var(--t-line);
      }
      .th-btn {
        all: unset;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .th-btn:hover {
        color: var(--blue);
      }
      .th-btn:focus-visible {
        outline: 2px solid var(--orange);
        outline-offset: 2px;
        border-radius: 3px;
      }
      .th-btn i {
        font-size: 10.5px;
        opacity: 0.45;
      }
      .th-btn i.act {
        opacity: 1;
        color: var(--blue);
      }
      tbody tr.row {
        transition: background 0.12s;
      }
      tbody tr.row:hover {
        background: var(--t-paper);
      }
      tbody tr.row.busy {
        opacity: 0.55;
      }
      tbody td {
        border-bottom: 1px solid var(--t-line-soft);
      }
      .bn {
        display: inline-block;
        padding: 3px 9px;
        border-radius: 7px;
        font-family: var(--font-mono);
        font-size: 12.5px;
        font-weight: 700;
        color: var(--blue-deep);
        background: var(--blue-tint);
      }
      .nm {
        font-weight: 600;
        color: var(--t-ink);
      }
      .mono {
        font-family: var(--font-mono);
      }
      .rem.due {
        color: var(--orange-deep);
        font-weight: 700;
      }
      .rem.ok {
        color: #157a52;
        font-weight: 700;
      }
      .pill {
        display: inline-block;
        padding: 3px 11px;
        border-radius: 99px;
        font-size: 11.5px;
        font-weight: 700;
      }
      .pill.paid {
        color: #157a52;
        background: var(--ok-tint);
      }
      .pill.partial {
        color: var(--blue-deep);
        background: var(--blue-tint);
      }
      .pill.due {
        color: var(--orange-deep);
        background: var(--orange-tint);
      }
      .acts {
        display: flex;
        gap: 6px;
        justify-content: flex-end;
        opacity: 0.6;
        transition: opacity 0.15s;
      }
      tr.row:hover .acts,
      .acts:focus-within {
        opacity: 1;
      }
      .ibtn {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        display: grid;
        place-items: center;
        font-size: 13px;
        color: var(--blue);
        background: var(--blue-tint);
        transition: all 0.15s;
      }
      .ibtn:hover:not([disabled]) {
        background: var(--blue);
        color: #fff;
      }
      .ibtn.del {
        color: var(--orange-deep);
        background: var(--orange-tint);
      }
      .ibtn.del:hover:not([disabled]) {
        background: var(--orange-deep);
        color: #fff;
      }
      .ibtn[disabled] {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .ibtn:focus-visible {
        outline: 2px solid var(--t-ink);
        outline-offset: 2px;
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
        color: var(--blue);
        opacity: 0.8;
      }
      .none.err i {
        color: var(--orange);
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
        color: var(--blue);
        text-decoration: underline;
      }

      /* ---------- saved image modal ---------- */
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(11, 42, 85, 0.55);
        backdrop-filter: blur(3px);
        animation: fade 0.15s ease-out;
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      .dlg {
        width: 100%;
        max-width: 860px;
        max-height: 94vh;
        display: flex;
        flex-direction: column;
        background: #fff;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 24px 60px rgba(11, 42, 85, 0.35);
        animation: pop 0.2s ease-out;
      }
      @keyframes pop {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .dlg-head {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
        color: #fff;
        background: var(--blue-deep);
      }
      .dlg-head .ico {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        display: grid;
        place-items: center;
        background: rgba(255, 255, 255, 0.16);
        color: #fff;
      }
      .dlg-head h3 {
        margin: 0;
        font-size: 17px;
        color: #fff;
      }
      .dlg-head .x {
        all: unset;
        cursor: pointer;
        margin-left: auto;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        display: grid;
        place-items: center;
        color: #fff;
      }
      .dlg-head .x:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      .dlg-body {
        padding: 18px 20px;
        overflow: auto;
        text-align: center;
        background: var(--t-paper);
      }
      .dlg-body select {
        padding: 8px 10px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: #fff;
        margin-bottom: 12px;
        max-width: 100%;
      }
      .dlg-body img {
        max-width: 100%;
        height: auto;
        border: 1px solid var(--t-line);
        background: #fff;
        border-radius: 6px;
      }
      .dlg-foot {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding: 14px 20px;
        background: #fff;
        border-top: 1px solid var(--t-line-soft);
      }
      .b {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        padding: 10px 20px;
        border-radius: 9px;
        font-weight: 700;
        font-size: 14px;
        transition: all 0.15s;
      }
      .b.ghost {
        color: var(--t-soft);
        border: 1.5px solid var(--t-line);
        background: #fff;
      }
      .b.ghost:hover {
        border-color: var(--blue);
        color: var(--blue);
      }
      .b.go {
        color: #fff;
        background: var(--orange);
      }
      .b.go:hover {
        background: var(--orange-deep);
      }
      .b:focus-visible {
        outline: 2px solid var(--blue);
        outline-offset: 2px;
      }

      /* ---------- customer search box (logo blue; one colour per element) ---------- */
      .cs-brand ::ng-deep app-customer-select {
        width: 100%;
      }
      .cs-brand ::ng-deep .cs-input {
        min-height: 44px;
        padding: 10px 40px 10px 42px;
        font-size: 14px;
        font-weight: 500;
        color: var(--t-ink);
        border: 1.5px solid var(--t-line);
        border-radius: 10px;
        background-color: var(--t-paper);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237b8aa0' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: 14px center;
        background-size: 17px 17px;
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
        border-color: var(--blue);
      }
      .cs-brand ::ng-deep .cs-input:focus,
      .cs-brand ::ng-deep .cs-input.open {
        background-color: #fff;
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-tint);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b63c9' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");
      }
      .cs-brand ::ng-deep .cs-input:disabled {
        background-color: var(--t-paper2);
        color: var(--t-soft);
      }
      .cs-brand ::ng-deep .cs-caret {
        right: 15px;
        font-size: 11px;
        color: var(--blue);
        transition: transform 0.15s;
      }
      .cs-brand ::ng-deep .cs-input.open ~ .cs-caret {
        transform: translateY(-50%) rotate(180deg);
      }
      .cs-brand ::ng-deep .cs-list {
        padding: 5px;
        border: 1.5px solid var(--blue);
        border-radius: 12px;
        box-shadow: 0 14px 32px rgba(11, 42, 85, 0.18);
      }
      .cs-brand ::ng-deep .cs-opt {
        padding: 9px 12px;
        border-bottom: none;
        border-radius: 8px;
        font-size: 14px;
        color: var(--t-ink);
      }
      .cs-brand ::ng-deep .cs-opt.active,
      .cs-brand ::ng-deep .cs-opt:hover {
        background: var(--t-paper2);
      }
      .cs-brand ::ng-deep .cs-opt.selected,
      .cs-brand ::ng-deep .cs-opt.selected.active {
        background: var(--blue-tint);
      }
      .cs-brand ::ng-deep .cs-opt.selected .cs-name {
        font-weight: 700;
        color: var(--blue-deep);
      }
      .cs-brand ::ng-deep .cs-opt.clear {
        font-style: normal;
        font-weight: 600;
        color: var(--t-soft);
        margin-bottom: 3px;
      }
      .cs-brand ::ng-deep .cs-sub {
        font-size: 12px;
        color: var(--t-faint);
      }
      .cs-brand ::ng-deep .cs-msg {
        color: var(--t-soft);
      }
      .cs-brand ::ng-deep .cs-msg button {
        color: var(--blue);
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
      }
    `,
  ],
  template: `
    <!-- ============ HEADER ============ -->
    <section class="head">
      <span class="ico"><i class="fa-solid fa-file-invoice"></i></span>
      <div>
        <h2>Billing History</h2>
        <p>Find, print, edit or delete a customer's bills.</p>
      </div>
    </section>

    <!-- ============ FILTERS ============ -->
    <div class="filters">
      <div class="frow">
        <div class="fld cust cs-brand">
          <span>Customer</span>
          <app-customer-select
            [(ngModel)]="customerId"
            (ngModelChange)="load()"
            emptyLabel="Select Customer *"
          ></app-customer-select>
        </div>
        <label class="fld">
          <span>Starting Date</span>
          <input
            type="date"
            [(ngModel)]="startDate"
            [max]="endDate || ''"
            (ngModelChange)="load()"
          />
        </label>
        <label class="fld">
          <span>Ending Date</span>
          <input
            type="date"
            [(ngModel)]="endDate"
            [min]="startDate || ''"
            (ngModelChange)="load()"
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
            class="btn-clear"
            *ngIf="startDate || endDate"
            (click)="clearDates()"
          >
            <i class="fa-solid fa-xmark"></i> Clear dates
          </button>
        </div>
      </div>

      <div class="frow">
        <div class="fld">
          <span>Status</span>
          <div class="chips" aria-label="Filter by status">
            <button
              type="button"
              class="chip"
              [class.on]="status === ''"
              (click)="setStatus('')"
            >
              All Status
            </button>
            <button
              type="button"
              class="chip paid"
              [class.on]="status === 'paid'"
              (click)="setStatus('paid')"
            >
              Paid
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="status === 'partial'"
              (click)="setStatus('partial')"
            >
              Partial
            </button>
            <button
              type="button"
              class="chip due"
              [class.on]="status === 'due'"
              (click)="setStatus('due')"
            >
              Due
            </button>
          </div>
        </div>
        <label class="fld search" *ngIf="customerId">
          <span>Find in results</span>
          <i class="fa-solid fa-magnifying-glass lens"></i>
          <input
            type="search"
            [(ngModel)]="query"
            (ngModelChange)="refresh()"
            placeholder="Bill number…"
            aria-label="Find a bill number in the results"
          />
        </label>
      </div>
    </div>

    <!-- ============ STATS (of the bills currently loaded) ============ -->
    <div class="stats" *ngIf="customerId && bills.length">
      <div class="stat blue">
        <span class="lbl"><i class="fa-solid fa-file-invoice"></i> Bills</span>
        <span class="val">{{ bills.length }}</span>
        <span class="sub">matching your filters</span>
      </div>
      <div class="stat green">
        <span class="lbl"
          ><i class="fa-solid fa-hand-holding-dollar"></i> Total Received</span
        >
        <span class="val">{{ fmtMoney(stats.received) }}</span>
        <span class="sub">across these bills</span>
      </div>
      <div class="stat orange">
        <span class="lbl"
          ><i class="fa-solid fa-hourglass-half"></i> Unpaid Bills</span
        >
        <span class="val">{{ stats.unpaid }}</span>
        <span class="sub">still have a balance</span>
      </div>
    </div>

    <!-- ============ TABLE ============ -->
    <div class="card">
      <div class="none" *ngIf="!customerId">
        <i class="fa-solid fa-user-tag"></i>
        <h4>Select a customer first</h4>
        Please select a customer to view bill history.
      </div>

      <ng-container *ngIf="customerId">
        <div class="table-wrap" [class.dim]="loading && bills.length">
          <table>
            <thead>
              <tr>
                <th>
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('displayId')"
                  >
                    Bill #
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('displayId')"
                      [class.act]="sortKey === 'displayId'"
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
                <th class="col-hide">Customer</th>
                <th class="right">
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('grandTotal')"
                  >
                    Total
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('grandTotal')"
                      [class.act]="sortKey === 'grandTotal'"
                    ></i>
                  </button>
                </th>
                <th class="right col-hide">
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('receivedAmount')"
                  >
                    Received
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('receivedAmount')"
                      [class.act]="sortKey === 'receivedAmount'"
                    ></i>
                  </button>
                </th>
                <th class="right">
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('remainingBalance')"
                  >
                    Remaining
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('remainingBalance')"
                      [class.act]="sortKey === 'remainingBalance'"
                    ></i>
                  </button>
                </th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr
                class="row"
                *ngFor="let b of view; trackBy: trackByBillId"
                [class.busy]="busyBillId === b._id"
              >
                <td>
                  <span class="bn">{{ b.displayId }}</span>
                </td>
                <td>{{ fmtDate(b.date) }}</td>
                <td class="nm col-hide">{{ customerName(b) }}</td>
                <td class="right mono">{{ fmtMoney(b.grandTotal) }}</td>
                <td class="right mono col-hide">
                  {{ fmtMoney(b.receivedAmount) }}
                </td>
                <td
                  class="right mono rem"
                  [ngClass]="b.remainingBalance > 0 ? 'due' : 'ok'"
                >
                  {{ fmtMoney(b.remainingBalance) }}
                </td>
                <td>
                  <span class="pill paid" *ngIf="statusOf(b) === 'paid'"
                    >Paid</span
                  >
                  <span class="pill partial" *ngIf="statusOf(b) === 'partial'"
                    >Partial</span
                  >
                  <span class="pill due" *ngIf="statusOf(b) === 'due'"
                    >Due</span
                  >
                </td>
                <td>
                  <div class="acts">
                    <button
                      type="button"
                      class="ibtn"
                      title="Edit Bill"
                      aria-label="Edit bill"
                      (click)="editBill(b)"
                    >
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      type="button"
                      class="ibtn"
                      title="View / Print"
                      aria-label="View or print bill"
                      (click)="viewBill = b"
                    >
                      <i class="fa-solid fa-print"></i>
                    </button>
                    <button
                      type="button"
                      class="ibtn"
                      title="View saved bill image"
                      aria-label="View saved bill image"
                      [disabled]="busyBillId === b._id"
                      (click)="viewImage(b)"
                    >
                      <i class="fa-solid fa-eye"></i>
                    </button>
                    <button
                      type="button"
                      class="ibtn del"
                      title="Delete Bill"
                      aria-label="Delete bill"
                      [disabled]="busyBillId === b._id"
                      (click)="deleteBill(b)"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>

              <!-- loading skeleton -->
              <ng-container *ngIf="loading && !bills.length">
                <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                  <td><div class="skel" style="width:70px"></div></td>
                  <td><div class="skel" style="width:80px"></div></td>
                  <td class="col-hide">
                    <div class="skel" style="width:70%"></div>
                  </td>
                  <td>
                    <div class="skel" style="width:60%;margin-left:auto"></div>
                  </td>
                  <td class="col-hide">
                    <div class="skel" style="width:60%;margin-left:auto"></div>
                  </td>
                  <td>
                    <div class="skel" style="width:60%;margin-left:auto"></div>
                  </td>
                  <td><div class="skel" style="width:55px"></div></td>
                  <td></td>
                </tr>
              </ng-container>
            </tbody>
          </table>

          <div class="none err" *ngIf="!loading && loadError">
            <i class="fa-solid fa-triangle-exclamation"></i>
            <h4>{{ loadError }}</h4>
            <button type="button" (click)="load()">Try again</button>
          </div>
          <div class="none" *ngIf="!loading && !loadError && !bills.length">
            <i class="fa-solid fa-file-circle-xmark"></i>
            <h4>No bills match this filter</h4>
            Try a different status or date range.
          </div>
          <div
            class="none"
            *ngIf="!loading && !loadError && bills.length && !view.length"
          >
            <i class="fa-solid fa-magnifying-glass"></i>
            <h4>No bill number matches "{{ query }}"</h4>
            <button type="button" (click)="query = ''; refresh()">
              Clear search
            </button>
          </div>
        </div>
        <div class="foot" *ngIf="bills.length">
          <span>Showing {{ view.length }} of {{ bills.length }} bills</span>
          <span *ngIf="sortKey"
            >Sorted by {{ sortLabel() }} ({{
              sortDir === 'asc' ? 'low → high' : 'high → low'
            }})</span
          >
        </div>
      </ng-container>
    </div>

    <app-invoice-preview
      [bill]="viewBill"
      (close)="viewBill = null"
    ></app-invoice-preview>

    <!-- ============ SAVED IMAGE MODAL ============ -->
    <div class="backdrop" *ngIf="imageBill" (click)="onImageBackdrop($event)">
      <div
        class="dlg"
        role="dialog"
        aria-modal="true"
        aria-label="Saved bill image"
      >
        <div class="dlg-head">
          <span class="ico"><i class="fa-solid fa-image"></i></span>
          <h3>Saved Bill Image — {{ imageBill.displayId }}</h3>
          <button
            type="button"
            class="x"
            aria-label="Close"
            (click)="closeImage()"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="dlg-body">
          <div *ngIf="savedImages.length > 1">
            <select [(ngModel)]="selectedImageId">
              <option
                *ngFor="let im of savedImages; let i = index"
                [value]="im._id"
              >
                {{ i === 0 ? 'Latest — ' : '' }}{{ im.fileName }} ({{
                  fmtDate(im.createdAt)
                }})
              </option>
            </select>
          </div>
          <img
            *ngIf="selectedImageUrl() as src"
            [src]="src"
            [alt]="'Saved image of bill ' + imageBill.displayId"
          />
        </div>
        <div class="dlg-foot">
          <a
            *ngIf="selectedImageUrl() as src"
            class="b go"
            [href]="src"
            target="_blank"
            rel="noopener"
            >Open in new tab</a
          >
          <button type="button" class="b ghost" (click)="closeImage()">
            Close
          </button>
        </div>
      </div>
    </div>
  `,
})
export class BillingHistoryComponent implements OnInit {
  bills: Bill[] = [];
  customers: Customer[] = [];
  customerId = '';
  status = '';
  viewBill: Bill | null = null;

  startDate = '';
  endDate = '';
  imageBill: Bill | null = null;
  savedImages: InvoiceImage[] = [];
  selectedImageId = '';
  busyBillId = '';

  loading = false;
  loadError = '';

  fmtDate = fmtDate;
  fmtMoney = fmtMoney;
  statusOf = billStatus;

  /* ---- view state (client-side sort / find over the loaded bills) ---- */
  view: Bill[] = [];
  query = '';
  sortKey: SortKey | '' = '';
  sortDir: 'asc' | 'desc' = 'asc';
  stats = { received: 0, unpaid: 0 };

  constructor(
    private billService: BillService,
    private customerService: CustomerService,
    private invoiceImageService: InvoiceImageService,
    private toast: ToastService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.customerService.all().subscribe({
      next: (res) => (this.customers = res.data),
      error: () =>
        this.toast.error('Could not load the customer list for filtering.'),
    });
    this.load();
  }

  load(): void {
    if (!this.customerId) {
      this.bills = [];
      this.loading = false;
      this.loadError = '';
      this.refresh();
      return;
    }
    if (this.startDate && this.endDate && this.startDate > this.endDate) {
      this.bills = [];
      this.loading = false;
      this.loadError = 'Starting Date cannot be after Ending Date.';
      this.refresh();
      return;
    }
    this.loading = true;
    this.loadError = '';
    this.billService
      .list({
        customerId: this.customerId,
        status: this.status,
        startDate: this.startDate,
        endDate: this.endDate,
      })
      .subscribe({
        next: (res) => {
          this.bills = Array.isArray(res.data) ? res.data : [];
          this.loading = false;
          this.refresh();
        },
        error: (err) => {
          this.loading = false;
          this.bills = [];
          this.loadError =
            err?.error?.message || 'Could not load bills. Please try again.';
          this.refresh();
        },
      });
  }

  clearDates(): void {
    this.startDate = '';
    this.endDate = '';
    this.load();
  }

  /** status chips: same server-side filter the dropdown used */
  setStatus(s: string): void {
    this.status = s;
    this.load();
  }

  /** quick date ranges (the two date boxes stay editable) */
  setRange(p: Preset): void {
    const today = new Date();
    const end = localIso(today);
    let start = end;
    if (p === 'month')
      start = localIso(new Date(today.getFullYear(), today.getMonth(), 1));
    if (p === '30d') {
      const d = new Date(today);
      d.setDate(d.getDate() - 29);
      start = localIso(d);
    }
    this.startDate = start;
    this.endDate = end;
    this.load();
  }

  activePreset(): Preset | '' {
    if (!this.startDate || !this.endDate) return '';
    const today = new Date();
    const end = localIso(today);
    if (this.endDate !== end) return '';
    if (this.startDate === end) return 'today';
    if (
      this.startDate ===
      localIso(new Date(today.getFullYear(), today.getMonth(), 1))
    )
      return 'month';
    const d = new Date(today);
    d.setDate(d.getDate() - 29);
    return this.startDate === localIso(d) ? '30d' : '';
  }

  trackByBillId(_index: number, b: Bill): string {
    return b._id;
  }

  customerName(b: Bill): string {
    return typeof b.customerId === 'string'
      ? '—'
      : b.customerId?.fullName || '—';
  }

  editBill(b: Bill): void {
    this.router.navigate(['/newbill', b._id]);
  }

  viewImage(b: Bill): void {
    this.busyBillId = b._id;
    this.invoiceImageService.listForBill(b._id).subscribe({
      next: (res) => {
        this.busyBillId = '';
        const images = res.data || [];
        if (!images.length) {
          this.toast.error(
            'No saved image exists for this bill yet. Open it with the print button and use "Download as Image" to save one.',
          );
          return;
        }
        this.savedImages = images;
        this.selectedImageId = images[0]._id;
        this.imageBill = b;
      },
      error: () => {
        this.busyBillId = '';
      },
    });
  }

  selectedImageUrl(): string {
    const img = this.savedImages.find((i) => i._id === this.selectedImageId);
    return img ? this.invoiceImageService.toAbsoluteUrl(img.url) : '';
  }

  closeImage(): void {
    this.imageBill = null;
    this.savedImages = [];
    this.selectedImageId = '';
  }

  onImageBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('backdrop'))
      this.closeImage();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.imageBill) this.closeImage();
  }

  deleteBill(b: Bill): void {
    const ok = confirm(
      `Delete bill ${b.displayId}?\n\nThis permanently removes the bill, its payment records and its saved images, gives back any advance it used, and corrects the balances of this customer's other bills. This cannot be undone.`,
    );
    if (!ok) return;
    this.busyBillId = b._id;
    this.billService.delete(b._id).subscribe({
      next: () => {
        this.busyBillId = '';
        this.toast.success(`Bill ${b.displayId} deleted.`);
        if (this.viewBill?._id === b._id) this.viewBill = null;
        this.load();
      },
      error: () => {
        this.busyBillId = '';
      },
    });
  }

  /* ---------------------------- sort / find ---------------------------- */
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
    this.refresh();
  }

  sortIcon(k: SortKey): string {
    if (this.sortKey !== k) return 'fa-sort';
    return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }

  sortLabel(): string {
    return (
      {
        displayId: 'bill number',
        date: 'date',
        grandTotal: 'total',
        receivedAmount: 'received',
        remainingBalance: 'remaining',
      }[this.sortKey as SortKey] || ''
    );
  }

  refresh(): void {
    this.stats = {
      received: this.bills.reduce(
        (s, b) => s + (Number(b.receivedAmount) || 0),
        0,
      ),
      unpaid: this.bills.filter((b) => Number(b.remainingBalance) > 0).length,
    };
    const q = this.query.trim().toLowerCase();
    let list = this.bills.filter(
      (b) =>
        !q ||
        String(b.displayId || '')
          .toLowerCase()
          .includes(q),
    );
    const k = this.sortKey;
    if (k) {
      const dir = this.sortDir === 'asc' ? 1 : -1;
      list = [...list].sort((a: any, b: any) => {
        if (k === 'displayId')
          return (
            String(a[k] || '').localeCompare(String(b[k] || ''), undefined, {
              numeric: true,
              sensitivity: 'base',
            }) * dir
          );
        if (k === 'date')
          return ((Date.parse(a[k]) || 0) - (Date.parse(b[k]) || 0)) * dir;
        return ((Number(a[k]) || 0) - (Number(b[k]) || 0)) * dir;
      });
    }
    this.view = list;
  }
}
