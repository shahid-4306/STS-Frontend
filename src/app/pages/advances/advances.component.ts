// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { AdvanceService } from '../../services/advance.service';
// // import { CustomerService } from '../../services/customer.service';
// // import { ToastService } from '../../services/toast.service';
// // import { Advance, Customer } from '../../models';
// // import { fmtDate, fmtMoney, todayIso } from '../../shared/format.util';

// // @Component({
// //   selector: 'app-advances',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule],
// //   template: `
// //     <div class="toolbar">
// //       <div class="left">
// //         <input type="text" [(ngModel)]="search" placeholder="Search customer…" style="width:260px;" />
// //       </div>
// //       <button class="btn btn-primary" (click)="openModal()">+ Record Advance Deposit</button>
// //     </div>

// //     <div class="panel">
// //       <div class="panel-body">
// //         <div class="table-wrap">
// //           <table>
// //             <thead>
// //               <tr><th>Advance ID</th><th>Customer</th><th>Deposited</th><th class="right">Amount</th><th class="right">Remaining</th></tr>
// //             </thead>
// //             <tbody>
// //               <tr *ngFor="let a of filtered()">
// //                 <td class="num muted">{{ a.displayId }}</td>
// //                 <td>{{ customerName(a) }}</td>
// //                 <td>{{ fmtDate(a.date) }}</td>
// //                 <td class="right num">{{ fmtMoney(a.amount) }}</td>
// //                 <td class="right num" [style.color]="a.remainingAdvance > 0 ? 'var(--green)' : 'var(--ink-faint)'">
// //                   {{ fmtMoney(a.remainingAdvance) }}
// //                 </td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="!filtered().length">
// //                 <td colspan="5">No advance deposits recorded yet.</td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>

// //     <div class="modal-backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
// //       <div class="modal">
// //         <div class="modal-head">
// //           <h3>Record Advance Deposit</h3>
// //           <button class="modal-close" (click)="showModal = false"><i class="fa-solid fa-xmark"></i></button>
// //         </div>
// //         <div class="modal-body">
// //           <div class="field">
// //             <label>Customer</label>
// //             <select [(ngModel)]="form.customerId">
// //               <option value="" *ngIf="customers.length">— choose —</option>
// //               <option value="" *ngIf="!customers.length" disabled>Add a customer first</option>
// //               <option *ngFor="let c of customers" [value]="c._id">{{ c.fullName }}</option>
// //             </select>
// //           </div>
// //           <div class="field"><label>Amount Deposited</label><input type="number" [(ngModel)]="form.amount" placeholder="e.g. 50000" /></div>
// //           <div class="field"><label>Date</label><input type="date" [(ngModel)]="form.date" /></div>
// //         </div>
// //         <div class="modal-foot">
// //           <button class="btn btn-outline" (click)="showModal = false">Cancel</button>
// //           <button class="btn btn-primary" [disabled]="saving" (click)="save()">Save Deposit</button>
// //         </div>
// //       </div>
// //     </div>
// //   `,
// // })
// // export class AdvancesComponent implements OnInit {
// //   advances: Advance[] = [];
// //   customers: Customer[] = [];
// //   search = '';
// //   showModal = false;
// //   saving = false;
// //   form: { customerId: string; amount: number | null; date: string } = {
// //     customerId: '',
// //     amount: null,
// //     date: todayIso(),
// //   };

// //   fmtDate = fmtDate;
// //   fmtMoney = fmtMoney;

// //   constructor(private advanceService: AdvanceService, private customerService: CustomerService, private toast: ToastService) {}

// //   ngOnInit(): void {
// //     this.load();
// //     this.customerService.list().subscribe((res) => (this.customers = res.data));
// //   }

// //   load(): void {
// //     this.advanceService.list().subscribe((res) => (this.advances = res.data));
// //   }

// //   filtered(): Advance[] {
// //     const q = this.search.toLowerCase();
// //     if (!q) return this.advances;
// //     return this.advances.filter((a) => this.customerName(a).toLowerCase().includes(q));
// //   }

// //   customerName(a: Advance): string {
// //     return typeof a.customerId === 'string' ? '—' : a.customerId?.fullName || '—';
// //   }

// //   openModal(): void {
// //     this.form = { customerId: '', amount: null, date: todayIso() };
// //     this.showModal = true;
// //   }

// //   save(): void {
// //     if (this.saving) return;
// //     if (!this.form.customerId || !this.form.amount || this.form.amount <= 0) {
// //       this.toast.error('Select a customer and enter a valid amount.');
// //       return;
// //     }
// //     this.saving = true;
// //     this.advanceService
// //       .create({ customerId: this.form.customerId, amount: this.form.amount, date: this.form.date })
// //       .subscribe({
// //         next: () => {
// //           this.saving = false;
// //           this.showModal = false;
// //           this.toast.success('Advance deposit recorded.');
// //           this.load();
// //         },
// //         error: () => (this.saving = false),
// //       });
// //   }

// //   closeOnBackdrop(e: MouseEvent): void {
// //     if ((e.target as HTMLElement).classList.contains('modal-backdrop')) this.showModal = false;
// //   }
// // }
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
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdvanceService } from '../../services/advance.service';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { ToastService } from '../../services/toast.service';
import { Advance, Customer } from '../../models';
import { fmtDate, fmtMoney, todayIso } from '../../shared/format.util';

/**
 * Advances page: list of advance deposits and the Record Advance Deposit
 * dialog.
 *
 * Colour scheme: STS logo blue as the main colour (advance money is shown in
 * blue). Every element uses a single colour (no gradients, no mixed-colour
 * parts). Change the --ad-* variables on :host to match the exact logo
 * colours.
 */
@Component({
  selector: 'app-advances',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSelectComponent],
  styles: [
    `
      :host {
        display: block;
        --ad-blue: #1f4e9c;
        --ad-blue-dark: #173b78;
        --ad-blue-soft: #e8eef8;
        --ad-text: #1b2433;
        --ad-muted: #6b7686;
        --ad-line: #e3e7ee;
        --ad-surface: #f4f6f9;
      }

      @keyframes adFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      @keyframes adPop {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .panel {
        animation: adFade 0.35s ease both;
      }

      /* ---------- Toolbar ---------- */
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 14px;
        margin-bottom: 16px;
        background: #fff;
        border: 1px solid var(--ad-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
      }

      /* search bars (toolbar search + customer picker) */
      .ad-search {
        position: relative;
        display: flex;
        align-items: center;
        width: 300px;
        max-width: 100%;
        background: #fff;
        border: 1px solid var(--ad-line);
        border-radius: 10px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .ad-search.block {
        width: 100%;
      }
      .ad-search:hover {
        border-color: var(--ad-blue);
      }
      .ad-search:focus-within {
        border-color: var(--ad-blue);
        box-shadow: 0 0 0 3px var(--ad-blue-soft);
      }
      .ad-search > i {
        position: absolute;
        left: 13px;
        z-index: 2;
        font-size: 13px;
        color: var(--ad-muted);
        pointer-events: none;
        transition: color 0.15s ease;
      }
      .ad-search:focus-within > i {
        color: var(--ad-blue);
      }
      .ad-search app-customer-select {
        display: block;
        flex: 1;
        width: 100%;
      }
      .ad-search ::ng-deep input {
        width: 100%;
        padding: 10px 12px 10px 36px;
        font-size: 13.5px;
        color: var(--ad-text);
        background: transparent;
        border: 0 !important;
        border-radius: 10px;
        box-shadow: none !important;
        outline: none;
      }
      .ad-search ::ng-deep input::placeholder {
        color: var(--ad-muted);
      }

      /* ---------- Buttons ---------- */
      .ad-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 9px 16px;
        font-size: 13px;
        font-weight: 600;
        color: #fff;
        background: var(--ad-blue);
        border: 1px solid var(--ad-blue);
        border-radius: 8px;
        cursor: pointer;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          transform 0.15s ease,
          box-shadow 0.15s ease;
      }
      .ad-btn:hover:not([disabled]) {
        background: var(--ad-blue-dark);
        border-color: var(--ad-blue-dark);
        transform: translateY(-1px);
        box-shadow: 0 6px 14px rgba(23, 59, 120, 0.2);
      }
      .ad-btn[disabled] {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .ad-btn.outline {
        color: var(--ad-blue);
        background: #fff;
      }
      .ad-btn.outline:hover:not([disabled]) {
        color: #fff;
        background: var(--ad-blue);
        border-color: var(--ad-blue);
        box-shadow: none;
      }

      /* ---------- Panel & table ---------- */
      .panel {
        margin-bottom: 18px;
        background: #fff;
        border: 1px solid var(--ad-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
        overflow: hidden;
      }
      .table-wrap {
        overflow-x: auto;
      }
      table.ad {
        width: 100%;
        border-collapse: collapse;
        color: var(--ad-text);
      }
      table.ad thead th {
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
        background: var(--ad-blue);
        border: 0;
      }
      table.ad .right {
        text-align: right;
      }
      table.ad tbody td {
        padding: 11px 12px;
        font-size: 13.5px;
        vertical-align: middle;
        border-bottom: 1px solid var(--ad-line);
        transition: background 0.15s ease;
      }
      table.ad tbody tr:hover td {
        background: var(--ad-blue-soft);
      }
      table.ad tbody tr:last-child td {
        border-bottom: 0;
      }
      .num {
        font-variant-numeric: tabular-nums;
      }
      .muted {
        color: var(--ad-muted);
      }
      .adv {
        font-weight: 700;
        color: var(--ad-blue);
      }
      table.ad tbody tr.empty-row td {
        padding: 30px 12px;
        text-align: center;
        color: var(--ad-muted);
      }
      table.ad tbody tr.empty-row:hover td {
        background: transparent;
      }

      /* ---------- Modal ---------- */
      .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(15, 23, 42, 0.55);
        animation: adFade 0.2s ease both;
      }
      .modal {
        width: 100%;
        max-width: 480px;
        max-height: 92vh;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: #fff;
        border-radius: 14px;
        box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
        animation: adPop 0.25s ease both;
      }
      .modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 20px;
        background: var(--ad-blue);
      }
      .modal-head h3 {
        margin: 0;
        font-family: var(--font-display);
        font-size: 17px;
        font-weight: 700;
        color: #fff;
      }
      .modal-close {
        width: 32px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 15px;
        color: #fff;
        background: transparent;
        border: 0;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .modal-close:hover {
        background: var(--ad-blue-dark);
      }
      .modal-body {
        padding: 20px;
        overflow-y: auto;
      }
      .field {
        margin-bottom: 16px;
      }
      .field:last-child {
        margin-bottom: 0;
      }
      .field label {
        display: block;
        margin-bottom: 6px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.3px;
        text-transform: uppercase;
        color: var(--ad-muted);
      }
      .field input {
        width: 100%;
        padding: 10px 12px;
        font-size: 14px;
        color: var(--ad-text);
        background: #fff;
        border: 1px solid var(--ad-line);
        border-radius: 8px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .field input:hover {
        border-color: var(--ad-blue);
      }
      .field input:focus {
        outline: none;
        border-color: var(--ad-blue);
        box-shadow: 0 0 0 3px var(--ad-blue-soft);
      }
      .modal-foot {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding: 14px 20px;
        background: var(--ad-surface);
        border-top: 1px solid var(--ad-line);
      }

      @media (max-width: 640px) {
        .toolbar > *,
        .ad-search {
          width: 100%;
        }
        .modal-foot .ad-btn {
          flex: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .panel,
        .modal-backdrop,
        .modal {
          animation: none;
        }
        .ad-btn {
          transition: none;
        }
      }
    `,
  ],
  template: `
    <div class="toolbar">
      <div class="left">
        <div class="ad-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            [(ngModel)]="search"
            placeholder="Search customer…"
          />
        </div>
      </div>
      <button class="ad-btn" (click)="openModal()">
        <i class="fa-solid fa-circle-plus"></i> Record Advance Deposit
      </button>
    </div>

    <div class="panel">
      <div class="panel-body">
        <div class="table-wrap">
          <table class="ad">
            <thead>
              <tr>
                <th>Advance ID</th>
                <th>Customer</th>
                <th>Deposited</th>
                <th class="right">Amount</th>
                <th class="right">Remaining</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of filtered(); trackBy: trackById">
                <td class="num muted">{{ a.displayId }}</td>
                <td>{{ customerName(a) }}</td>
                <td>{{ fmtDate(a.date) }}</td>
                <td class="right num">{{ fmtMoney(a.amount) }}</td>
                <td
                  class="right num"
                  [class.adv]="a.remainingAdvance > 0"
                  [class.muted]="!(a.remainingAdvance > 0)"
                >
                  {{ fmtMoney(a.remainingAdvance) }}
                </td>
              </tr>
              <tr class="empty-row" *ngIf="!filtered().length">
                <td colspan="5">No advance deposits recorded yet.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div
      class="modal-backdrop"
      *ngIf="showModal"
      (click)="closeOnBackdrop($event)"
    >
      <div class="modal">
        <div class="modal-head">
          <h3>Record Advance Deposit</h3>
          <button class="modal-close" (click)="showModal = false">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="field">
            <label>Customer</label>
            <div class="ad-search block">
              <i class="fa-solid fa-magnifying-glass"></i>
              <app-customer-select
                [(ngModel)]="form.customerId"
                [block]="true"
                placeholder="— Search / select customer —"
              ></app-customer-select>
            </div>
          </div>
          <div class="field">
            <label>Amount Deposited</label
            ><input
              type="number"
              [(ngModel)]="form.amount"
              placeholder="e.g. 50000"
            />
          </div>
          <div class="field">
            <label>Date</label><input type="date" [(ngModel)]="form.date" />
          </div>
        </div>
        <div class="modal-foot">
          <button class="ad-btn outline" (click)="showModal = false">
            Cancel
          </button>
          <button class="ad-btn" [disabled]="saving" (click)="save()">
            Save Deposit
          </button>
        </div>
      </div>
    </div>
  `,
})
export class AdvancesComponent implements OnInit {
  advances: Advance[] = [];
  customers: Customer[] = [];
  search = '';
  showModal = false;
  saving = false;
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
    this.customerService.all().subscribe((res) => (this.customers = res.data));
  }

  load(): void {
    this.advanceService.list().subscribe((res) => (this.advances = res.data));
  }

  trackById(_i: number, a: { _id: string }): string {
    return a._id;
  }

  filtered(): Advance[] {
    const q = this.search.toLowerCase();
    if (!q) return this.advances;
    return this.advances.filter((a) =>
      this.customerName(a).toLowerCase().includes(q),
    );
  }

  customerName(a: Advance): string {
    return typeof a.customerId === 'string'
      ? '—'
      : a.customerId?.fullName || '—';
  }

  openModal(): void {
    this.form = { customerId: '', amount: null, date: todayIso() };
    this.showModal = true;
  }

  save(): void {
    if (this.saving) return;
    if (!this.form.customerId || !this.form.amount || this.form.amount <= 0) {
      this.toast.error('Select a customer and enter a valid amount.');
      return;
    }
    this.saving = true;
    this.advanceService
      .create({
        customerId: this.form.customerId,
        amount: this.form.amount,
        date: this.form.date,
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.showModal = false;
          this.toast.success('Advance deposit recorded.');
          this.load();
        },
        error: () => (this.saving = false),
      });
  }

  closeOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
      this.showModal = false;
  }
}
