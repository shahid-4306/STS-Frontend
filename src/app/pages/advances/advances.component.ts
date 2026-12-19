// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { AdvanceService } from '../../services/advance.service';
// import { CustomerService } from '../../services/customer.service';
// import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// import { ToastService } from '../../services/toast.service';
// import { Advance, Customer } from '../../models';
// import { fmtDate, fmtMoney, todayIso } from '../../shared/format.util';

// @Component({
//   selector: 'app-advances',
//   standalone: true,
//   imports: [CommonModule, FormsModule, CustomerSelectComponent],
//   template: `
//     <div class="toolbar">
//       <div class="left">
//         <input
//           type="text"
//           [(ngModel)]="search"
//           placeholder="Search customer…"
//           style="width:260px;"
//         />
//       </div>
//       <button class="btn btn-primary" (click)="openModal()">
//         + Record Advance Deposit
//       </button>
//     </div>

//     <div class="panel">
//       <div class="panel-body">
//         <div class="table-wrap">
//           <table>
//             <thead>
//               <tr>
//                 <th>Advance ID</th>
//                 <th>Customer</th>
//                 <th>Deposited</th>
//                 <th class="right">Amount</th>
//                 <th class="right">Remaining</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr *ngFor="let a of filtered(); trackBy: trackById">
//                 <td class="num muted">{{ a.displayId }}</td>
//                 <td>{{ customerName(a) }}</td>
//                 <td>{{ fmtDate(a.date) }}</td>
//                 <td class="right num">{{ fmtMoney(a.amount) }}</td>
//                 <td
//                   class="right num"
//                   [style.color]="
//                     a.remainingAdvance > 0 ? 'var(--green)' : 'var(--ink-faint)'
//                   "
//                 >
//                   {{ fmtMoney(a.remainingAdvance) }}
//                 </td>
//               </tr>
//               <tr class="empty-row" *ngIf="!filtered().length">
//                 <td colspan="5">No advance deposits recorded yet.</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>

//     <div
//       class="modal-backdrop"
//       *ngIf="showModal"
//       (click)="closeOnBackdrop($event)"
//     >
//       <div class="modal">
//         <div class="modal-head">
//           <h3>Record Advance Deposit</h3>
//           <button class="modal-close" (click)="showModal = false">
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="modal-body">
//           <div class="field">
//             <label>Customer</label>
//             <app-customer-select
//               [(ngModel)]="form.customerId"
//               [block]="true"
//               placeholder="— Search / select customer —"
//             ></app-customer-select>
//           </div>
//           <div class="field">
//             <label>Amount Deposited</label
//             ><input
//               type="number"
//               [(ngModel)]="form.amount"
//               placeholder="e.g. 50000"
//             />
//           </div>
//           <div class="field">
//             <label>Date</label><input type="date" [(ngModel)]="form.date" />
//           </div>
//         </div>
//         <div class="modal-foot">
//           <button class="btn btn-outline" (click)="showModal = false">
//             Cancel
//           </button>
//           <button class="btn btn-primary" [disabled]="saving" (click)="save()">
//             Save Deposit
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class AdvancesComponent implements OnInit {
//   advances: Advance[] = [];
//   customers: Customer[] = [];
//   search = '';
//   showModal = false;
//   saving = false;
//   form: { customerId: string; amount: number | null; date: string } = {
//     customerId: '',
//     amount: null,
//     date: todayIso(),
//   };

//   fmtDate = fmtDate;
//   fmtMoney = fmtMoney;

//   constructor(
//     private advanceService: AdvanceService,
//     private customerService: CustomerService,
//     private toast: ToastService,
//   ) {}

//   ngOnInit(): void {
//     this.load();
//     this.customerService.all().subscribe((res) => (this.customers = res.data));
//   }

//   load(): void {
//     this.advanceService.list().subscribe((res) => (this.advances = res.data));
//   }

//   trackById(_i: number, a: { _id: string }): string {
//     return a._id;
//   }

//   filtered(): Advance[] {
//     const q = this.search.toLowerCase();
//     if (!q) return this.advances;
//     return this.advances.filter((a) =>
//       this.customerName(a).toLowerCase().includes(q),
//     );
//   }

//   customerName(a: Advance): string {
//     return typeof a.customerId === 'string'
//       ? '—'
//       : a.customerId?.fullName || '—';
//   }

//   openModal(): void {
//     this.form = { customerId: '', amount: null, date: todayIso() };
//     this.showModal = true;
//   }

//   save(): void {
//     if (this.saving) return;
//     if (!this.form.customerId || !this.form.amount || this.form.amount <= 0) {
//       this.toast.error('Select a customer and enter a valid amount.');
//       return;
//     }
//     this.saving = true;
//     this.advanceService
//       .create({
//         customerId: this.form.customerId,
//         amount: this.form.amount,
//         date: this.form.date,
//       })
//       .subscribe({
//         next: () => {
//           this.saving = false;
//           this.showModal = false;
//           this.toast.success('Advance deposit recorded.');
//           this.load();
//         },
//         error: () => (this.saving = false),
//       });
//   }

//   closeOnBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
//       this.showModal = false;
//   }
// }
// STS Frontend - Advances. Replace the WHOLE file with this content (Ctrl+A, then paste).
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription, forkJoin } from 'rxjs';
import { AdvanceService } from '../../services/advance.service';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { ToastService } from '../../services/toast.service';
import { Advance, Customer } from '../../models';
import { fmtDate, fmtMoney, todayIso } from '../../shared/format.util';

type AdvanceSort = 'id' | 'customer' | 'date' | 'amount' | 'remaining';

interface AdvanceRow {
  advance: Advance;
  customerName: string;
  customer?: Customer;
}

/**
 * Advances
 *  - customers' advance deposits (money paid in advance, held on their behalf)
 *  - one-click "Record Advance Deposit" against a customer
 *  - live analysis of what is on screen: total held, customers with advance,
 *    average / largest deposit, top customers.
 *
 * Colours: everything comes from the global styles.css tokens (--blue,
 * --orange ...). Green = money held (advance available), orange = exhausted
 * (fully used), blue = primary/info. Every element uses a single colour
 * (no gradients, no mixed colours).
 */
@Component({
  selector: 'app-advances',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSelectComponent],
  styles: [
    `
      :host {
        display: block;
        --ph-blue: var(--blue);
        --ph-blue-deep: var(--blue-dark);
        --ph-blue-mid: var(--blue-mid);
        --ph-blue-tint: var(--blue-soft);
        --ph-orange: var(--orange);
        --ph-orange-deep: var(--orange-ink);
        --ph-orange-tint: var(--orange-soft);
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
        flex-wrap: wrap;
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
      .hbtn.add {
        background: var(--ph-orange);
        border-color: var(--ph-orange);
      }
      .hbtn.add:hover:not([disabled]) {
        background: var(--ph-orange-deep);
        border-color: var(--ph-orange-deep);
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
      .search {
        position: relative;
        flex: 1 1 240px;
        max-width: 360px;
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
        padding: 9px 11px 9px 32px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: var(--t-paper);
        color: var(--t-ink);
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background 0.15s;
      }
      .search input:hover {
        border-color: var(--ph-blue-mid);
      }
      .search input:focus {
        outline: none;
        background: #fff;
        border-color: var(--ph-blue);
        box-shadow: 0 0 0 3px var(--ph-blue-tint);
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

      /* ---------- stat cards (one colour each) ---------- */
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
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
        overflow-wrap: anywhere;
      }

      /* ---------- analysis panels ---------- */
      .an-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 18px;
        margin-bottom: 18px;
      }
      .card {
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
        margin-bottom: 18px;
      }
      .an-grid .card {
        margin-bottom: 0;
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
        display: block;
        height: 8px;
        background: var(--ph-blue-tint);
        border-radius: 99px;
        overflow: hidden;
      }
      .bar-fill {
        display: block;
        height: 100%;
        background: var(--ph-blue);
        border-radius: 99px;
        transition: width 0.45s ease;
      }
      .bar-fill.ok {
        background: var(--ph-ok);
      }
      .bar-track.ok {
        background: var(--ph-ok-tint);
      }

      /* ---------- tables ---------- */
      .table-wrap {
        max-height: 620px;
        overflow: auto;
        -webkit-overflow-scrolling: touch;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      table.wide {
        min-width: 760px;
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
      .nm {
        font-weight: 600;
        color: var(--t-ink);
      }
      .sid {
        font-family: var(--font-mono);
        font-size: 11.5px;
        color: var(--t-faint);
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
      .mono {
        font-family: var(--font-mono);
        font-variant-numeric: tabular-nums;
      }
      .muted {
        color: var(--t-faint);
      }
      .ok {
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
      }
      .pill.active {
        color: var(--ph-ok-ink);
        background: var(--ph-ok-tint);
      }
      .pill.exhausted {
        color: var(--ph-orange-deep);
        background: var(--ph-orange-tint);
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
        color: var(--ph-ok-ink);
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
        padding: 40px 24px;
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
      .none.good i {
        color: var(--ph-ok);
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

      /* ---------- customer search box inside the modal ---------- */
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
      .cs-brand ::ng-deep .cs-input:disabled {
        background-color: var(--t-paper2);
        color: var(--t-soft);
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
      .cs-brand.bad ::ng-deep .cs-input {
        border-color: var(--ph-orange);
        box-shadow: 0 0 0 3px var(--ph-orange-tint);
      }

      /* ---------- modal ---------- */
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(15, 23, 42, 0.55);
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
        max-width: 540px;
        max-height: 94vh;
        display: flex;
        flex-direction: column;
        background: #fff;
        border-radius: 14px;
        overflow: hidden;
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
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
        background: var(--ph-blue);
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
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .dlg-head .x {
        all: unset;
        cursor: pointer;
        margin-left: auto;
        flex: none;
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
        padding: 20px;
        overflow: auto;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }
      .dlg-body .full {
        grid-column: 1 / -1;
      }
      .dlg-body .fld input,
      .dlg-body .fld select {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: #fff;
        color: var(--t-ink);
        transition:
          border-color 0.15s,
          box-shadow 0.15s;
      }
      .dlg-body .fld input:hover,
      .dlg-body .fld select:hover {
        border-color: var(--ph-blue-mid);
      }
      .dlg-body .fld input:focus,
      .dlg-body .fld select:focus {
        outline: none;
        border-color: var(--ph-blue);
        box-shadow: 0 0 0 3px var(--ph-blue-tint);
      }
      .dlg-body .fld input.bad,
      .dlg-body .fld select.bad {
        border-color: var(--ph-orange);
        box-shadow: 0 0 0 3px var(--ph-orange-tint);
      }
      .msg {
        font-size: 12px;
        color: var(--ph-orange-deep);
      }
      .dlg-foot {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding: 14px 20px;
        background: var(--t-paper);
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
        border-color: var(--ph-blue);
        color: var(--ph-blue);
      }
      .b.go {
        color: #fff;
        background: var(--ph-blue);
      }
      .b.go:hover:not([disabled]) {
        background: var(--ph-blue-deep);
      }
      .b[disabled] {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .b:focus-visible {
        outline: 2px solid var(--ph-blue-deep);
        outline-offset: 2px;
      }

      @media (max-width: 800px) {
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
        .dlg-body {
          grid-template-columns: 1fr;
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
      <span class="ico"><i class="fa-solid fa-piggy-bank"></i></span>
      <div>
        <h2>Advances</h2>
        <p>Record customer advance deposits and see how much is held.</p>
      </div>
      <div class="push">
        <button type="button" class="hbtn" (click)="load()">
          <i class="fa-solid fa-rotate"></i> Refresh
        </button>
        <button
          type="button"
          class="hbtn"
          [disabled]="!viewAdvances.length"
          (click)="exportCsv()"
        >
          <i class="fa-solid fa-file-csv"></i> Export CSV
        </button>
        <button type="button" class="hbtn add" (click)="openModal()">
          <i class="fa-solid fa-circle-plus"></i> Record Advance Deposit
        </button>
      </div>
    </section>

    <!-- ============ FILTERS ============ -->
    <div class="filters">
      <div class="frow">
        <label class="fld search">
          <span>Search customer</span>
          <i class="fa-solid fa-magnifying-glass lens"></i>
          <input
            type="search"
            [(ngModel)]="search"
            (ngModelChange)="refreshView()"
            placeholder="Name, city or advance ID…"
            aria-label="Search customers and advance deposits"
          />
        </label>
        <div class="fld">
          <span>Advance status</span>
          <div class="chips" aria-label="Filter advances by status">
            <button
              type="button"
              class="chip"
              [class.on]="statusFilter === ''"
              (click)="setStatus('')"
            >
              All
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="statusFilter === 'active'"
              (click)="setStatus('active')"
            >
              Active
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="statusFilter === 'exhausted'"
              (click)="setStatus('exhausted')"
            >
              Exhausted
            </button>
          </div>
        </div>
        <div class="chips" *ngIf="search || statusFilter">
          <button type="button" class="btn-clear" (click)="clearFilters()">
            <i class="fa-solid fa-xmark"></i> Clear filters
          </button>
        </div>
      </div>
    </div>

    <!-- ============ STATS ============ -->
    <div class="stats" *ngIf="!loadError && advances.length">
      <div class="stat green">
        <span class="lbl"
          ><i class="fa-solid fa-sack-dollar"></i> Total Held</span
        >
        <span class="val">{{ fmtMoney(stats.totalHeld) }}</span>
        <span class="sub"
          >across {{ stats.count }} customer{{
            stats.count === 1 ? '' : 's'
          }}</span
        >
      </div>
      <div class="stat blue">
        <span class="lbl"
          ><i class="fa-solid fa-users"></i> Customers with Advance</span
        >
        <span class="val">{{ stats.count }}</span>
        <span class="sub">of {{ customerTotal }} customers</span>
      </div>
      <div class="stat blue">
        <span class="lbl"
          ><i class="fa-solid fa-scale-balanced"></i> Average Held</span
        >
        <span class="val">{{ fmtMoney(stats.avg) }}</span>
        <span class="sub"
          >largest {{ fmtMoney(stats.max)
          }}{{ stats.maxName ? ' — ' + stats.maxName : '' }}</span
        >
      </div>
      <div class="stat orange">
        <span class="lbl"><i class="fa-solid fa-ban"></i> Exhausted</span>
        <span class="val">{{ stats.exhausted }}</span>
        <span class="sub"
          >of {{ stats.count }} entr{{ stats.count === 1 ? 'y' : 'ies' }}</span
        >
      </div>
    </div>

    <!-- ============ ANALYSIS ============ -->
    <div class="an-grid" *ngIf="topHeld.length">
      <div class="card">
        <div class="panel-head">
          <h3>Highest Advance Held</h3>
          <span class="hint">share of total held</span>
        </div>
        <div class="panel-body">
          <div class="bar-row" *ngFor="let t of topHeld">
            <div class="bar-top">
              <span class="bar-name">{{ t.name }}</span>
              <span class="bar-val"
                ><b>{{ fmtMoney(t.value) }}</b> · {{ t.pct }}%</span
              >
            </div>
            <div class="bar-track ok">
              <div class="bar-fill ok" [style.width.%]="t.bar"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ============ ADVANCES TABLE ============ -->
    <div class="card">
      <div class="panel-head">
        <h3>Advance Deposits</h3>
        <span class="hint" *ngIf="advances.length"
          >{{ viewAdvances.length }} of {{ advances.length }}</span
        >
      </div>
      <div class="table-wrap" [class.dim]="loading && advances.length">
        <table class="wide">
          <thead>
            <tr>
              <th>
                <button type="button" class="th-btn" (click)="sortBy('id')">
                  Advance ID
                  <i
                    class="fa-solid"
                    [ngClass]="icon('id')"
                    [class.act]="sortKey === 'id'"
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
                    [ngClass]="icon('customer')"
                    [class.act]="sortKey === 'customer'"
                  ></i>
                </button>
              </th>
              <th class="col-hide">
                <button type="button" class="th-btn" (click)="sortBy('date')">
                  Deposited
                  <i
                    class="fa-solid"
                    [ngClass]="icon('date')"
                    [class.act]="sortKey === 'date'"
                  ></i>
                </button>
              </th>
              <th class="right">
                <button type="button" class="th-btn" (click)="sortBy('amount')">
                  Amount
                  <i
                    class="fa-solid"
                    [ngClass]="icon('amount')"
                    [class.act]="sortKey === 'amount'"
                  ></i>
                </button>
              </th>
              <th class="right">
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortBy('remaining')"
                >
                  Remaining
                  <i
                    class="fa-solid"
                    [ngClass]="icon('remaining')"
                    [class.act]="sortKey === 'remaining'"
                  ></i>
                </button>
              </th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr class="row" *ngFor="let x of viewAdvances; trackBy: trackByRow">
              <td>
                <span class="bn">{{ x.advance.displayId }}</span>
              </td>
              <td>
                <div class="nm">{{ x.customerName }}</div>
                <div class="sid" *ngIf="x.customer?.displayId">
                  {{ x.customer!.displayId }}
                </div>
              </td>
              <td class="col-hide">{{ fmtDate(x.advance.date) }}</td>
              <td class="right mono">{{ fmtMoney(x.advance.amount) }}</td>
              <td
                class="right mono"
                [ngClass]="isActive(x.advance) ? 'ok' : 'muted'"
              >
                {{ fmtMoney(x.advance.remainingAdvance) }}
              </td>
              <td>
                <span class="pill active" *ngIf="isActive(x.advance)"
                  >Active</span
                >
                <span class="pill exhausted" *ngIf="!isActive(x.advance)"
                  >Exhausted</span
                >
              </td>
            </tr>

            <!-- loading skeleton -->
            <ng-container *ngIf="loading && !advances.length">
              <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                <td><div class="skel" style="width:70px"></div></td>
                <td><div class="skel" style="width:70%"></div></td>
                <td class="col-hide">
                  <div class="skel" style="width:80px"></div>
                </td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td><div class="skel" style="width:55px"></div></td>
              </tr>
            </ng-container>
          </tbody>
        </table>

        <div class="none err" *ngIf="!loading && loadError">
          <i class="fa-solid fa-triangle-exclamation"></i>
          <h4>{{ loadError }}</h4>
          <button type="button" (click)="load()">Try again</button>
        </div>
        <div class="none" *ngIf="!loading && !loadError && !advances.length">
          <i class="fa-solid fa-piggy-bank"></i>
          <h4>No advance deposits recorded yet</h4>
          <button type="button" (click)="openModal()">
            + Record Advance Deposit
          </button>
        </div>
        <div
          class="none"
          *ngIf="
            !loading && !loadError && advances.length && !viewAdvances.length
          "
        >
          <i class="fa-solid fa-filter-circle-xmark"></i>
          <h4>No advance deposits match these filters</h4>
          <button type="button" (click)="clearFilters()">Clear filters</button>
        </div>
      </div>
      <div class="foot" *ngIf="advances.length">
        <span
          >Showing {{ viewAdvances.length }} of
          {{ advances.length }} entries</span
        >
        <span *ngIf="sortKey"
          >Sorted by {{ label() }} ({{
            sortDir === 'asc' ? 'low → high' : 'high → low'
          }})</span
        >
        <span
          >Total held: <b>{{ fmtMoney(stats.totalHeld) }}</b></span
        >
      </div>
    </div>

    <!-- ============ RECORD ADVANCE MODAL ============ -->
    <div class="backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div
        class="dlg"
        role="dialog"
        aria-modal="true"
        aria-label="Record Advance Deposit"
      >
        <div class="dlg-head">
          <span class="ico"><i class="fa-solid fa-circle-plus"></i></span>
          <h3>Record Advance Deposit</h3>
          <button
            type="button"
            class="x"
            aria-label="Close"
            (click)="closeModal()"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="dlg-body">
          <div class="fld full">
            <span>Customer</span>
            <div class="csw cs-brand" [class.bad]="tried && !form.customerId">
              <i class="fa-solid fa-magnifying-glass lens"></i>
              <app-customer-select
                [(ngModel)]="form.customerId"
                [block]="true"
                placeholder="— Search / select customer —"
              ></app-customer-select>
            </div>
            <div class="msg" *ngIf="tried && !form.customerId">
              Select a customer.
            </div>
          </div>
          <label class="fld">
            <span>Amount Deposited</span>
            <input
              type="number"
              min="0"
              step="any"
              [(ngModel)]="form.amount"
              [class.bad]="tried && !validAmount(form.amount)"
              placeholder="e.g. 50000"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !validAmount(form.amount)">
              Enter an amount above 0.
            </div>
          </label>
          <label class="fld">
            <span>Date</span>
            <input type="date" [(ngModel)]="form.date" />
          </label>
        </div>
        <div class="dlg-foot">
          <button type="button" class="b ghost" (click)="closeModal()">
            Cancel
          </button>
          <button
            type="button"
            class="b go"
            [disabled]="saving"
            (click)="save()"
          >
            {{ saving ? 'Saving…' : 'Save Deposit' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class AdvancesComponent implements OnInit, OnDestroy {
  advances: Advance[] = [];
  customerTotal = 0;
  loading = false;
  loadError = '';
  private loadSub?: Subscription;

  /* ---- view state (client-side search / filter / sort over the loaded data) ---- */
  search = '';
  statusFilter: '' | 'active' | 'exhausted' = '';
  sortKey: AdvanceSort | '' = '';
  sortDir: 'asc' | 'desc' = 'asc';
  viewAdvances: AdvanceRow[] = [];
  topHeld: { name: string; value: number; pct: number; bar: number }[] = [];
  stats = {
    totalHeld: 0,
    count: 0,
    avg: 0,
    max: 0,
    maxName: '',
    exhausted: 0,
  };

  /* ---- Record Advance modal ---- */
  showModal = false;
  saving = false;
  tried = false;
  form: { customerId: string; amount: number | null; date: string } = {
    customerId: '',
    amount: null,
    date: todayIso(),
  };

  fmtDate = fmtDate;
  fmtMoney = fmtMoney;

  constructor(
    private advanceService: AdvanceService,
    private customerService: CustomerService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  ngOnDestroy(): void {
    this.loadSub?.unsubscribe();
  }

  /**
   * Reloads advance deposits and the customer total together, so every figure
   * on the page always matches.
   */
  load(): void {
    this.loading = true;
    this.loadError = '';
    this.loadSub?.unsubscribe();
    this.loadSub = forkJoin({
      advances: this.advanceService.list(),
      customers: this.customerService.list(),
    }).subscribe({
      next: ({ advances, customers }) => {
        const list: Customer[] = Array.isArray(customers.data)
          ? customers.data
          : [];
        this.customerTotal = list.length;
        this.advances = Array.isArray(advances.data) ? advances.data : [];
        this.loading = false;
        this.refreshView();
      },
      error: (err) => {
        this.loading = false;
        this.advances = [];
        this.customerTotal = 0;
        this.loadError =
          err?.error?.message || 'Could not load advances. Please try again.';
        this.refreshView();
      },
    });
  }

  trackByRow(_i: number, x: AdvanceRow): string {
    return x.advance._id;
  }

  isActive(a: Advance): boolean {
    return (Number(a.remainingAdvance) || 0) > 0;
  }

  validAmount(v: number | null): boolean {
    return v !== null && Number(v) > 0;
  }

  private customerName(a: Advance): string {
    return typeof a.customerId === 'string'
      ? '—'
      : a.customerId?.fullName || '—';
  }

  private customerOf(a: Advance): Customer | undefined {
    return typeof a.customerId === 'string' ? undefined : a.customerId;
  }

  /* ---------------------------- search / filter / sort ---------------------------- */

  setStatus(s: '' | 'active' | 'exhausted'): void {
    this.statusFilter = s;
    this.refreshView();
  }

  clearFilters(): void {
    this.search = '';
    this.statusFilter = '';
    this.refreshView();
  }

  /** click a column: ascending -> descending -> back to the default order */
  sortBy(k: AdvanceSort): void {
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

  icon(k: AdvanceSort): string {
    if (this.sortKey !== k) return 'fa-sort';
    return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }

  label(): string {
    return (
      {
        id: 'advance ID',
        customer: 'customer',
        date: 'date',
        amount: 'amount',
        remaining: 'remaining',
      }[this.sortKey as AdvanceSort] || ''
    );
  }

  /** Ranks items by value and works out each one's share and bar width. */
  private rank(
    items: { name: string; value: number }[],
    limit = 5,
  ): { name: string; value: number; pct: number; bar: number }[] {
    const sorted = items
      .filter((i) => i.value > 0)
      .sort((a, b) => b.value - a.value);
    const sum = sorted.reduce((s, i) => s + i.value, 0);
    const max = sorted.length ? sorted[0].value : 0;
    return sorted.slice(0, limit).map((i) => ({
      ...i,
      pct: sum > 0 ? Math.round((i.value / sum) * 100) : 0,
      bar: max > 0 ? Math.max(2, Math.round((i.value / max) * 100)) : 0,
    }));
  }

  /** Rebuilds the visible list and every figure from the loaded data. */
  refreshView(): void {
    const q = this.search.trim().toLowerCase();

    let rows: AdvanceRow[] = this.advances.map((a) => ({
      advance: a,
      customerName: this.customerName(a),
      customer: this.customerOf(a),
    }));

    rows = rows.filter((x) => {
      if (this.statusFilter === 'active' && !this.isActive(x.advance))
        return false;
      if (this.statusFilter === 'exhausted' && this.isActive(x.advance))
        return false;
      return (
        !q ||
        [
          x.customerName,
          x.customer?.city,
          x.customer?.phone,
          x.customer?.displayId,
          x.advance.displayId,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    });

    const k = this.sortKey;
    if (k) {
      const dir = this.sortDir === 'asc' ? 1 : -1;
      rows = [...rows].sort((a, b) => {
        if (k === 'id')
          return (
            String(a.advance.displayId || '').localeCompare(
              String(b.advance.displayId || ''),
              undefined,
              { numeric: true, sensitivity: 'base' },
            ) * dir
          );
        if (k === 'customer')
          return (
            String(a.customerName || '').localeCompare(
              String(b.customerName || ''),
              undefined,
              { sensitivity: 'base' },
            ) * dir
          );
        if (k === 'date')
          return (
            ((Date.parse(a.advance.date) || 0) -
              (Date.parse(b.advance.date) || 0)) *
            dir
          );
        if (k === 'amount')
          return (
            ((Number(a.advance.amount) || 0) -
              (Number(b.advance.amount) || 0)) *
            dir
          );
        return (
          ((Number(a.advance.remainingAdvance) || 0) -
            (Number(b.advance.remainingAdvance) || 0)) *
          dir
        );
      });
    }
    this.viewAdvances = rows;

    /* figures for what is on screen */
    const totalHeld = rows.reduce(
      (s, x) => s + (Number(x.advance.remainingAdvance) || 0),
      0,
    );
    const active = rows.filter((x) => this.isActive(x.advance));
    const biggest = active.length
      ? active.reduce(
          (m, x) =>
            (Number(x.advance.remainingAdvance) || 0) >
            (Number(m.advance.remainingAdvance) || 0)
              ? x
              : m,
          active[0],
        )
      : null;
    this.stats = {
      totalHeld,
      count: active.length,
      avg: active.length ? totalHeld / active.length : 0,
      max: biggest ? Number(biggest.advance.remainingAdvance) || 0 : 0,
      maxName: biggest ? biggest.customerName : '',
      exhausted: rows.length - active.length,
    };

    /* top customers by remaining advance held */
    const byCustomer = new Map<string, number>();
    for (const x of active) {
      byCustomer.set(
        x.customerName,
        (byCustomer.get(x.customerName) || 0) +
          (Number(x.advance.remainingAdvance) || 0),
      );
    }
    this.topHeld = this.rank(
      [...byCustomer.entries()].map(([name, value]) => ({ name, value })),
    );
  }

  /* -------------------- Record advance -------------------- */

  openModal(): void {
    this.tried = false;
    this.form = { customerId: '', amount: null, date: todayIso() };
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  save(): void {
    if (this.saving) return;
    if (!this.form.customerId || !this.validAmount(this.form.amount)) {
      this.tried = true;
      this.toast.error('Select a customer and enter a valid amount.');
      return;
    }
    const amount = Number(this.form.amount);
    this.saving = true;
    this.advanceService
      .create({
        customerId: this.form.customerId,
        amount,
        date: this.form.date,
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.showModal = false;
          this.toast.success('Advance deposit recorded.');
          this.load();
        },
        error: (err) => {
          this.saving = false;
          this.toast.error(
            err?.error?.message || 'Could not save this advance deposit.',
          );
        },
      });
  }

  /* -------------------- export / dialogs -------------------- */

  /** Downloads the advances shown in the table as a CSV file (opens in Excel). */
  exportCsv(): void {
    if (!this.viewAdvances.length) return;
    const rows: (string | number)[][] = [
      ['Advance ID', 'Customer', 'Deposited', 'Amount', 'Remaining', 'Status'],
      ...this.viewAdvances.map((x) => [
        x.advance.displayId || '',
        x.customerName,
        fmtDate(x.advance.date),
        Number(x.advance.amount) || 0,
        Number(x.advance.remainingAdvance) || 0,
        this.isActive(x.advance) ? 'Active' : 'Exhausted',
      ]),
    ];
    const cell = (v: string | number): string => {
      const s = String(v ?? '');
      return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const csv = '\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `advance-deposits-${todayIso()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  closeOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('backdrop')) {
      this.showModal = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.showModal) this.showModal = false;
  }
}
