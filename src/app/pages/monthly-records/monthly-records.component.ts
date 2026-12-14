// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import {
//   MonthlyRecordService,
//   currentMonthKey,
//   monthLabel,
// } from '../../services/monthly-record.service';
// import { ToastService } from '../../services/toast.service';
// import {
//   MonthlyRecordDetail,
//   MonthlyRecordRow,
//   MonthlyTotals,
// } from '../../models';
// import { fmtDate, fmtMoney } from '../../shared/format.util';

// @Component({
//   selector: 'app-monthly-records',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   template: `
//     <div class="toolbar">
//       <div class="left" style="flex-wrap:wrap;gap:10px;">
//         <select
//           [(ngModel)]="month"
//           (ngModelChange)="load()"
//           style="min-width:190px;"
//         >
//           <option *ngFor="let m of months" [value]="m">{{ label(m) }}</option>
//         </select>
//         <input
//           type="text"
//           [(ngModel)]="query"
//           placeholder="Search customer…"
//           style="width:240px;"
//         />
//       </div>
//       <button
//         class="btn btn-primary"
//         [disabled]="exporting || loading || !rows.length"
//         (click)="exportExcel()"
//       >
//         <i class="fa-solid fa-file-excel" *ngIf="!exporting"></i>
//         {{ exporting ? 'Preparing…' : ' Export to Excel' }}
//       </button>
//     </div>

//     <div
//       class="kpi-grid"
//       *ngIf="totals"
//       style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
//     >
//       <div class="kpi">
//         <div class="lbl">Customers</div>
//         <div class="val">{{ totals.customers }}</div>
//         <div class="sub">{{ label(month) }}</div>
//       </div>
//       <div class="kpi alt">
//         <div class="lbl">Total Purchases</div>
//         <div class="val">{{ fmtMoney(totals.purchases) }}</div>
//         <div class="sub">goods bought this month</div>
//       </div>
//       <div class="kpi good">
//         <div class="lbl">Payments Received</div>
//         <div class="val">{{ fmtMoney(totals.paymentsReceived) }}</div>
//         <div class="sub">sent by customers</div>
//       </div>
//       <div class="kpi warn">
//         <div class="lbl">Arrears (Due)</div>
//         <div class="val">{{ fmtMoney(totals.arrears) }}</div>
//         <div class="sub">still owed by customers</div>
//       </div>
//       <div class="kpi good">
//         <div class="lbl">Advance (Credit)</div>
//         <div class="val">{{ fmtMoney(totals.advance) }}</div>
//         <div class="sub">held in advance</div>
//       </div>
//       <div class="kpi warn">
//         <div class="lbl">Remaining Balance</div>
//         <div class="val">{{ fmtMoney(totals.remainingBalance) }}</div>
//         <div class="sub">arrears − advance, incl. carried forward</div>
//       </div>
//     </div>

//     <div class="panel">
//       <div class="panel-head">
//         <h3>Monthly Customer Records — {{ label(month) }}</h3>
//       </div>
//       <div class="panel-body">
//         <div class="table-wrap">
//           <table>
//             <thead>
//               <tr>
//                 <th>Customer</th>
//                 <th class="right">Purchases</th>
//                 <th class="right">Arrears Added</th>
//                 <th class="right">Payments Received</th>
//                 <th class="right">Arrears (Due)</th>
//                 <th class="right">Advance (Credit)</th>
//                 <th class="right">Remaining Balance</th>
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr *ngFor="let r of filtered(); trackBy: trackByRecord">
//                 <td>
//                   {{ r.customer.fullName }}
//                   <span class="muted">— {{ r.customer.city }}</span>
//                 </td>
//                 <td class="right num">{{ fmtMoney(r.figures.purchases) }}</td>
//                 <td class="right num">
//                   {{
//                     r.figures.arrearsAdded
//                       ? fmtMoney(r.figures.arrearsAdded)
//                       : '—'
//                   }}
//                 </td>
//                 <td class="right num" style="color:var(--green)">
//                   {{ fmtMoney(r.figures.paymentsReceived) }}
//                 </td>
//                 <td
//                   class="right num"
//                   [style.color]="r.figures.arrears > 0 ? 'var(--rust)' : null"
//                 >
//                   {{ r.figures.arrears ? fmtMoney(r.figures.arrears) : '—' }}
//                 </td>
//                 <td
//                   class="right num"
//                   [style.color]="r.figures.advance > 0 ? 'var(--green)' : null"
//                 >
//                   {{ r.figures.advance ? fmtMoney(r.figures.advance) : '—' }}
//                 </td>
//                 <td
//                   class="right num"
//                   [style.color]="
//                     r.figures.remainingBalance > 0
//                       ? 'var(--rust)'
//                       : 'var(--green)'
//                   "
//                 >
//                   {{ fmtMoney(r.figures.remainingBalance) }}
//                   <span class="muted" *ngIf="r.figures.remainingBalance < 0"
//                     >(advance)</span
//                   >
//                 </td>
//                 <td>
//                   <div class="row-actions">
//                     <button class="icon-btn" title="View" (click)="view(r)">
//                       <i class="fa-solid fa-eye"></i>
//                     </button>
//                     <button
//                       class="icon-btn danger"
//                       title="Delete"
//                       [disabled]="deletingId === r.recordId"
//                       (click)="remove(r)"
//                     >
//                       <i class="fa-solid fa-trash"></i>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//               <tr class="empty-row" *ngIf="loading">
//                 <td colspan="8">Loading monthly records…</td>
//               </tr>
//               <tr class="empty-row" *ngIf="!loading && loadError">
//                 <td colspan="8" style="color:var(--rust);">
//                   {{ loadError }}
//                   <button class="btn btn-sm btn-outline" (click)="load()">
//                     Retry
//                   </button>
//                 </td>
//               </tr>
//               <tr
//                 class="empty-row"
//                 *ngIf="!loading && !loadError && !filtered().length"
//               >
//                 <td colspan="8">
//                   {{
//                     rows.length
//                       ? 'No customer matches this search.'
//                       : 'No monthly records for this month.'
//                   }}
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>

//     <!-- ============ VIEW ============ -->
//     <div
//       class="modal-backdrop"
//       *ngIf="showDetail"
//       (click)="closeOnBackdrop($event)"
//     >
//       <div class="modal wide">
//         <div class="modal-head">
//           <h3>
//             {{ detail?.customer?.fullName || 'Monthly Record' }} —
//             {{ label(detail?.month || month) }}
//           </h3>
//           <button class="modal-close" (click)="closeDetail()">
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="modal-body">
//           <div *ngIf="detailLoading" class="muted">Loading details…</div>
//           <div *ngIf="!detailLoading && detailError" style="color:var(--rust);">
//             {{ detailError }}
//           </div>

//           <ng-container *ngIf="detail as d">
//             <p class="muted" style="margin-bottom:14px;">
//               {{ d.customer.city }} · {{ d.customer.phone }}
//             </p>
//             <div
//               class="kpi-grid"
//               style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr));"
//             >
//               <div class="kpi alt">
//                 <div class="lbl">Total Purchases</div>
//                 <div class="val">{{ fmtMoney(d.summary.purchases) }}</div>
//               </div>
//               <div class="kpi good">
//                 <div class="lbl">Payments Received</div>
//                 <div class="val">
//                   {{ fmtMoney(d.summary.paymentsReceived) }}
//                 </div>
//               </div>
//               <div class="kpi warn">
//                 <div class="lbl">Arrears (Due)</div>
//                 <div class="val">{{ fmtMoney(d.summary.arrears) }}</div>
//               </div>
//               <div class="kpi good">
//                 <div class="lbl">Advance (Credit)</div>
//                 <div class="val">{{ fmtMoney(d.summary.advance) }}</div>
//               </div>
//               <div class="kpi warn">
//                 <div class="lbl">Remaining Balance</div>
//                 <div class="val">
//                   {{ fmtMoney(d.summary.remainingBalance) }}
//                 </div>
//               </div>
//             </div>

//             <h4 style="margin:14px 0 6px;">Purchases</h4>
//             <div class="table-wrap">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Date</th>
//                     <th>Bill #</th>
//                     <th>Bilti #</th>
//                     <th class="right">Bill Amount</th>
//                     <th class="right">Bill Total (incl. previous balance)</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr *ngFor="let p of d.purchases">
//                     <td>{{ fmtDate(p.date) }}</td>
//                     <td class="num muted">{{ p.displayId }}</td>
//                     <td>{{ p.biltiNumber || '—' }}</td>
//                     <td class="right num">{{ fmtMoney(p.billAmount) }}</td>
//                     <td class="right num">{{ fmtMoney(p.billTotal) }}</td>
//                   </tr>
//                   <tr class="empty-row" *ngIf="!d.purchases.length">
//                     <td colspan="5">No purchases this month.</td>
//                   </tr>
//                   <tr *ngIf="d.purchases.length" style="font-weight:700;">
//                     <td colspan="3">Total purchases</td>
//                     <td class="right num">
//                       {{ fmtMoney(d.summary.purchases) }}
//                     </td>
//                     <td></td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>

//             <h4 style="margin:16px 0 6px;">Payments Received</h4>
//             <div class="table-wrap">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Date</th>
//                     <th>Type</th>
//                     <th>Bill #</th>
//                     <th>Method</th>
//                     <th class="right">Amount</th>
//                     <th>Remarks</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr *ngFor="let p of d.payments">
//                     <td>{{ fmtDate(p.date) }}</td>
//                     <td>
//                       <span class="badge badge-neutral">{{
//                         p.kind === 'advance_deposit'
//                           ? 'Advance deposit'
//                           : 'Payment'
//                       }}</span>
//                     </td>
//                     <td class="num muted">{{ p.billRef || '—' }}</td>
//                     <td>{{ p.method || '—' }}</td>
//                     <td class="right num" style="color:var(--green)">
//                       {{ fmtMoney(p.amount) }}
//                     </td>
//                     <td class="muted">{{ p.remarks || '—' }}</td>
//                   </tr>
//                   <tr class="empty-row" *ngIf="!d.payments.length">
//                     <td colspan="6">No payments received this month.</td>
//                   </tr>
//                   <tr *ngIf="d.payments.length" style="font-weight:700;">
//                     <td colspan="4">Total payments received</td>
//                     <td class="right num">
//                       {{ fmtMoney(d.summary.paymentsReceived) }}
//                     </td>
//                     <td></td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>

//             <ng-container *ngIf="d.arrears.length">
//               <h4 style="margin:16px 0 6px;">Arrears Added</h4>
//               <div class="table-wrap">
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>Date</th>
//                       <th class="right">Amount</th>
//                       <th>Remarks</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     <tr *ngFor="let a of d.arrears">
//                       <td>{{ fmtDate(a.date) }}</td>
//                       <td class="right num">{{ fmtMoney(a.amount) }}</td>
//                       <td class="muted">{{ a.remarks || '—' }}</td>
//                     </tr>
//                   </tbody>
//                 </table>
//               </div>
//             </ng-container>

//             <div style="max-width:340px;margin:18px 0 0 auto;">
//               <div class="summary-line">
//                 <span>Previous month closing balance</span
//                 ><span class="v">{{ fmtMoney(d.summary.openingBalance) }}</span>
//               </div>
//               <div class="summary-line">
//                 <span>+ Purchases</span
//                 ><span class="v">{{ fmtMoney(d.summary.purchases) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="d.summary.arrearsAdded">
//                 <span>+ Arrears added</span
//                 ><span class="v">{{ fmtMoney(d.summary.arrearsAdded) }}</span>
//               </div>
//               <div class="summary-line">
//                 <span>− Payments received</span
//                 ><span class="v">{{
//                   fmtMoney(d.summary.paymentsReceived)
//                 }}</span>
//               </div>
//               <div class="summary-line total">
//                 <span>Remaining balance</span>
//                 <span
//                   class="v"
//                   [style.color]="
//                     d.summary.remainingBalance > 0
//                       ? 'var(--rust)'
//                       : 'var(--green)'
//                   "
//                   >{{ fmtMoney(d.summary.remainingBalance)
//                   }}<span class="muted" *ngIf="d.summary.remainingBalance < 0">
//                     (advance)</span
//                   ></span
//                 >
//               </div>
//               <div class="summary-line">
//                 <span>Arrears (due)</span
//                 ><span class="v">{{ fmtMoney(d.summary.arrears) }}</span>
//               </div>
//               <div class="summary-line">
//                 <span>− Advance (credit)</span
//                 ><span class="v">{{ fmtMoney(d.summary.advance) }}</span>
//               </div>
//             </div>
//           </ng-container>
//         </div>
//         <div class="modal-foot">
//           <button class="btn btn-outline" (click)="closeDetail()">Close</button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class MonthlyRecordsComponent implements OnInit {
//   months: string[] = [];
//   month = currentMonthKey();
//   query = '';

//   rows: MonthlyRecordRow[] = [];
//   totals: MonthlyTotals | null = null;
//   loading = false;
//   loadError = '';
//   exporting = false;
//   deletingId = '';

//   showDetail = false;
//   detail: MonthlyRecordDetail | null = null;
//   detailLoading = false;
//   detailError = '';

//   fmtMoney = fmtMoney;
//   fmtDate = fmtDate;
//   label = monthLabel;

//   constructor(
//     private service: MonthlyRecordService,
//     private toast: ToastService,
//   ) {}

//   ngOnInit(): void {
//     this.months = [this.month];
//     this.service.months().subscribe({
//       next: (res) => {
//         const list = (res.data?.months || []).map((m) => m.key);
//         if (list.length) this.months = list;
//         if (!this.months.includes(this.month)) this.month = this.months[0];
//       },
//       error: () => {},
//     });
//     this.load();
//   }

//   load(): void {
//     this.loading = true;
//     this.loadError = '';
//     const requested = this.month;
//     this.service.list(requested).subscribe({
//       next: (res) => {
//         if (requested !== this.month) return;
//         this.rows = res.data?.rows || [];
//         this.totals = res.data?.totals || null;
//         this.loading = false;
//       },
//       error: (err) => {
//         this.loading = false;
//         this.rows = [];
//         this.totals = null;
//         this.loadError =
//           err?.error?.message ||
//           'Could not load the monthly records. Please try again.';
//       },
//     });
//   }

//   filtered(): MonthlyRecordRow[] {
//     const q = this.query.trim().toLowerCase();
//     if (!q) return this.rows;
//     return this.rows.filter(
//       (r) =>
//         r.customer.fullName.toLowerCase().includes(q) ||
//         (r.customer.city || '').toLowerCase().includes(q) ||
//         (r.customer.phone || '').includes(q),
//     );
//   }

//   trackByRecord(_i: number, r: MonthlyRecordRow): string {
//     return r.recordId;
//   }

//   view(r: MonthlyRecordRow): void {
//     this.showDetail = true;
//     this.detail = null;
//     this.detailError = '';
//     this.detailLoading = true;
//     this.service.get(r.recordId).subscribe({
//       next: (res) => {
//         this.detail = res.data;
//         this.detailLoading = false;
//       },
//       error: (err) => {
//         this.detailLoading = false;
//         this.detailError = err?.error?.message || 'Could not load this record.';
//       },
//     });
//   }

//   closeDetail(): void {
//     this.showDetail = false;
//     this.detail = null;
//   }

//   closeOnBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
//       this.closeDetail();
//   }

//   remove(r: MonthlyRecordRow): void {
//     const ok = confirm(
//       `Delete ${r.customer.fullName}'s record for ${this.label(this.month)}?\n\n` +
//         'Only this monthly record is removed. Bills, payments, advances and every other customer are not affected.',
//     );
//     if (!ok) return;
//     this.deletingId = r.recordId;
//     this.service.delete(r.recordId).subscribe({
//       next: () => {
//         this.deletingId = '';
//         this.toast.success('Monthly record deleted.');
//         if (this.detail?.recordId === r.recordId) this.closeDetail();
//         this.load();
//       },
//       error: () => {
//         this.deletingId = '';
//       },
//     });
//   }

//   exportExcel(): void {
//     if (this.exporting) return;
//     this.exporting = true;
//     const month = this.month;
//     this.service.exportExcel(month).subscribe({
//       next: (res) => {
//         this.exporting = false;
//         const blob = res.body;
//         if (!blob || !blob.size) {
//           this.toast.error('The export came back empty.');
//           return;
//         }
//         const url = URL.createObjectURL(blob);
//         const a = document.createElement('a');
//         a.href = url;
//         a.download = `Monthly_Customer_Report_${month}.xlsx`;
//         document.body.appendChild(a);
//         a.click();
//         a.remove();
//         setTimeout(() => URL.revokeObjectURL(url), 10_000);
//         this.toast.success('Excel report downloaded.');
//       },
//       error: () => {
//         this.exporting = false;
//       },
//     });
//   }
// }
// STS Frontend - Monthly Records. Replace the WHOLE file with this content (Ctrl+A, then paste).
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  MonthlyRecordService,
  currentMonthKey,
  monthLabel,
} from '../../services/monthly-record.service';
import { ToastService } from '../../services/toast.service';
import {
  MonthlyRecordDetail,
  MonthlyRecordRow,
  MonthlyTotals,
} from '../../models';
import { fmtDate, fmtMoney } from '../../shared/format.util';

@Component({
  selector: 'app-monthly-records',
  standalone: true,
  imports: [CommonModule, FormsModule],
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
        --ok-text: #157a52;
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

      /* ---------- toolbar ---------- */
      .toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        flex-wrap: wrap;
        padding: 14px 18px;
        margin-bottom: 18px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
      }
      .toolbar .left {
        display: flex;
        align-items: center;
      }
      .toolbar select {
        padding: 10px 12px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: var(--t-paper);
        color: var(--t-ink);
        font-weight: 600;
        transition:
          border-color 0.15s,
          box-shadow 0.15s;
      }
      .toolbar select:hover {
        border-color: var(--blue);
      }
      .toolbar select:focus {
        outline: none;
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-tint);
        background: #fff;
      }
      .search {
        position: relative;
        display: block;
      }
      .search i.lens {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 13px;
        color: var(--t-faint);
        pointer-events: none;
      }
      .search input {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 34px 10px 36px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: var(--t-paper);
        color: var(--t-ink);
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background 0.15s;
      }
      .search input:focus {
        outline: none;
        background: #fff;
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-tint);
      }
      .search .clear {
        all: unset;
        cursor: pointer;
        position: absolute;
        right: 6px;
        top: 50%;
        transform: translateY(-50%);
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-size: 12px;
        color: var(--t-faint);
      }
      .search .clear:hover {
        background: var(--t-paper2);
        color: var(--t-ink);
      }

      /* ---------- buttons ---------- */
      .btn-primary {
        background: var(--orange);
        border: 1.5px solid var(--orange);
        color: #fff;
      }
      .btn-primary:hover:not([disabled]) {
        background: var(--orange-deep);
        border-color: var(--orange-deep);
      }
      .btn-primary[disabled] {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .btn-outline {
        background: #fff;
        border: 1.5px solid var(--t-line);
        color: var(--t-soft);
      }
      .btn-outline:hover:not([disabled]) {
        border-color: var(--blue);
        color: var(--blue);
        background: #fff;
      }
      .btn:focus-visible {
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
      .stats.small {
        grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
        margin-bottom: 4px;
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
      .stat.orange {
        --tone: var(--orange);
      }
      .stat.green {
        --tone: var(--ok);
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
        font-size: 22px;
        font-weight: 700;
        color: var(--t-ink);
        line-height: 1.25;
      }
      .stat .sub {
        font-size: 12px;
        color: var(--t-faint);
      }

      /* ---------- main table card ---------- */
      .card {
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
      }
      .card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding: 14px 20px;
        background: var(--blue-deep);
        color: #fff;
      }
      .card-head h3 {
        margin: 0;
        font-size: 16px;
        color: #fff;
      }
      .card-head .count {
        font-size: 12.5px;
        color: rgba(255, 255, 255, 0.8);
      }
      /* the table scrolls inside the card so its header row stays visible */
      .table-wrap.main {
        max-height: 68vh;
        overflow: auto;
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
      .main thead th {
        position: sticky;
        top: 0;
        z-index: 2;
      }
      tbody td {
        border-bottom: 1px solid var(--t-line-soft);
        color: var(--t-ink);
      }
      tbody tr.row {
        transition: background 0.12s;
      }
      tbody tr.row:hover {
        background: var(--t-paper);
      }
      .who {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 180px;
      }
      .avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        font-size: 13px;
        font-weight: 700;
        color: #fff;
        background: var(--blue);
      }
      .who .nm {
        font-weight: 700;
        color: var(--t-ink);
      }
      .who .ct {
        font-size: 12px;
        color: var(--t-faint);
      }
      .muted {
        color: var(--t-faint);
      }
      tr.empty-row td {
        padding: 34px 20px;
        text-align: center;
        color: var(--t-soft);
      }
      tr.err td {
        color: var(--orange-deep);
      }
      tbody tr.sumrow td {
        background: var(--t-paper2);
        border-top: 2px solid var(--blue);
        font-weight: 700;
        color: var(--t-ink);
      }
      .foot {
        padding: 11px 20px;
        font-size: 12px;
        color: var(--t-faint);
        background: var(--t-paper);
        border-top: 1px solid var(--t-line-soft);
      }
      .badge-neutral {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 99px;
        font-size: 11.5px;
        font-weight: 700;
        color: var(--blue-deep);
        background: var(--blue-tint);
      }

      /* ---------- row action buttons ---------- */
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

      /* ---------- detail window ---------- */
      .modal-backdrop {
        background: rgba(11, 42, 85, 0.55);
        backdrop-filter: blur(3px);
      }
      .modal {
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 24px 60px rgba(11, 42, 85, 0.35);
      }
      .modal-head {
        background: var(--blue-deep);
        border-bottom: none;
        color: #fff;
      }
      .modal-head h3 {
        color: #fff;
      }
      .modal-close {
        color: #fff;
      }
      .modal-close:hover {
        background: rgba(255, 255, 255, 0.2);
        color: #fff;
      }
      .modal-body {
        background: #fff;
        color: var(--t-ink);
      }
      .modal-foot {
        background: var(--t-paper);
        border-top: 1px solid var(--t-line-soft);
      }
      .modal-body h4 {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 12.5px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--t-ink);
      }
      .modal-body h4::before {
        content: '';
        width: 4px;
        height: 14px;
        border-radius: 2px;
        background: var(--blue);
      }
      .loading-note {
        color: var(--t-soft);
      }
      .error-note {
        color: var(--orange-deep);
        font-weight: 600;
      }
      .summary-line {
        color: var(--t-ink);
      }
      .summary-line.total {
        margin: 4px 0;
        padding: 10px 12px;
        border: none;
        border-radius: 8px;
        background: var(--t-paper2);
        font-weight: 700;
      }

      /* ---------- skeleton ---------- */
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

      @media (max-width: 800px) {
        .toolbar .left {
          width: 100%;
        }
        .search,
        .toolbar select {
          flex: 1 1 100%;
          width: 100%;
        }
      }
    `,
  ],
  template: `
    <!-- ============ HEADER ============ -->
    <section class="head">
      <span class="ico"><i class="fa-solid fa-calendar-days"></i></span>
      <div>
        <h2>Monthly Customer Records</h2>
        <p>
          Purchases, payments and balances of every customer, month by month.
        </p>
      </div>
    </section>

    <!-- ============ TOOLBAR ============ -->
    <div class="toolbar">
      <div class="left" style="flex-wrap:wrap;gap:10px;">
        <select
          [(ngModel)]="month"
          (ngModelChange)="load()"
          style="min-width:190px;"
        >
          <option *ngFor="let m of months" [value]="m">{{ label(m) }}</option>
        </select>
        <label class="search" style="width:260px;">
          <i class="fa-solid fa-magnifying-glass lens"></i>
          <input
            type="text"
            [(ngModel)]="query"
            placeholder="Search customer…"
            aria-label="Search customer"
          />
          <button
            type="button"
            class="clear"
            *ngIf="query"
            title="Clear search"
            aria-label="Clear search"
            (click)="query = ''"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </label>
      </div>
      <button
        class="btn btn-primary"
        [disabled]="exporting || loading || !rows.length"
        (click)="exportExcel()"
      >
        <i class="fa-solid fa-file-excel" *ngIf="!exporting"></i>
        {{ exporting ? 'Preparing…' : ' Export to Excel' }}
      </button>
    </div>

    <!-- ============ TOTALS ============ -->
    <div class="stats" *ngIf="totals">
      <div class="stat blue">
        <span class="lbl"><i class="fa-solid fa-users"></i> Customers</span>
        <span class="val">{{ totals.customers }}</span>
        <span class="sub">{{ label(month) }}</span>
      </div>
      <div class="stat blue">
        <span class="lbl"
          ><i class="fa-solid fa-cart-shopping"></i> Total Purchases</span
        >
        <span class="val">{{ fmtMoney(totals.purchases) }}</span>
        <span class="sub">goods bought this month</span>
      </div>
      <div class="stat green">
        <span class="lbl"
          ><i class="fa-solid fa-hand-holding-dollar"></i> Payments
          Received</span
        >
        <span class="val">{{ fmtMoney(totals.paymentsReceived) }}</span>
        <span class="sub">sent by customers</span>
      </div>
      <div class="stat orange">
        <span class="lbl"
          ><i class="fa-solid fa-hourglass-half"></i> Arrears (Due)</span
        >
        <span class="val">{{ fmtMoney(totals.arrears) }}</span>
        <span class="sub">still owed by customers</span>
      </div>
      <div class="stat green">
        <span class="lbl"
          ><i class="fa-solid fa-piggy-bank"></i> Advance (Credit)</span
        >
        <span class="val">{{ fmtMoney(totals.advance) }}</span>
        <span class="sub">held in advance</span>
      </div>
      <div class="stat orange">
        <span class="lbl"
          ><i class="fa-solid fa-scale-balanced"></i> Remaining Balance</span
        >
        <span class="val">{{ fmtMoney(totals.remainingBalance) }}</span>
        <span class="sub">arrears − advance, incl. carried forward</span>
      </div>
    </div>

    <!-- ============ RECORDS TABLE ============ -->
    <div class="card">
      <div class="card-head">
        <h3>Monthly Customer Records — {{ label(month) }}</h3>
        <span class="count" *ngIf="rows.length"
          >{{ filtered().length }} of {{ rows.length }} customers</span
        >
      </div>
      <div class="table-wrap main">
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th class="right">Purchases</th>
              <th class="right">Arrears Added</th>
              <th class="right">Payments Received</th>
              <th class="right">Arrears (Due)</th>
              <th class="right">Advance (Credit)</th>
              <th class="right">Remaining Balance</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr
              class="row"
              *ngFor="let r of filtered(); trackBy: trackByRecord"
            >
              <td>
                <div class="who">
                  <span class="avatar">{{
                    (r.customer.fullName || '?').charAt(0) | uppercase
                  }}</span>
                  <div>
                    <div class="nm">{{ r.customer.fullName }}</div>
                    <div class="ct">{{ r.customer.city }}</div>
                  </div>
                </div>
              </td>
              <td class="right num">{{ fmtMoney(r.figures.purchases) }}</td>
              <td class="right num">
                {{
                  r.figures.arrearsAdded
                    ? fmtMoney(r.figures.arrearsAdded)
                    : '—'
                }}
              </td>
              <td class="right num" style="color:var(--ok-text)">
                {{ fmtMoney(r.figures.paymentsReceived) }}
              </td>
              <td
                class="right num"
                [style.color]="
                  r.figures.arrears > 0 ? 'var(--orange-deep)' : null
                "
              >
                {{ r.figures.arrears ? fmtMoney(r.figures.arrears) : '—' }}
              </td>
              <td
                class="right num"
                [style.color]="r.figures.advance > 0 ? 'var(--ok-text)' : null"
              >
                {{ r.figures.advance ? fmtMoney(r.figures.advance) : '—' }}
              </td>
              <td
                class="right num"
                [style.color]="
                  r.figures.remainingBalance > 0
                    ? 'var(--orange-deep)'
                    : 'var(--ok-text)'
                "
              >
                {{ fmtMoney(r.figures.remainingBalance) }}
                <span class="muted" *ngIf="r.figures.remainingBalance < 0"
                  >(advance)</span
                >
              </td>
              <td>
                <div class="acts">
                  <button
                    type="button"
                    class="ibtn"
                    title="View"
                    aria-label="View record"
                    (click)="view(r)"
                  >
                    <i class="fa-solid fa-eye"></i>
                  </button>
                  <button
                    type="button"
                    class="ibtn del"
                    title="Delete"
                    aria-label="Delete record"
                    [disabled]="deletingId === r.recordId"
                    (click)="remove(r)"
                  >
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>

            <!-- loading skeleton -->
            <ng-container *ngIf="loading">
              <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                <td><div class="skel" style="width:70%"></div></td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:50%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:50%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:50%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td></td>
              </tr>
            </ng-container>
            <tr class="empty-row err" *ngIf="!loading && loadError">
              <td colspan="8">
                {{ loadError }}
                <button class="btn btn-sm btn-outline" (click)="load()">
                  Retry
                </button>
              </td>
            </tr>
            <tr
              class="empty-row"
              *ngIf="!loading && !loadError && !filtered().length"
            >
              <td colspan="8">
                {{
                  rows.length
                    ? 'No customer matches this search.'
                    : 'No monthly records for this month.'
                }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="foot" *ngIf="rows.length">
        Showing {{ filtered().length }} of {{ rows.length }} customers for
        {{ label(month) }}
      </div>
    </div>

    <!-- ============ VIEW ============ -->
    <div
      class="modal-backdrop"
      *ngIf="showDetail"
      (click)="closeOnBackdrop($event)"
    >
      <div class="modal wide">
        <div class="modal-head">
          <h3>
            {{ detail?.customer?.fullName || 'Monthly Record' }} —
            {{ label(detail?.month || month) }}
          </h3>
          <button class="modal-close" (click)="closeDetail()">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <div *ngIf="detailLoading" class="loading-note">Loading details…</div>
          <div *ngIf="!detailLoading && detailError" class="error-note">
            {{ detailError }}
          </div>

          <ng-container *ngIf="detail as d">
            <p class="muted" style="margin-bottom:14px;">
              {{ d.customer.city }} · {{ d.customer.phone }}
            </p>
            <div class="stats small">
              <div class="stat blue">
                <span class="lbl">Total Purchases</span>
                <span class="val">{{ fmtMoney(d.summary.purchases) }}</span>
              </div>
              <div class="stat green">
                <span class="lbl">Payments Received</span>
                <span class="val">{{
                  fmtMoney(d.summary.paymentsReceived)
                }}</span>
              </div>
              <div class="stat orange">
                <span class="lbl">Arrears (Due)</span>
                <span class="val">{{ fmtMoney(d.summary.arrears) }}</span>
              </div>
              <div class="stat green">
                <span class="lbl">Advance (Credit)</span>
                <span class="val">{{ fmtMoney(d.summary.advance) }}</span>
              </div>
              <div class="stat orange">
                <span class="lbl">Remaining Balance</span>
                <span class="val">{{
                  fmtMoney(d.summary.remainingBalance)
                }}</span>
              </div>
            </div>

            <h4 style="margin:14px 0 6px;">Purchases</h4>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Bill #</th>
                    <th>Bilti #</th>
                    <th class="right">Bill Amount</th>
                    <th class="right">Bill Total (incl. previous balance)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let p of d.purchases">
                    <td>{{ fmtDate(p.date) }}</td>
                    <td class="num muted">{{ p.displayId }}</td>
                    <td>{{ p.biltiNumber || '—' }}</td>
                    <td class="right num">{{ fmtMoney(p.billAmount) }}</td>
                    <td class="right num">{{ fmtMoney(p.billTotal) }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!d.purchases.length">
                    <td colspan="5">No purchases this month.</td>
                  </tr>
                  <tr
                    class="sumrow"
                    *ngIf="d.purchases.length"
                    style="font-weight:700;"
                  >
                    <td colspan="3">Total purchases</td>
                    <td class="right num">
                      {{ fmtMoney(d.summary.purchases) }}
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 style="margin:16px 0 6px;">Payments Received</h4>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Type</th>
                    <th>Bill #</th>
                    <th>Method</th>
                    <th class="right">Amount</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let p of d.payments">
                    <td>{{ fmtDate(p.date) }}</td>
                    <td>
                      <span class="badge badge-neutral">{{
                        p.kind === 'advance_deposit'
                          ? 'Advance deposit'
                          : 'Payment'
                      }}</span>
                    </td>
                    <td class="num muted">{{ p.billRef || '—' }}</td>
                    <td>{{ p.method || '—' }}</td>
                    <td class="right num" style="color:var(--ok-text)">
                      {{ fmtMoney(p.amount) }}
                    </td>
                    <td class="muted">{{ p.remarks || '—' }}</td>
                  </tr>
                  <tr class="empty-row" *ngIf="!d.payments.length">
                    <td colspan="6">No payments received this month.</td>
                  </tr>
                  <tr
                    class="sumrow"
                    *ngIf="d.payments.length"
                    style="font-weight:700;"
                  >
                    <td colspan="4">Total payments received</td>
                    <td class="right num">
                      {{ fmtMoney(d.summary.paymentsReceived) }}
                    </td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <ng-container *ngIf="d.arrears.length">
              <h4 style="margin:16px 0 6px;">Arrears Added</h4>
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th class="right">Amount</th>
                      <th>Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let a of d.arrears">
                      <td>{{ fmtDate(a.date) }}</td>
                      <td class="right num">{{ fmtMoney(a.amount) }}</td>
                      <td class="muted">{{ a.remarks || '—' }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </ng-container>

            <div style="max-width:340px;margin:18px 0 0 auto;">
              <div class="summary-line">
                <span>Previous month closing balance</span
                ><span class="v">{{ fmtMoney(d.summary.openingBalance) }}</span>
              </div>
              <div class="summary-line">
                <span>+ Purchases</span
                ><span class="v">{{ fmtMoney(d.summary.purchases) }}</span>
              </div>
              <div class="summary-line" *ngIf="d.summary.arrearsAdded">
                <span>+ Arrears added</span
                ><span class="v">{{ fmtMoney(d.summary.arrearsAdded) }}</span>
              </div>
              <div class="summary-line">
                <span>− Payments received</span
                ><span class="v">{{
                  fmtMoney(d.summary.paymentsReceived)
                }}</span>
              </div>
              <div class="summary-line total">
                <span>Remaining balance</span>
                <span
                  class="v"
                  [style.color]="
                    d.summary.remainingBalance > 0
                      ? 'var(--orange-deep)'
                      : 'var(--ok-text)'
                  "
                  >{{ fmtMoney(d.summary.remainingBalance)
                  }}<span class="muted" *ngIf="d.summary.remainingBalance < 0">
                    (advance)</span
                  ></span
                >
              </div>
              <div class="summary-line">
                <span>Arrears (due)</span
                ><span class="v">{{ fmtMoney(d.summary.arrears) }}</span>
              </div>
              <div class="summary-line">
                <span>− Advance (credit)</span
                ><span class="v">{{ fmtMoney(d.summary.advance) }}</span>
              </div>
            </div>
          </ng-container>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" (click)="closeDetail()">Close</button>
        </div>
      </div>
    </div>
  `,
})
export class MonthlyRecordsComponent implements OnInit {
  months: string[] = [];
  month = currentMonthKey();
  query = '';

  rows: MonthlyRecordRow[] = [];
  totals: MonthlyTotals | null = null;
  loading = false;
  loadError = '';
  exporting = false;
  deletingId = '';

  showDetail = false;
  detail: MonthlyRecordDetail | null = null;
  detailLoading = false;
  detailError = '';

  fmtMoney = fmtMoney;
  fmtDate = fmtDate;
  label = monthLabel;

  constructor(
    private service: MonthlyRecordService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.months = [this.month];
    this.service.months().subscribe({
      next: (res) => {
        const list = (res.data?.months || []).map((m) => m.key);
        if (list.length) this.months = list;
        if (!this.months.includes(this.month)) this.month = this.months[0];
      },
      error: () => {},
    });
    this.load();
  }

  load(): void {
    this.loading = true;
    this.loadError = '';
    const requested = this.month;
    this.service.list(requested).subscribe({
      next: (res) => {
        if (requested !== this.month) return;
        this.rows = res.data?.rows || [];
        this.totals = res.data?.totals || null;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.rows = [];
        this.totals = null;
        this.loadError =
          err?.error?.message ||
          'Could not load the monthly records. Please try again.';
      },
    });
  }

  filtered(): MonthlyRecordRow[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.rows;
    return this.rows.filter(
      (r) =>
        r.customer.fullName.toLowerCase().includes(q) ||
        (r.customer.city || '').toLowerCase().includes(q) ||
        (r.customer.phone || '').includes(q),
    );
  }

  trackByRecord(_i: number, r: MonthlyRecordRow): string {
    return r.recordId;
  }

  view(r: MonthlyRecordRow): void {
    this.showDetail = true;
    this.detail = null;
    this.detailError = '';
    this.detailLoading = true;
    this.service.get(r.recordId).subscribe({
      next: (res) => {
        this.detail = res.data;
        this.detailLoading = false;
      },
      error: (err) => {
        this.detailLoading = false;
        this.detailError = err?.error?.message || 'Could not load this record.';
      },
    });
  }

  closeDetail(): void {
    this.showDetail = false;
    this.detail = null;
  }

  closeOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
      this.closeDetail();
  }

  remove(r: MonthlyRecordRow): void {
    const ok = confirm(
      `Delete ${r.customer.fullName}'s record for ${this.label(this.month)}?\n\n` +
        'Only this monthly record is removed. Bills, payments, advances and every other customer are not affected.',
    );
    if (!ok) return;
    this.deletingId = r.recordId;
    this.service.delete(r.recordId).subscribe({
      next: () => {
        this.deletingId = '';
        this.toast.success('Monthly record deleted.');
        if (this.detail?.recordId === r.recordId) this.closeDetail();
        this.load();
      },
      error: () => {
        this.deletingId = '';
      },
    });
  }

  exportExcel(): void {
    if (this.exporting) return;
    this.exporting = true;
    const month = this.month;
    this.service.exportExcel(month).subscribe({
      next: (res) => {
        this.exporting = false;
        const blob = res.body;
        if (!blob || !blob.size) {
          this.toast.error('The export came back empty.');
          return;
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Monthly_Customer_Report_${month}.xlsx`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 10_000);
        this.toast.success('Excel report downloaded.');
      },
      error: () => {
        this.exporting = false;
      },
    });
  }
}
