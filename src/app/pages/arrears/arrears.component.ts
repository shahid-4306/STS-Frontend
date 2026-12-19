// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { CustomerService } from '../../services/customer.service';
// import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// import { BillService } from '../../services/bill.service';
// import { PaymentService } from '../../services/payment.service';
// import { ArrearsService } from '../../services/arrears.service';
// import { ToastService } from '../../services/toast.service';
// import { Customer, Bill, Arrears } from '../../models';
// import { fmtDate, fmtMoney, todayIso } from '../../shared/format.util';

// function newRequestId(): string {
//   const c: any = (globalThis as any).crypto;
//   if (c && typeof c.randomUUID === 'function') return c.randomUUID();
//   return (
//     'req-' +
//     Date.now().toString(36) +
//     '-' +
//     Math.random().toString(36).slice(2, 10)
//   );
// }

// interface Owing {
//   customer: Customer;
//   due: number;
// }

// @Component({
//   selector: 'app-arrears',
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
//       <button class="btn btn-primary" (click)="openAddModal()">
//         <i class="fa-solid fa-circle-plus"></i>&nbsp;Add Arrears
//       </button>
//     </div>

//     <div
//       class="kpi-grid"
//       style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr));"
//     >
//       <div class="kpi warn">
//         <div class="lbl">Total Outstanding</div>
//         <div class="val">{{ fmtMoney(totalDue()) }}</div>
//         <div class="sub">across {{ owing.length }} customer(s)</div>
//       </div>
//       <div class="kpi">
//         <div class="lbl">Manually Recorded Arrears</div>
//         <div class="val">{{ fmtMoney(totalManualArrears()) }}</div>
//         <div class="sub">not yet folded into a bill</div>
//       </div>
//     </div>

//     <div class="panel">
//       <div class="panel-head"><h3>Customers with Outstanding Balance</h3></div>
//       <div class="panel-body">
//         <div class="table-wrap">
//           <table>
//             <thead>
//               <tr>
//                 <th>Customer</th>
//                 <th>City</th>
//                 <th>Phone</th>
//                 <th class="right">Outstanding</th>
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr *ngFor="let x of filteredOwing(); trackBy: trackByOwing">
//                 <td>
//                   <strong>{{ x.customer.fullName }}</strong>
//                 </td>
//                 <td>{{ x.customer.city }}</td>
//                 <td class="num">{{ x.customer.phone }}</td>
//                 <td
//                   class="right num"
//                   style="color:var(--rust);font-weight:600;"
//                 >
//                   {{ fmtMoney(x.due) }}
//                 </td>
//                 <td>
//                   <button
//                     class="btn btn-sm btn-dark"
//                     (click)="openCollect(x.customer)"
//                   >
//                     Collect Payment
//                   </button>
//                 </td>
//               </tr>
//               <tr class="empty-row" *ngIf="!filteredOwing().length">
//                 <td colspan="5">
//                   <i
//                     class="fa-solid fa-circle-check"
//                     style="color:var(--green);margin-right:6px;"
//                   ></i>
//                   No outstanding balances — all customers are settled.
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>

//     <div class="panel">
//       <div class="panel-head">
//         <h3>Manually Recorded Arrears</h3>
//       </div>
//       <div class="panel-body">
//         <div class="table-wrap">
//           <table>
//             <thead>
//               <tr>
//                 <th>Arrears ID</th>
//                 <th>Customer</th>
//                 <th>Date</th>
//                 <th class="right">Amount</th>
//                 <th class="right">Remaining</th>
//                 <th>Remarks</th>
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr *ngFor="let a of filteredEntries(); trackBy: trackById">
//                 <td class="num muted">{{ a.displayId }}</td>
//                 <td>{{ customerName(a) }}</td>
//                 <td>{{ fmtDate(a.date) }}</td>
//                 <td class="right num">{{ fmtMoney(a.amount) }}</td>
//                 <td
//                   class="right num"
//                   [style.color]="
//                     a.remainingArrears > 0 ? 'var(--rust)' : 'var(--ink-faint)'
//                   "
//                 >
//                   {{ fmtMoney(a.remainingArrears) }}
//                 </td>
//                 <td class="muted">{{ a.remarks || '—' }}</td>
//                 <td>
//                   <div class="row-actions">
//                     <button
//                       class="icon-btn"
//                       title="Edit"
//                       (click)="openEditModal(a)"
//                     >
//                       <i class="fa-solid fa-pen"></i>
//                     </button>
//                     <button
//                       class="icon-btn danger"
//                       title="Delete"
//                       (click)="deleteEntry(a)"
//                     >
//                       <i class="fa-solid fa-trash"></i>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//               <tr class="empty-row" *ngIf="!filteredEntries().length">
//                 <td colspan="7">No arrears entries recorded yet.</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>

//     <!-- ADD / EDIT ARREARS MODAL -->
//     <div
//       class="modal-backdrop"
//       *ngIf="showEntryModal"
//       (click)="closeOnBackdrop($event)"
//     >
//       <div class="modal">
//         <div class="modal-head">
//           <h3>{{ editingEntry ? 'Edit Arrears Entry' : 'Add Arrears' }}</h3>
//           <button class="modal-close" (click)="showEntryModal = false">
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="modal-body">
//           <div class="field">
//             <label>Customer</label>
//             <app-customer-select
//               [(ngModel)]="entryForm.customerId"
//               [disabled]="!!editingEntry"
//               [block]="true"
//               placeholder="— Search / select customer —"
//             ></app-customer-select>
//           </div>
//           <div class="field">
//             <label>Arrears Amount</label
//             ><input
//               type="number"
//               min="0"
//               [(ngModel)]="entryForm.amount"
//               placeholder="e.g. 15000"
//             />
//           </div>
//           <div class="field">
//             <label>Date</label
//             ><input type="date" [(ngModel)]="entryForm.date" />
//           </div>
//           <div class="field">
//             <label>Remarks</label
//             ><input
//               [(ngModel)]="entryForm.remarks"
//               placeholder="Optional — reason / reference"
//             />
//           </div>
//         </div>
//         <div class="modal-foot">
//           <button class="btn btn-outline" (click)="showEntryModal = false">
//             Cancel
//           </button>
//           <button
//             class="btn btn-primary"
//             [disabled]="savingEntry"
//             (click)="saveEntry()"
//           >
//             {{
//               savingEntry
//                 ? 'Saving…'
//                 : editingEntry
//                   ? 'Save Changes'
//                   : 'Save Arrears'
//             }}
//           </button>
//         </div>
//       </div>
//     </div>

//     <!-- COLLECT PAYMENT MODAL -->
//     <div
//       class="modal-backdrop"
//       *ngIf="showModal"
//       (click)="closeOnBackdrop($event)"
//     >
//       <div class="modal">
//         <div class="modal-head">
//           <h3>Collect Payment — {{ activeCustomer?.fullName }}</h3>
//           <button class="modal-close" (click)="showModal = false">
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="modal-body">
//           <div class="field">
//             <label>Select Unpaid Bill</label>
//             <select [(ngModel)]="form.billId">
//               <option *ngFor="let b of unpaidBills" [value]="b._id">
//                 {{ b.displayId }} — Due {{ fmtMoney(b.remainingBalance) }} ({{
//                   fmtDate(b.date)
//                 }})
//               </option>
//             </select>
//           </div>
//           <div class="field">
//             <label>Amount Received</label
//             ><input type="number" [(ngModel)]="form.amount" />
//           </div>
//           <div class="field">
//             <label>Payment Method</label>
//             <select [(ngModel)]="form.method">
//               <option>Bank Transfer</option>
//               <option>Cash</option>
//               <option>Cheque</option>
//               <option>Online</option>
//             </select>
//           </div>
//           <div class="field">
//             <label>Remarks</label
//             ><input [(ngModel)]="form.remarks" placeholder="Optional" />
//           </div>
//         </div>
//         <div class="modal-foot">
//           <button class="btn btn-outline" (click)="showModal = false">
//             Cancel
//           </button>
//           <button class="btn btn-primary" [disabled]="saving" (click)="save()">
//             {{ saving ? 'Saving…' : 'Record Payment' }}
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class ArrearsComponent implements OnInit {
//   owing: Owing[] = [];
//   entries: Arrears[] = [];
//   customers: Customer[] = [];
//   search = '';

//   showModal = false;
//   saving = false;
//   /** Idempotency key for the open Collect Payment dialog: re-sending it can never record the payment twice. */
//   private collectRequestId = '';
//   activeCustomer: Customer | null = null;
//   unpaidBills: Bill[] = [];
//   form: {
//     billId: string;
//     amount: number | null;
//     method: string;
//     remarks: string;
//   } = {
//     billId: '',
//     amount: null,
//     method: 'Bank Transfer',
//     remarks: '',
//   };

//   showEntryModal = false;
//   savingEntry = false;
//   editingEntry: Arrears | null = null;
//   entryForm: {
//     customerId: string;
//     amount: number | null;
//     date: string;
//     remarks: string;
//   } = {
//     customerId: '',
//     amount: null,
//     date: todayIso(),
//     remarks: '',
//   };

//   fmtDate = fmtDate;
//   fmtMoney = fmtMoney;

//   constructor(
//     private customerService: CustomerService,
//     private billService: BillService,
//     private paymentService: PaymentService,
//     private arrearsService: ArrearsService,
//     private toast: ToastService,
//   ) {}

//   ngOnInit(): void {
//     this.load();
//   }

//   /** Reloads outstanding balances and manually-recorded arrears together, so the two stay in sync. */
//   load(): void {
//     this.customerService.list().subscribe((res) => {
//       this.customers = res.data;
//       this.owing = res.data
//         .filter((c) => (c.outstanding || 0) > 0)
//         .map((c) => ({ customer: c, due: c.outstanding || 0 }));
//       this.owing.sort((a, b) => b.due - a.due);
//     });
//     this.arrearsService.list().subscribe((res) => (this.entries = res.data));
//   }

//   trackById(_i: number, a: { _id: string }): string {
//     return a._id;
//   }

//   trackByOwing(_i: number, x: Owing): string {
//     return x.customer._id;
//   }

//   filteredOwing(): Owing[] {
//     const q = this.search.toLowerCase();
//     if (!q) return this.owing;
//     return this.owing.filter((x) =>
//       x.customer.fullName.toLowerCase().includes(q),
//     );
//   }

//   filteredEntries(): Arrears[] {
//     const q = this.search.toLowerCase();
//     if (!q) return this.entries;
//     return this.entries.filter((a) =>
//       this.customerName(a).toLowerCase().includes(q),
//     );
//   }

//   totalDue(): number {
//     return this.owing.reduce((s, x) => s + x.due, 0);
//   }

//   totalManualArrears(): number {
//     return this.entries.reduce((s, a) => s + (a.remainingArrears || 0), 0);
//   }

//   customerName(a: Arrears): string {
//     return typeof a.customerId === 'string'
//       ? '—'
//       : a.customerId?.fullName || '—';
//   }

//   /* -------------------- Manual arrears CRUD -------------------- */

//   openAddModal(): void {
//     this.editingEntry = null;
//     this.entryForm = {
//       customerId: '',
//       amount: null,
//       date: todayIso(),
//       remarks: '',
//     };
//     this.showEntryModal = true;
//   }

//   openEditModal(entry: Arrears): void {
//     this.editingEntry = entry;
//     this.entryForm = {
//       customerId:
//         typeof entry.customerId === 'string'
//           ? entry.customerId
//           : entry.customerId._id,
//       amount: entry.amount,
//       date: (entry.date || '').slice(0, 10) || todayIso(),
//       remarks: entry.remarks || '',
//     };
//     this.showEntryModal = true;
//   }

//   saveEntry(): void {
//     if (
//       !this.entryForm.customerId ||
//       !this.entryForm.amount ||
//       this.entryForm.amount <= 0
//     ) {
//       this.toast.error('Select a customer and enter a valid arrears amount.');
//       return;
//     }
//     this.savingEntry = true;
//     const request = this.editingEntry
//       ? this.arrearsService.update(this.editingEntry._id, {
//           amount: this.entryForm.amount,
//           date: this.entryForm.date,
//           remarks: this.entryForm.remarks,
//         })
//       : this.arrearsService.create({
//           customerId: this.entryForm.customerId,
//           amount: this.entryForm.amount,
//           date: this.entryForm.date,
//           remarks: this.entryForm.remarks,
//         });

//     request.subscribe({
//       next: () => {
//         this.savingEntry = false;
//         this.showEntryModal = false;
//         this.toast.success(
//           this.editingEntry
//             ? 'Arrears entry updated.'
//             : 'Arrears recorded for customer.',
//         );
//         this.load();
//       },
//       error: (err) => {
//         this.savingEntry = false;
//         this.toast.error(
//           err?.error?.message || 'Could not save this arrears entry.',
//         );
//       },
//     });
//   }

//   deleteEntry(entry: Arrears): void {
//     if (
//       !confirm(
//         `Delete arrears entry ${entry.displayId}? This cannot be undone.`,
//       )
//     )
//       return;
//     this.arrearsService.delete(entry._id).subscribe({
//       next: () => {
//         this.toast.success('Arrears entry deleted.');
//         this.load();
//       },
//       error: (err) =>
//         this.toast.error(
//           err?.error?.message || 'Could not delete this arrears entry.',
//         ),
//     });
//   }

//   /* -------------------- Collect payment against outstanding bills -------------------- */

//   openCollect(customer: Customer): void {
//     this.activeCustomer = customer;
//     this.collectRequestId = newRequestId();
//     this.form = {
//       billId: '',
//       amount: null,
//       method: 'Bank Transfer',
//       remarks: '',
//     };
//     this.billService
//       .list({ customerId: customer._id, status: 'due' })
//       .subscribe((res) => {
//         this.billService
//           .list({ customerId: customer._id, status: 'partial' })
//           .subscribe((res2) => {
//             this.unpaidBills = [...res.data, ...res2.data].sort(
//               (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
//             );
//             if (this.unpaidBills.length)
//               this.form.billId = this.unpaidBills[0]._id;
//             this.showModal = true;
//           });
//       });
//   }

//   save(): void {
//     if (this.saving) return;
//     if (!this.form.billId || !this.form.amount || this.form.amount <= 0) {
//       this.toast.error('Enter a valid amount.');
//       return;
//     }
//     const bill = this.unpaidBills.find((b) => b._id === this.form.billId);
//     if (bill && this.form.amount > Number(bill.remainingBalance)) {
//       this.toast.error(
//         `Amount cannot exceed the ${fmtMoney(bill.remainingBalance)} still due on ${bill.displayId}.`,
//       );
//       return;
//     }
//     this.saving = true;
//     this.paymentService
//       .collect({
//         billId: this.form.billId,
//         amount: this.form.amount,
//         method: this.form.method,
//         remarks: this.form.remarks,
//         requestId: this.collectRequestId,
//       })
//       .subscribe({
//         next: () => {
//           this.saving = false;
//           this.showModal = false;
//           this.toast.success('Payment recorded.');
//           this.load();
//         },
//         error: () => (this.saving = false),
//       });
//   }

//   closeOnBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
//       this.showModal = false;
//       this.showEntryModal = false;
//     }
//   }
// }
// STS Frontend - Arrears. Replace the WHOLE file with this content (Ctrl+A, then paste).
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription, forkJoin } from 'rxjs';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { BillService } from '../../services/bill.service';
import { PaymentService } from '../../services/payment.service';
import { ArrearsService } from '../../services/arrears.service';
import { ToastService } from '../../services/toast.service';
import { Customer, Bill, Arrears } from '../../models';
import { fmtDate, fmtMoney, todayIso } from '../../shared/format.util';

function newRequestId(): string {
  const c: any = (globalThis as any).crypto;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  return (
    'req-' +
    Date.now().toString(36) +
    '-' +
    Math.random().toString(36).slice(2, 10)
  );
}

interface Owing {
  customer: Customer;
  due: number;
}
interface TopRow {
  name: string;
  value: number;
  pct: number;
  bar: number;
  customer?: Customer;
}
type OwingSort = 'name' | 'city' | 'due';
type EntrySort = 'id' | 'date' | 'amount' | 'remaining';
type EntryStatus = '' | 'open' | 'settled';

/**
 * Arrears
 *  - customers who owe money (from their bills + recorded arrears) with a
 *    one-click "Collect Payment" against their oldest unpaid bills
 *  - manually recorded arrears (add / edit / delete)
 *  - live analysis of what is on screen: total outstanding, customers owing,
 *    average / largest balance, top customers.
 *
 * Colours: everything comes from the global styles.css tokens (--blue,
 * --orange ...). Orange = money still owed, green = settled (the one extra
 * colour). Every element uses a single colour (no gradients, no mixed colours).
 */
@Component({
  selector: 'app-arrears',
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
      .bar-fill.warn {
        background: var(--ph-orange);
      }
      .bar-track.warn {
        background: var(--ph-orange-tint);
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
        min-width: 820px;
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
      tbody tr.row.busy {
        opacity: 0.55;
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
      a.tel {
        color: var(--ph-blue);
        font-family: var(--font-mono);
        font-size: 13px;
        text-decoration: none;
      }
      a.tel:hover {
        text-decoration: underline;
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
      .due {
        color: var(--ph-orange-deep);
        font-weight: 700;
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
      .pill.open {
        color: var(--ph-orange-deep);
        background: var(--ph-orange-tint);
      }
      .pill.settled {
        color: var(--ph-ok-ink);
        background: var(--ph-ok-tint);
      }
      .cbtn {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 7px 13px;
        border-radius: 8px;
        font-size: 12.5px;
        font-weight: 700;
        white-space: nowrap;
        color: #fff;
        background: var(--ph-blue);
        transition:
          background 0.15s,
          transform 0.15s;
      }
      .cbtn:hover {
        background: var(--ph-blue-deep);
        transform: translateY(-1px);
      }
      .cbtn:focus-visible {
        outline: 2px solid var(--ph-blue-deep);
        outline-offset: 2px;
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
        color: var(--ph-blue);
        background: var(--ph-blue-tint);
        transition: all 0.15s;
      }
      .ibtn:hover:not([disabled]) {
        background: var(--ph-blue);
        color: #fff;
      }
      .ibtn.del {
        color: var(--ph-orange-deep);
        background: var(--ph-orange-tint);
      }
      .ibtn.del:hover:not([disabled]) {
        background: var(--ph-orange-deep);
        color: #fff;
      }
      .ibtn[disabled] {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .ibtn:focus-visible {
        outline: 2px solid var(--ph-blue);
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
      .foot b {
        font-family: var(--font-mono);
        color: var(--ph-orange-deep);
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

      /* ---------- customer search box inside the modals ---------- */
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

      /* ---------- modals ---------- */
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
      .dlg-body .fld .label-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .link-btn {
        all: unset;
        cursor: pointer;
        font-size: 12px;
        font-weight: 700;
        color: var(--ph-blue);
        text-transform: none;
        letter-spacing: 0;
      }
      .link-btn:hover {
        text-decoration: underline;
      }
      .msg {
        font-size: 12px;
        color: var(--ph-orange-deep);
      }
      .note {
        padding: 10px 12px;
        font-size: 12.5px;
        color: var(--t-soft);
        background: var(--t-paper);
        border: 1px solid var(--t-line-soft);
        border-radius: 9px;
      }
      .note.warn {
        color: var(--ph-orange-deep);
        background: var(--ph-orange-tint);
        border-color: var(--t-line);
      }
      .sum {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .sum > div {
        padding: 10px 12px;
        background: var(--t-paper);
        border: 1px solid var(--t-line-soft);
        border-radius: 9px;
      }
      .sum span {
        display: block;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.4px;
        text-transform: uppercase;
        color: var(--t-faint);
      }
      .sum b {
        display: block;
        margin-top: 2px;
        font-family: var(--font-mono);
        font-size: 15px;
        color: var(--t-ink);
      }
      .sum b.due {
        color: var(--ph-orange-deep);
      }
      .after {
        font-size: 12.5px;
        color: var(--t-soft);
      }
      .after b {
        font-family: var(--font-mono);
        color: var(--ph-ok-ink);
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
        .sum {
          grid-template-columns: 1fr;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .skel {
          animation: none;
        }
        .stat,
        .hbtn,
        .cbtn,
        .bar-fill {
          transition: none;
        }
      }
    `,
  ],
  template: `
    <!-- ============ HEADER ============ -->
    <section class="head">
      <span class="ico"><i class="fa-solid fa-file-invoice-dollar"></i></span>
      <div>
        <h2>Arrears</h2>
        <p>See who owes money, collect payments and record manual arrears.</p>
      </div>
      <div class="push">
        <button type="button" class="hbtn" (click)="load()">
          <i class="fa-solid fa-rotate"></i> Refresh
        </button>
        <button
          type="button"
          class="hbtn"
          [disabled]="!viewOwing.length"
          (click)="exportCsv()"
        >
          <i class="fa-solid fa-file-csv"></i> Export CSV
        </button>
        <button type="button" class="hbtn add" (click)="openAddModal()">
          <i class="fa-solid fa-circle-plus"></i> Add Arrears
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
            placeholder="Name, city, phone or arrears ID…"
            aria-label="Search customers and arrears"
          />
        </label>
        <div class="fld">
          <span>Manual arrears status</span>
          <div class="chips" aria-label="Filter manual arrears by status">
            <button
              type="button"
              class="chip"
              [class.on]="entryStatus === ''"
              (click)="setStatus('')"
            >
              All
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="entryStatus === 'open'"
              (click)="setStatus('open')"
            >
              Open
            </button>
            <button
              type="button"
              class="chip"
              [class.on]="entryStatus === 'settled'"
              (click)="setStatus('settled')"
            >
              Settled
            </button>
          </div>
        </div>
        <div class="chips" *ngIf="search || entryStatus">
          <button type="button" class="btn-clear" (click)="clearFilters()">
            <i class="fa-solid fa-xmark"></i> Clear filters
          </button>
        </div>
      </div>
    </div>

    <!-- ============ STATS ============ -->
    <div class="stats" *ngIf="!loadError && (owing.length || entries.length)">
      <div class="stat orange">
        <span class="lbl"
          ><i class="fa-solid fa-sack-dollar"></i> Total Outstanding</span
        >
        <span class="val">{{ fmtMoney(stats.total) }}</span>
        <span class="sub"
          >across {{ stats.count }} customer{{
            stats.count === 1 ? '' : 's'
          }}</span
        >
      </div>
      <div class="stat blue">
        <span class="lbl"
          ><i class="fa-solid fa-users"></i> Customers Owing</span
        >
        <span class="val">{{ stats.count }}</span>
        <span class="sub">of {{ customerTotal }} customers</span>
      </div>
      <div class="stat blue">
        <span class="lbl"
          ><i class="fa-solid fa-scale-balanced"></i> Average Balance</span
        >
        <span class="val">{{ fmtMoney(stats.avg) }}</span>
        <span class="sub"
          >largest {{ fmtMoney(stats.max)
          }}{{ stats.maxName ? ' — ' + stats.maxName : '' }}</span
        >
      </div>
      <div class="stat blue">
        <span class="lbl"
          ><i class="fa-solid fa-pen-to-square"></i> Manual Arrears Left</span
        >
        <span class="val">{{ fmtMoney(stats.manualRemaining) }}</span>
        <span class="sub"
          >{{ stats.manualOpen }} open of {{ stats.manualCount }} entr{{
            stats.manualCount === 1 ? 'y' : 'ies'
          }}</span
        >
      </div>
    </div>

    <!-- ============ ANALYSIS ============ -->
    <div class="an-grid" *ngIf="topOwing.length || topManual.length">
      <div class="card" *ngIf="topOwing.length">
        <div class="panel-head">
          <h3>Highest Outstanding</h3>
          <span class="hint">click a customer to collect</span>
        </div>
        <div class="panel-body">
          <button
            type="button"
            class="bar-row"
            *ngFor="let t of topOwing"
            (click)="openCollect(t.customer!)"
          >
            <span class="bar-top">
              <span class="bar-name">{{ t.name }}</span>
              <span class="bar-val"
                ><b>{{ fmtMoney(t.value) }}</b> · {{ t.pct }}%</span
              >
            </span>
            <span class="bar-track warn"
              ><span class="bar-fill warn" [style.width.%]="t.bar"></span
            ></span>
          </button>
        </div>
      </div>
      <div class="card" *ngIf="topManual.length">
        <div class="panel-head">
          <h3>Open Manual Arrears</h3>
          <span class="hint">remaining per customer</span>
        </div>
        <div class="panel-body">
          <div class="bar-row" *ngFor="let t of topManual">
            <div class="bar-top">
              <span class="bar-name">{{ t.name }}</span>
              <span class="bar-val"
                ><b>{{ fmtMoney(t.value) }}</b> · {{ t.pct }}%</span
              >
            </div>
            <div class="bar-track">
              <div class="bar-fill" [style.width.%]="t.bar"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ============ CUSTOMERS WITH OUTSTANDING BALANCE ============ -->
    <div class="card">
      <div class="panel-head">
        <h3>Customers with Outstanding Balance</h3>
        <span class="hint" *ngIf="owing.length"
          >{{ viewOwing.length }} of {{ owing.length }}</span
        >
      </div>
      <div class="table-wrap" [class.dim]="loading && owing.length">
        <table>
          <thead>
            <tr>
              <th>
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortOwing('name')"
                >
                  Customer
                  <i
                    class="fa-solid"
                    [ngClass]="owingIcon('name')"
                    [class.act]="owingKey === 'name'"
                  ></i>
                </button>
              </th>
              <th class="col-hide">
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortOwing('city')"
                >
                  City
                  <i
                    class="fa-solid"
                    [ngClass]="owingIcon('city')"
                    [class.act]="owingKey === 'city'"
                  ></i>
                </button>
              </th>
              <th class="col-hide">Phone</th>
              <th class="right">
                <button type="button" class="th-btn" (click)="sortOwing('due')">
                  Outstanding
                  <i
                    class="fa-solid"
                    [ngClass]="owingIcon('due')"
                    [class.act]="owingKey === 'due'"
                  ></i>
                </button>
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr class="row" *ngFor="let x of viewOwing; trackBy: trackByOwing">
              <td>
                <div class="nm">{{ x.customer.fullName }}</div>
                <div class="sid" *ngIf="x.customer.displayId">
                  {{ x.customer.displayId }}
                </div>
              </td>
              <td class="col-hide">{{ x.customer.city || '—' }}</td>
              <td class="col-hide">
                <a
                  class="tel"
                  *ngIf="x.customer.phone"
                  [href]="'tel:' + x.customer.phone"
                  >{{ x.customer.phone }}</a
                >
                <span class="muted" *ngIf="!x.customer.phone">—</span>
              </td>
              <td class="right mono due">{{ fmtMoney(x.due) }}</td>
              <td class="right">
                <button
                  type="button"
                  class="cbtn"
                  (click)="openCollect(x.customer)"
                >
                  <i class="fa-solid fa-hand-holding-dollar"></i> Collect
                  Payment
                </button>
              </td>
            </tr>

            <!-- loading skeleton -->
            <ng-container *ngIf="loading && !owing.length">
              <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                <td><div class="skel" style="width:70%"></div></td>
                <td class="col-hide">
                  <div class="skel" style="width:60%"></div>
                </td>
                <td class="col-hide">
                  <div class="skel" style="width:70%"></div>
                </td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:110px;margin-left:auto"></div>
                </td>
              </tr>
            </ng-container>
          </tbody>
        </table>

        <div class="none err" *ngIf="!loading && loadError">
          <i class="fa-solid fa-triangle-exclamation"></i>
          <h4>{{ loadError }}</h4>
          <button type="button" (click)="load()">Try again</button>
        </div>
        <div class="none good" *ngIf="!loading && !loadError && !owing.length">
          <i class="fa-solid fa-circle-check"></i>
          <h4>All settled</h4>
          No outstanding balances — all customers are settled.
        </div>
        <div
          class="none"
          *ngIf="!loading && !loadError && owing.length && !viewOwing.length"
        >
          <i class="fa-solid fa-magnifying-glass"></i>
          <h4>No customer matches "{{ search }}"</h4>
          <button type="button" (click)="clearFilters()">Clear search</button>
        </div>
      </div>
      <div class="foot" *ngIf="owing.length">
        <span
          >Showing {{ viewOwing.length }} of {{ owing.length }} customers</span
        >
        <span *ngIf="owingKey"
          >Sorted by {{ owingLabel() }} ({{
            owingDir === 'asc' ? 'low → high' : 'high → low'
          }})</span
        >
        <span
          >Total shown: <b>{{ fmtMoney(stats.total) }}</b></span
        >
      </div>
    </div>

    <!-- ============ MANUALLY RECORDED ARREARS ============ -->
    <div class="card">
      <div class="panel-head">
        <h3>Manually Recorded Arrears</h3>
        <span class="hint" *ngIf="entries.length"
          >{{ viewEntries.length }} of {{ entries.length }}</span
        >
      </div>
      <div class="table-wrap" [class.dim]="loading && entries.length">
        <table class="wide">
          <thead>
            <tr>
              <th>
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortEntries('id')"
                >
                  Arrears ID
                  <i
                    class="fa-solid"
                    [ngClass]="entryIcon('id')"
                    [class.act]="entryKey === 'id'"
                  ></i>
                </button>
              </th>
              <th>Customer</th>
              <th>
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortEntries('date')"
                >
                  Date
                  <i
                    class="fa-solid"
                    [ngClass]="entryIcon('date')"
                    [class.act]="entryKey === 'date'"
                  ></i>
                </button>
              </th>
              <th class="right">
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortEntries('amount')"
                >
                  Amount
                  <i
                    class="fa-solid"
                    [ngClass]="entryIcon('amount')"
                    [class.act]="entryKey === 'amount'"
                  ></i>
                </button>
              </th>
              <th class="right">
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortEntries('remaining')"
                >
                  Remaining
                  <i
                    class="fa-solid"
                    [ngClass]="entryIcon('remaining')"
                    [class.act]="entryKey === 'remaining'"
                  ></i>
                </button>
              </th>
              <th>Status</th>
              <th class="col-hide">Remarks</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr
              class="row"
              *ngFor="let a of viewEntries; trackBy: trackById"
              [class.busy]="busyId === a._id"
            >
              <td>
                <span class="bn">{{ a.displayId }}</span>
              </td>
              <td class="nm">{{ customerName(a) }}</td>
              <td>{{ fmtDate(a.date) }}</td>
              <td class="right mono">{{ fmtMoney(a.amount) }}</td>
              <td class="right mono" [ngClass]="isOpen(a) ? 'due' : 'muted'">
                {{ fmtMoney(a.remainingArrears) }}
              </td>
              <td>
                <span class="pill open" *ngIf="isOpen(a)">Open</span>
                <span class="pill settled" *ngIf="!isOpen(a)">Settled</span>
              </td>
              <td class="muted col-hide">{{ a.remarks || '—' }}</td>
              <td>
                <div class="acts">
                  <button
                    type="button"
                    class="ibtn"
                    title="Edit"
                    aria-label="Edit arrears entry"
                    [disabled]="busyId === a._id"
                    (click)="openEditModal(a)"
                  >
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button
                    type="button"
                    class="ibtn del"
                    title="Delete"
                    aria-label="Delete arrears entry"
                    [disabled]="busyId === a._id"
                    (click)="deleteEntry(a)"
                  >
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>

            <!-- loading skeleton -->
            <ng-container *ngIf="loading && !entries.length">
              <tr *ngFor="let _ of [1, 2, 3]">
                <td><div class="skel" style="width:70px"></div></td>
                <td><div class="skel" style="width:70%"></div></td>
                <td><div class="skel" style="width:80px"></div></td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td>
                  <div class="skel" style="width:60%;margin-left:auto"></div>
                </td>
                <td><div class="skel" style="width:55px"></div></td>
                <td class="col-hide">
                  <div class="skel" style="width:70%"></div>
                </td>
                <td></td>
              </tr>
            </ng-container>
          </tbody>
        </table>

        <div class="none" *ngIf="!loading && !loadError && !entries.length">
          <i class="fa-solid fa-file-circle-xmark"></i>
          <h4>No arrears entries recorded yet</h4>
          <button type="button" (click)="openAddModal()">+ Add Arrears</button>
        </div>
        <div
          class="none"
          *ngIf="
            !loading && !loadError && entries.length && !viewEntries.length
          "
        >
          <i class="fa-solid fa-filter-circle-xmark"></i>
          <h4>No arrears entries match these filters</h4>
          <button type="button" (click)="clearFilters()">Clear filters</button>
        </div>
      </div>
      <div class="foot" *ngIf="entries.length">
        <span
          >Showing {{ viewEntries.length }} of
          {{ entries.length }} entries</span
        >
        <span *ngIf="entryKey"
          >Sorted by {{ entryLabel() }} ({{
            entryDir === 'asc' ? 'low → high' : 'high → low'
          }})</span
        >
        <span
          >Remaining shown: <b>{{ fmtMoney(stats.manualRemaining) }}</b></span
        >
      </div>
    </div>

    <!-- ============ ADD / EDIT ARREARS MODAL ============ -->
    <div
      class="backdrop"
      *ngIf="showEntryModal"
      (click)="closeOnBackdrop($event)"
    >
      <div
        class="dlg"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="editingEntry ? 'Edit Arrears Entry' : 'Add Arrears'"
      >
        <div class="dlg-head">
          <span class="ico"
            ><i
              class="fa-solid"
              [ngClass]="editingEntry ? 'fa-pen' : 'fa-circle-plus'"
            ></i
          ></span>
          <h3>{{ editingEntry ? 'Edit Arrears Entry' : 'Add Arrears' }}</h3>
          <button
            type="button"
            class="x"
            aria-label="Close"
            (click)="closeEntry()"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="dlg-body">
          <div class="note full" *ngIf="editingEntry">
            Editing {{ editingEntry.displayId }} — the customer cannot be
            changed.
          </div>
          <div class="fld full">
            <span>Customer</span>
            <div
              class="csw cs-brand"
              [class.bad]="entryTried && !entryForm.customerId"
            >
              <i class="fa-solid fa-magnifying-glass lens"></i>
              <app-customer-select
                [(ngModel)]="entryForm.customerId"
                [disabled]="!!editingEntry"
                [block]="true"
                placeholder="— Search / select customer —"
              ></app-customer-select>
            </div>
            <div class="msg" *ngIf="entryTried && !entryForm.customerId">
              Select a customer.
            </div>
          </div>
          <label class="fld">
            <span>Arrears Amount</span>
            <input
              type="number"
              min="0"
              step="any"
              [(ngModel)]="entryForm.amount"
              [class.bad]="entryTried && !validAmount(entryForm.amount)"
              placeholder="e.g. 15000"
              (keydown.enter)="saveEntry()"
            />
            <div
              class="msg"
              *ngIf="entryTried && !validAmount(entryForm.amount)"
            >
              Enter an amount above 0.
            </div>
          </label>
          <label class="fld">
            <span>Date</span>
            <input type="date" [(ngModel)]="entryForm.date" />
          </label>
          <label class="fld full">
            <span>Remarks</span>
            <input
              [(ngModel)]="entryForm.remarks"
              placeholder="Optional — reason / reference"
              (keydown.enter)="saveEntry()"
            />
          </label>
        </div>
        <div class="dlg-foot">
          <button type="button" class="b ghost" (click)="closeEntry()">
            Cancel
          </button>
          <button
            type="button"
            class="b go"
            [disabled]="savingEntry"
            (click)="saveEntry()"
          >
            {{
              savingEntry
                ? 'Saving…'
                : editingEntry
                  ? 'Save Changes'
                  : 'Save Arrears'
            }}
          </button>
        </div>
      </div>
    </div>

    <!-- ============ COLLECT PAYMENT MODAL ============ -->
    <div class="backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div
        class="dlg"
        role="dialog"
        aria-modal="true"
        aria-label="Collect Payment"
      >
        <div class="dlg-head">
          <span class="ico"
            ><i class="fa-solid fa-hand-holding-dollar"></i
          ></span>
          <h3>Collect Payment — {{ activeCustomer?.fullName }}</h3>
          <button
            type="button"
            class="x"
            aria-label="Close"
            (click)="closeCollect()"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="dlg-body">
          <div class="note full" *ngIf="loadingBills">
            <i class="fa-solid fa-circle-notch fa-spin"></i>&nbsp; Loading
            unpaid bills…
          </div>
          <div class="note warn full" *ngIf="!loadingBills && billsError">
            {{ billsError }}
            <button type="button" class="link-btn" (click)="loadBills()">
              Try again
            </button>
          </div>
          <div
            class="note warn full"
            *ngIf="!loadingBills && !billsError && !unpaidBills.length"
          >
            This customer has no unpaid bill to collect against. Their balance
            comes from manually recorded arrears that are not yet folded into a
            bill.
          </div>

          <ng-container *ngIf="unpaidBills.length">
            <label class="fld full">
              <span>Select Unpaid Bill</span>
              <select [(ngModel)]="form.billId">
                <option *ngFor="let b of unpaidBills" [value]="b._id">
                  {{ b.displayId }} — Due {{ fmtMoney(b.remainingBalance) }} ({{
                    fmtDate(b.date)
                  }})
                </option>
              </select>
            </label>

            <div class="sum full" *ngIf="selectedBill() as sb">
              <div>
                <span>Bill Total</span><b>{{ fmtMoney(sb.grandTotal) }}</b>
              </div>
              <div>
                <span>Received</span><b>{{ fmtMoney(sb.receivedAmount) }}</b>
              </div>
              <div>
                <span>Still Due</span
                ><b class="due">{{ fmtMoney(sb.remainingBalance) }}</b>
              </div>
            </div>

            <div class="fld">
              <div class="label-row">
                <span>Amount Received</span>
                <button type="button" class="link-btn" (click)="payFull()">
                  Pay in full
                </button>
              </div>
              <input
                type="number"
                min="0"
                step="any"
                [(ngModel)]="form.amount"
                [class.bad]="
                  collectError() || (tried && !validAmount(form.amount))
                "
                (keydown.enter)="save()"
              />
              <div class="msg" *ngIf="collectError() as m">{{ m }}</div>
              <div class="msg" *ngIf="tried && !validAmount(form.amount)">
                Enter an amount above 0.
              </div>
            </div>
            <label class="fld">
              <span>Payment Method</span>
              <select [(ngModel)]="form.method">
                <option>Bank Transfer</option>
                <option>Cash</option>
                <option>Cheque</option>
                <option>Online</option>
              </select>
            </label>
            <div class="after full" *ngIf="balanceAfter() !== null">
              Balance on this bill after payment:
              <b>{{ fmtMoney(balanceAfter()) }}</b>
            </div>
            <label class="fld full">
              <span>Remarks</span>
              <input
                [(ngModel)]="form.remarks"
                placeholder="Optional"
                (keydown.enter)="save()"
              />
            </label>
          </ng-container>
        </div>
        <div class="dlg-foot">
          <button type="button" class="b ghost" (click)="closeCollect()">
            Cancel
          </button>
          <button
            type="button"
            class="b go"
            [disabled]="saving || loadingBills || !unpaidBills.length"
            (click)="save()"
          >
            {{ saving ? 'Saving…' : 'Record Payment' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ArrearsComponent implements OnInit, OnDestroy {
  owing: Owing[] = [];
  entries: Arrears[] = [];
  customerTotal = 0;
  loading = false;
  loadError = '';
  private loadSub?: Subscription;
  private billsSub?: Subscription;

  /* ---- view state (client-side search / filter / sort over the loaded data) ---- */
  search = '';
  entryStatus: EntryStatus = '';
  owingKey: OwingSort | '' = '';
  owingDir: 'asc' | 'desc' = 'asc';
  entryKey: EntrySort | '' = '';
  entryDir: 'asc' | 'desc' = 'asc';
  viewOwing: Owing[] = [];
  viewEntries: Arrears[] = [];
  topOwing: TopRow[] = [];
  topManual: TopRow[] = [];
  stats = {
    total: 0,
    count: 0,
    avg: 0,
    max: 0,
    maxName: '',
    manualRemaining: 0,
    manualOpen: 0,
    manualCount: 0,
  };

  /* ---- Collect Payment dialog ---- */
  showModal = false;
  saving = false;
  tried = false;
  loadingBills = false;
  billsError = '';
  /** Idempotency key for the open Collect Payment dialog: re-sending it can never record the payment twice. */
  private collectRequestId = '';
  activeCustomer: Customer | null = null;
  unpaidBills: Bill[] = [];
  form: {
    billId: string;
    amount: number | null;
    method: string;
    remarks: string;
  } = {
    billId: '',
    amount: null,
    method: 'Bank Transfer',
    remarks: '',
  };

  /* ---- Add / Edit arrears dialog ---- */
  showEntryModal = false;
  savingEntry = false;
  entryTried = false;
  busyId = '';
  editingEntry: Arrears | null = null;
  entryForm: {
    customerId: string;
    amount: number | null;
    date: string;
    remarks: string;
  } = {
    customerId: '',
    amount: null,
    date: todayIso(),
    remarks: '',
  };

  fmtDate = fmtDate;
  fmtMoney = fmtMoney;

  constructor(
    private customerService: CustomerService,
    private billService: BillService,
    private paymentService: PaymentService,
    private arrearsService: ArrearsService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  ngOnDestroy(): void {
    this.loadSub?.unsubscribe();
    this.billsSub?.unsubscribe();
  }

  /**
   * Reloads outstanding balances and manually-recorded arrears together, so
   * the two lists (and every figure on the page) always match.
   */
  load(): void {
    this.loading = true;
    this.loadError = '';
    this.loadSub?.unsubscribe();
    this.loadSub = forkJoin({
      customers: this.customerService.list(),
      entries: this.arrearsService.list(),
    }).subscribe({
      next: ({ customers, entries }) => {
        const list: Customer[] = Array.isArray(customers.data)
          ? customers.data
          : [];
        this.customerTotal = list.length;
        this.owing = list
          .filter((c) => (Number(c.outstanding) || 0) > 0)
          .map((c) => ({ customer: c, due: Number(c.outstanding) || 0 }))
          .sort((a, b) => b.due - a.due);
        this.entries = Array.isArray(entries.data) ? entries.data : [];
        this.loading = false;
        this.refreshView();
      },
      error: (err) => {
        this.loading = false;
        this.owing = [];
        this.entries = [];
        this.customerTotal = 0;
        this.loadError =
          err?.error?.message || 'Could not load arrears. Please try again.';
        this.refreshView();
      },
    });
  }

  trackById(_i: number, a: { _id: string }): string {
    return a._id;
  }

  trackByOwing(_i: number, x: Owing): string {
    return x.customer._id;
  }

  customerName(a: Arrears): string {
    return typeof a.customerId === 'string'
      ? '—'
      : a.customerId?.fullName || '—';
  }

  private entryCustomerId(a: Arrears): string {
    return typeof a.customerId === 'string'
      ? a.customerId
      : a.customerId?._id || '';
  }

  isOpen(a: Arrears): boolean {
    return (Number(a.remainingArrears) || 0) > 0;
  }

  validAmount(v: number | null): boolean {
    return v !== null && Number(v) > 0;
  }

  /* ---------------------------- search / filter / sort ---------------------------- */

  setStatus(s: EntryStatus): void {
    this.entryStatus = s;
    this.refreshView();
  }

  clearFilters(): void {
    this.search = '';
    this.entryStatus = '';
    this.refreshView();
  }

  /** click a column: ascending -> descending -> back to the default order */
  sortOwing(k: OwingSort): void {
    if (this.owingKey !== k) {
      this.owingKey = k;
      this.owingDir = 'asc';
    } else if (this.owingDir === 'asc') {
      this.owingDir = 'desc';
    } else {
      this.owingKey = '';
      this.owingDir = 'asc';
    }
    this.refreshView();
  }

  sortEntries(k: EntrySort): void {
    if (this.entryKey !== k) {
      this.entryKey = k;
      this.entryDir = 'asc';
    } else if (this.entryDir === 'asc') {
      this.entryDir = 'desc';
    } else {
      this.entryKey = '';
      this.entryDir = 'asc';
    }
    this.refreshView();
  }

  owingIcon(k: OwingSort): string {
    if (this.owingKey !== k) return 'fa-sort';
    return this.owingDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }

  entryIcon(k: EntrySort): string {
    if (this.entryKey !== k) return 'fa-sort';
    return this.entryDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }

  owingLabel(): string {
    return (
      { name: 'customer', city: 'city', due: 'outstanding' }[
        this.owingKey as OwingSort
      ] || ''
    );
  }

  entryLabel(): string {
    return (
      {
        id: 'arrears ID',
        date: 'date',
        amount: 'amount',
        remaining: 'remaining',
      }[this.entryKey as EntrySort] || ''
    );
  }

  /** Ranks items by value and works out each one's share and bar width. */
  private rank(
    items: { name: string; value: number; customer?: Customer }[],
    limit = 5,
  ): TopRow[] {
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

  /** Rebuilds both visible lists and every figure from the loaded data. */
  refreshView(): void {
    const q = this.search.trim().toLowerCase();

    /* customers who owe money */
    let o = this.owing.filter(
      (x) =>
        !q ||
        [
          x.customer.fullName,
          x.customer.city,
          x.customer.phone,
          x.customer.displayId,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q),
    );
    const ok = this.owingKey;
    if (ok) {
      const dir = this.owingDir === 'asc' ? 1 : -1;
      o = [...o].sort((a, b) => {
        if (ok === 'due') return (a.due - b.due) * dir;
        const av = ok === 'name' ? a.customer.fullName : a.customer.city;
        const bv = ok === 'name' ? b.customer.fullName : b.customer.city;
        return (
          String(av || '').localeCompare(String(bv || ''), undefined, {
            sensitivity: 'base',
          }) * dir
        );
      });
    }
    this.viewOwing = o;

    /* manually recorded arrears */
    let e = this.entries.filter((a) => {
      if (this.entryStatus === 'open' && !this.isOpen(a)) return false;
      if (this.entryStatus === 'settled' && this.isOpen(a)) return false;
      return (
        !q ||
        [this.customerName(a), a.displayId, a.remarks]
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    });
    const ek = this.entryKey;
    if (ek) {
      const dir = this.entryDir === 'asc' ? 1 : -1;
      e = [...e].sort((a, b) => {
        if (ek === 'id')
          return (
            String(a.displayId || '').localeCompare(
              String(b.displayId || ''),
              undefined,
              { numeric: true, sensitivity: 'base' },
            ) * dir
          );
        if (ek === 'date')
          return ((Date.parse(a.date) || 0) - (Date.parse(b.date) || 0)) * dir;
        if (ek === 'amount')
          return ((Number(a.amount) || 0) - (Number(b.amount) || 0)) * dir;
        return (
          ((Number(a.remainingArrears) || 0) -
            (Number(b.remainingArrears) || 0)) *
          dir
        );
      });
    }
    this.viewEntries = e;

    /* figures for what is on screen */
    const total = o.reduce((s, x) => s + x.due, 0);
    const biggest = o.length
      ? o.reduce((m, x) => (x.due > m.due ? x : m), o[0])
      : null;
    this.stats = {
      total,
      count: o.length,
      avg: o.length ? total / o.length : 0,
      max: biggest ? biggest.due : 0,
      maxName: biggest ? biggest.customer.fullName : '',
      manualRemaining: e.reduce(
        (s, a) => s + (Number(a.remainingArrears) || 0),
        0,
      ),
      manualOpen: e.filter((a) => this.isOpen(a)).length,
      manualCount: e.length,
    };
    this.topOwing = this.rank(
      o.map((x) => ({
        name: x.customer.fullName,
        value: x.due,
        customer: x.customer,
      })),
    );
    const manual = new Map<string, number>();
    for (const a of e) {
      const n = this.customerName(a);
      manual.set(n, (manual.get(n) || 0) + (Number(a.remainingArrears) || 0));
    }
    this.topManual = this.rank(
      [...manual.entries()].map(([name, value]) => ({ name, value })),
    );
  }

  /* -------------------- Manual arrears CRUD -------------------- */

  openAddModal(): void {
    this.editingEntry = null;
    this.entryTried = false;
    this.entryForm = {
      customerId: '',
      amount: null,
      date: todayIso(),
      remarks: '',
    };
    this.showEntryModal = true;
  }

  openEditModal(entry: Arrears): void {
    this.editingEntry = entry;
    this.entryTried = false;
    this.entryForm = {
      customerId: this.entryCustomerId(entry),
      amount: entry.amount,
      date: (entry.date || '').slice(0, 10) || todayIso(),
      remarks: entry.remarks || '',
    };
    this.showEntryModal = true;
  }

  closeEntry(): void {
    this.showEntryModal = false;
  }

  saveEntry(): void {
    if (this.savingEntry) return;
    if (
      !this.entryForm.customerId ||
      !this.validAmount(this.entryForm.amount)
    ) {
      this.entryTried = true;
      this.toast.error('Select a customer and enter a valid arrears amount.');
      return;
    }
    const amount = Number(this.entryForm.amount);
    this.savingEntry = true;
    const request = this.editingEntry
      ? this.arrearsService.update(this.editingEntry._id, {
          amount,
          date: this.entryForm.date,
          remarks: this.entryForm.remarks,
        })
      : this.arrearsService.create({
          customerId: this.entryForm.customerId,
          amount,
          date: this.entryForm.date,
          remarks: this.entryForm.remarks,
        });

    request.subscribe({
      next: () => {
        this.savingEntry = false;
        this.showEntryModal = false;
        this.toast.success(
          this.editingEntry
            ? 'Arrears entry updated.'
            : 'Arrears recorded for customer.',
        );
        this.load();
      },
      error: (err) => {
        this.savingEntry = false;
        this.toast.error(
          err?.error?.message || 'Could not save this arrears entry.',
        );
      },
    });
  }

  deleteEntry(entry: Arrears): void {
    if (this.busyId) return;
    if (
      !confirm(
        `Delete arrears entry ${entry.displayId}? This cannot be undone.`,
      )
    )
      return;
    this.busyId = entry._id;
    this.arrearsService.delete(entry._id).subscribe({
      next: () => {
        this.busyId = '';
        this.toast.success('Arrears entry deleted.');
        this.load();
      },
      error: (err) => {
        this.busyId = '';
        this.toast.error(
          err?.error?.message || 'Could not delete this arrears entry.',
        );
      },
    });
  }

  /* -------------------- Collect payment against outstanding bills -------------------- */

  openCollect(customer: Customer): void {
    this.activeCustomer = customer;
    this.collectRequestId = newRequestId();
    this.form = {
      billId: '',
      amount: null,
      method: 'Bank Transfer',
      remarks: '',
    };
    this.unpaidBills = [];
    this.billsError = '';
    this.tried = false;
    this.showModal = true;
    this.loadBills();
  }

  /** Loads the customer's due + partial bills together, oldest first. */
  loadBills(): void {
    const c = this.activeCustomer;
    if (!c) return;
    this.loadingBills = true;
    this.billsError = '';
    this.billsSub?.unsubscribe();
    this.billsSub = forkJoin([
      this.billService.list({ customerId: c._id, status: 'due' }),
      this.billService.list({ customerId: c._id, status: 'partial' }),
    ]).subscribe({
      next: ([due, partial]) => {
        this.unpaidBills = [...(due.data || []), ...(partial.data || [])].sort(
          (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        );
        if (
          this.unpaidBills.length &&
          !this.unpaidBills.some((b) => b._id === this.form.billId)
        )
          this.form.billId = this.unpaidBills[0]._id;
        this.loadingBills = false;
      },
      error: (err) => {
        this.loadingBills = false;
        this.billsError =
          err?.error?.message || "Could not load this customer's unpaid bills.";
      },
    });
  }

  closeCollect(): void {
    this.showModal = false;
    this.billsSub?.unsubscribe();
    this.loadingBills = false;
  }

  selectedBill(): Bill | null {
    return this.unpaidBills.find((b) => b._id === this.form.billId) || null;
  }

  payFull(): void {
    const b = this.selectedBill();
    if (b) this.form.amount = Number(b.remainingBalance) || 0;
  }

  /** Live message when the typed amount is more than the bill still owes. */
  collectError(): string {
    const b = this.selectedBill();
    if (!b || !this.validAmount(this.form.amount)) return '';
    return Number(this.form.amount) > Number(b.remainingBalance)
      ? `Amount cannot exceed the ${fmtMoney(b.remainingBalance)} still due on ${b.displayId}.`
      : '';
  }

  balanceAfter(): number | null {
    const b = this.selectedBill();
    if (!b || !this.validAmount(this.form.amount) || this.collectError())
      return null;
    return Number(b.remainingBalance) - Number(this.form.amount);
  }

  save(): void {
    if (this.saving) return;
    if (!this.form.billId || !this.validAmount(this.form.amount)) {
      this.tried = true;
      this.toast.error('Enter a valid amount.');
      return;
    }
    const amount = Number(this.form.amount);
    const bill = this.selectedBill();
    if (bill && amount > Number(bill.remainingBalance)) {
      this.toast.error(
        `Amount cannot exceed the ${fmtMoney(bill.remainingBalance)} still due on ${bill.displayId}.`,
      );
      return;
    }
    this.saving = true;
    this.paymentService
      .collect({
        billId: this.form.billId,
        amount,
        method: this.form.method,
        remarks: this.form.remarks,
        requestId: this.collectRequestId,
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.showModal = false;
          this.toast.success('Payment recorded.');
          this.load();
        },
        error: () => (this.saving = false),
      });
  }

  /* -------------------- export / dialogs -------------------- */

  /** Downloads the customers shown in the outstanding table as a CSV file (opens in Excel). */
  exportCsv(): void {
    if (!this.viewOwing.length) return;
    const rows: (string | number)[][] = [
      ['Customer', 'City', 'Phone', 'Outstanding'],
      ...this.viewOwing.map((x) => [
        x.customer.fullName,
        x.customer.city || '',
        x.customer.phone || '',
        x.due,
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
    a.download = `outstanding-balances-${todayIso()}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  closeOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('backdrop')) {
      this.closeCollect();
      this.showEntryModal = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.showModal) this.closeCollect();
    if (this.showEntryModal) this.showEntryModal = false;
  }
}
