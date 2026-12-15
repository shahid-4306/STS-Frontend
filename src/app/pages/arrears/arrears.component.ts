// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { CustomerService } from '../../services/customer.service';
// // import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// // import { BillService } from '../../services/bill.service';
// // import { PaymentService } from '../../services/payment.service';
// // import { ArrearsService } from '../../services/arrears.service';
// // import { ToastService } from '../../services/toast.service';
// // import { Customer, Bill, Arrears } from '../../models';
// // import { fmtDate, fmtMoney, todayIso } from '../../shared/format.util';

// // function newRequestId(): string {
// //   const c: any = (globalThis as any).crypto;
// //   if (c && typeof c.randomUUID === 'function') return c.randomUUID();
// //   return (
// //     'req-' +
// //     Date.now().toString(36) +
// //     '-' +
// //     Math.random().toString(36).slice(2, 10)
// //   );
// // }

// // interface Owing {
// //   customer: Customer;
// //   due: number;
// // }

// // @Component({
// //   selector: 'app-arrears',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule, CustomerSelectComponent],
// //   template: `
// //     <div class="toolbar">
// //       <div class="left">
// //         <input
// //           type="text"
// //           [(ngModel)]="search"
// //           placeholder="Search customer…"
// //           style="width:260px;"
// //         />
// //       </div>
// //       <button class="btn btn-primary" (click)="openAddModal()">
// //         <i class="fa-solid fa-circle-plus"></i>&nbsp;Add Arrears
// //       </button>
// //     </div>

// //     <div
// //       class="kpi-grid"
// //       style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr));"
// //     >
// //       <div class="kpi warn">
// //         <div class="lbl">Total Outstanding</div>
// //         <div class="val">{{ fmtMoney(totalDue()) }}</div>
// //         <div class="sub">across {{ owing.length }} customer(s)</div>
// //       </div>
// //       <div class="kpi">
// //         <div class="lbl">Manually Recorded Arrears</div>
// //         <div class="val">{{ fmtMoney(totalManualArrears()) }}</div>
// //         <div class="sub">not yet folded into a bill</div>
// //       </div>
// //     </div>

// //     <div class="panel">
// //       <div class="panel-head"><h3>Customers with Outstanding Balance</h3></div>
// //       <div class="panel-body">
// //         <div class="table-wrap">
// //           <table>
// //             <thead>
// //               <tr>
// //                 <th>Customer</th>
// //                 <th>City</th>
// //                 <th>Phone</th>
// //                 <th class="right">Outstanding</th>
// //                 <th></th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               <tr *ngFor="let x of filteredOwing(); trackBy: trackByOwing">
// //                 <td>
// //                   <strong>{{ x.customer.fullName }}</strong>
// //                 </td>
// //                 <td>{{ x.customer.city }}</td>
// //                 <td class="num">{{ x.customer.phone }}</td>
// //                 <td
// //                   class="right num"
// //                   style="color:var(--rust);font-weight:600;"
// //                 >
// //                   {{ fmtMoney(x.due) }}
// //                 </td>
// //                 <td>
// //                   <button
// //                     class="btn btn-sm btn-dark"
// //                     (click)="openCollect(x.customer)"
// //                   >
// //                     Collect Payment
// //                   </button>
// //                 </td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="!filteredOwing().length">
// //                 <td colspan="5">
// //                   <i
// //                     class="fa-solid fa-circle-check"
// //                     style="color:var(--green);margin-right:6px;"
// //                   ></i>
// //                   No outstanding balances — all customers are settled.
// //                 </td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>

// //     <div class="panel">
// //       <div class="panel-head">
// //         <h3>Manually Recorded Arrears</h3>
// //       </div>
// //       <div class="panel-body">
// //         <div class="table-wrap">
// //           <table>
// //             <thead>
// //               <tr>
// //                 <th>Arrears ID</th>
// //                 <th>Customer</th>
// //                 <th>Date</th>
// //                 <th class="right">Amount</th>
// //                 <th class="right">Remaining</th>
// //                 <th>Remarks</th>
// //                 <th></th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               <tr *ngFor="let a of filteredEntries(); trackBy: trackById">
// //                 <td class="num muted">{{ a.displayId }}</td>
// //                 <td>{{ customerName(a) }}</td>
// //                 <td>{{ fmtDate(a.date) }}</td>
// //                 <td class="right num">{{ fmtMoney(a.amount) }}</td>
// //                 <td
// //                   class="right num"
// //                   [style.color]="
// //                     a.remainingArrears > 0 ? 'var(--rust)' : 'var(--ink-faint)'
// //                   "
// //                 >
// //                   {{ fmtMoney(a.remainingArrears) }}
// //                 </td>
// //                 <td class="muted">{{ a.remarks || '—' }}</td>
// //                 <td>
// //                   <div class="row-actions">
// //                     <button
// //                       class="icon-btn"
// //                       title="Edit"
// //                       (click)="openEditModal(a)"
// //                     >
// //                       <i class="fa-solid fa-pen"></i>
// //                     </button>
// //                     <button
// //                       class="icon-btn danger"
// //                       title="Delete"
// //                       (click)="deleteEntry(a)"
// //                     >
// //                       <i class="fa-solid fa-trash"></i>
// //                     </button>
// //                   </div>
// //                 </td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="!filteredEntries().length">
// //                 <td colspan="7">No arrears entries recorded yet.</td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>

// //     <!-- ADD / EDIT ARREARS MODAL -->
// //     <div
// //       class="modal-backdrop"
// //       *ngIf="showEntryModal"
// //       (click)="closeOnBackdrop($event)"
// //     >
// //       <div class="modal">
// //         <div class="modal-head">
// //           <h3>{{ editingEntry ? 'Edit Arrears Entry' : 'Add Arrears' }}</h3>
// //           <button class="modal-close" (click)="showEntryModal = false">
// //             <i class="fa-solid fa-xmark"></i>
// //           </button>
// //         </div>
// //         <div class="modal-body">
// //           <div class="field">
// //             <label>Customer</label>
// //             <app-customer-select
// //               [(ngModel)]="entryForm.customerId"
// //               [disabled]="!!editingEntry"
// //               [block]="true"
// //               placeholder="— Search / select customer —"
// //             ></app-customer-select>
// //           </div>
// //           <div class="field">
// //             <label>Arrears Amount</label
// //             ><input
// //               type="number"
// //               min="0"
// //               [(ngModel)]="entryForm.amount"
// //               placeholder="e.g. 15000"
// //             />
// //           </div>
// //           <div class="field">
// //             <label>Date</label
// //             ><input type="date" [(ngModel)]="entryForm.date" />
// //           </div>
// //           <div class="field">
// //             <label>Remarks</label
// //             ><input
// //               [(ngModel)]="entryForm.remarks"
// //               placeholder="Optional — reason / reference"
// //             />
// //           </div>
// //         </div>
// //         <div class="modal-foot">
// //           <button class="btn btn-outline" (click)="showEntryModal = false">
// //             Cancel
// //           </button>
// //           <button
// //             class="btn btn-primary"
// //             [disabled]="savingEntry"
// //             (click)="saveEntry()"
// //           >
// //             {{
// //               savingEntry
// //                 ? 'Saving…'
// //                 : editingEntry
// //                   ? 'Save Changes'
// //                   : 'Save Arrears'
// //             }}
// //           </button>
// //         </div>
// //       </div>
// //     </div>

// //     <!-- COLLECT PAYMENT MODAL -->
// //     <div
// //       class="modal-backdrop"
// //       *ngIf="showModal"
// //       (click)="closeOnBackdrop($event)"
// //     >
// //       <div class="modal">
// //         <div class="modal-head">
// //           <h3>Collect Payment — {{ activeCustomer?.fullName }}</h3>
// //           <button class="modal-close" (click)="showModal = false">
// //             <i class="fa-solid fa-xmark"></i>
// //           </button>
// //         </div>
// //         <div class="modal-body">
// //           <div class="field">
// //             <label>Select Unpaid Bill</label>
// //             <select [(ngModel)]="form.billId">
// //               <option *ngFor="let b of unpaidBills" [value]="b._id">
// //                 {{ b.displayId }} — Due {{ fmtMoney(b.remainingBalance) }} ({{
// //                   fmtDate(b.date)
// //                 }})
// //               </option>
// //             </select>
// //           </div>
// //           <div class="field">
// //             <label>Amount Received</label
// //             ><input type="number" [(ngModel)]="form.amount" />
// //           </div>
// //           <div class="field">
// //             <label>Payment Method</label>
// //             <select [(ngModel)]="form.method">
// //               <option>Bank Transfer</option>
// //               <option>Cash</option>
// //               <option>Cheque</option>
// //               <option>Online</option>
// //             </select>
// //           </div>
// //           <div class="field">
// //             <label>Remarks</label
// //             ><input [(ngModel)]="form.remarks" placeholder="Optional" />
// //           </div>
// //         </div>
// //         <div class="modal-foot">
// //           <button class="btn btn-outline" (click)="showModal = false">
// //             Cancel
// //           </button>
// //           <button class="btn btn-primary" [disabled]="saving" (click)="save()">
// //             {{ saving ? 'Saving…' : 'Record Payment' }}
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   `,
// // })
// // export class ArrearsComponent implements OnInit {
// //   owing: Owing[] = [];
// //   entries: Arrears[] = [];
// //   customers: Customer[] = [];
// //   search = '';

// //   showModal = false;
// //   saving = false;
// //   /** Idempotency key for the open Collect Payment dialog: re-sending it can never record the payment twice. */
// //   private collectRequestId = '';
// //   activeCustomer: Customer | null = null;
// //   unpaidBills: Bill[] = [];
// //   form: {
// //     billId: string;
// //     amount: number | null;
// //     method: string;
// //     remarks: string;
// //   } = {
// //     billId: '',
// //     amount: null,
// //     method: 'Bank Transfer',
// //     remarks: '',
// //   };

// //   showEntryModal = false;
// //   savingEntry = false;
// //   editingEntry: Arrears | null = null;
// //   entryForm: {
// //     customerId: string;
// //     amount: number | null;
// //     date: string;
// //     remarks: string;
// //   } = {
// //     customerId: '',
// //     amount: null,
// //     date: todayIso(),
// //     remarks: '',
// //   };

// //   fmtDate = fmtDate;
// //   fmtMoney = fmtMoney;

// //   constructor(
// //     private customerService: CustomerService,
// //     private billService: BillService,
// //     private paymentService: PaymentService,
// //     private arrearsService: ArrearsService,
// //     private toast: ToastService,
// //   ) {}

// //   ngOnInit(): void {
// //     this.load();
// //   }

// //   /** Reloads outstanding balances and manually-recorded arrears together, so the two stay in sync. */
// //   load(): void {
// //     this.customerService.list().subscribe((res) => {
// //       this.customers = res.data;
// //       this.owing = res.data
// //         .filter((c) => (c.outstanding || 0) > 0)
// //         .map((c) => ({ customer: c, due: c.outstanding || 0 }));
// //       this.owing.sort((a, b) => b.due - a.due);
// //     });
// //     this.arrearsService.list().subscribe((res) => (this.entries = res.data));
// //   }

// //   trackById(_i: number, a: { _id: string }): string {
// //     return a._id;
// //   }

// //   trackByOwing(_i: number, x: Owing): string {
// //     return x.customer._id;
// //   }

// //   filteredOwing(): Owing[] {
// //     const q = this.search.toLowerCase();
// //     if (!q) return this.owing;
// //     return this.owing.filter((x) =>
// //       x.customer.fullName.toLowerCase().includes(q),
// //     );
// //   }

// //   filteredEntries(): Arrears[] {
// //     const q = this.search.toLowerCase();
// //     if (!q) return this.entries;
// //     return this.entries.filter((a) =>
// //       this.customerName(a).toLowerCase().includes(q),
// //     );
// //   }

// //   totalDue(): number {
// //     return this.owing.reduce((s, x) => s + x.due, 0);
// //   }

// //   totalManualArrears(): number {
// //     return this.entries.reduce((s, a) => s + (a.remainingArrears || 0), 0);
// //   }

// //   customerName(a: Arrears): string {
// //     return typeof a.customerId === 'string'
// //       ? '—'
// //       : a.customerId?.fullName || '—';
// //   }

// //   /* -------------------- Manual arrears CRUD -------------------- */

// //   openAddModal(): void {
// //     this.editingEntry = null;
// //     this.entryForm = {
// //       customerId: '',
// //       amount: null,
// //       date: todayIso(),
// //       remarks: '',
// //     };
// //     this.showEntryModal = true;
// //   }

// //   openEditModal(entry: Arrears): void {
// //     this.editingEntry = entry;
// //     this.entryForm = {
// //       customerId:
// //         typeof entry.customerId === 'string'
// //           ? entry.customerId
// //           : entry.customerId._id,
// //       amount: entry.amount,
// //       date: (entry.date || '').slice(0, 10) || todayIso(),
// //       remarks: entry.remarks || '',
// //     };
// //     this.showEntryModal = true;
// //   }

// //   saveEntry(): void {
// //     if (
// //       !this.entryForm.customerId ||
// //       !this.entryForm.amount ||
// //       this.entryForm.amount <= 0
// //     ) {
// //       this.toast.error('Select a customer and enter a valid arrears amount.');
// //       return;
// //     }
// //     this.savingEntry = true;
// //     const request = this.editingEntry
// //       ? this.arrearsService.update(this.editingEntry._id, {
// //           amount: this.entryForm.amount,
// //           date: this.entryForm.date,
// //           remarks: this.entryForm.remarks,
// //         })
// //       : this.arrearsService.create({
// //           customerId: this.entryForm.customerId,
// //           amount: this.entryForm.amount,
// //           date: this.entryForm.date,
// //           remarks: this.entryForm.remarks,
// //         });

// //     request.subscribe({
// //       next: () => {
// //         this.savingEntry = false;
// //         this.showEntryModal = false;
// //         this.toast.success(
// //           this.editingEntry
// //             ? 'Arrears entry updated.'
// //             : 'Arrears recorded for customer.',
// //         );
// //         this.load();
// //       },
// //       error: (err) => {
// //         this.savingEntry = false;
// //         this.toast.error(
// //           err?.error?.message || 'Could not save this arrears entry.',
// //         );
// //       },
// //     });
// //   }

// //   deleteEntry(entry: Arrears): void {
// //     if (
// //       !confirm(
// //         `Delete arrears entry ${entry.displayId}? This cannot be undone.`,
// //       )
// //     )
// //       return;
// //     this.arrearsService.delete(entry._id).subscribe({
// //       next: () => {
// //         this.toast.success('Arrears entry deleted.');
// //         this.load();
// //       },
// //       error: (err) =>
// //         this.toast.error(
// //           err?.error?.message || 'Could not delete this arrears entry.',
// //         ),
// //     });
// //   }

// //   /* -------------------- Collect payment against outstanding bills -------------------- */

// //   openCollect(customer: Customer): void {
// //     this.activeCustomer = customer;
// //     this.collectRequestId = newRequestId();
// //     this.form = {
// //       billId: '',
// //       amount: null,
// //       method: 'Bank Transfer',
// //       remarks: '',
// //     };
// //     this.billService
// //       .list({ customerId: customer._id, status: 'due' })
// //       .subscribe((res) => {
// //         this.billService
// //           .list({ customerId: customer._id, status: 'partial' })
// //           .subscribe((res2) => {
// //             this.unpaidBills = [...res.data, ...res2.data].sort(
// //               (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
// //             );
// //             if (this.unpaidBills.length)
// //               this.form.billId = this.unpaidBills[0]._id;
// //             this.showModal = true;
// //           });
// //       });
// //   }

// //   save(): void {
// //     if (this.saving) return;
// //     if (!this.form.billId || !this.form.amount || this.form.amount <= 0) {
// //       this.toast.error('Enter a valid amount.');
// //       return;
// //     }
// //     const bill = this.unpaidBills.find((b) => b._id === this.form.billId);
// //     if (bill && this.form.amount > Number(bill.remainingBalance)) {
// //       this.toast.error(
// //         `Amount cannot exceed the ${fmtMoney(bill.remainingBalance)} still due on ${bill.displayId}.`,
// //       );
// //       return;
// //     }
// //     this.saving = true;
// //     this.paymentService
// //       .collect({
// //         billId: this.form.billId,
// //         amount: this.form.amount,
// //         method: this.form.method,
// //         remarks: this.form.remarks,
// //         requestId: this.collectRequestId,
// //       })
// //       .subscribe({
// //         next: () => {
// //           this.saving = false;
// //           this.showModal = false;
// //           this.toast.success('Payment recorded.');
// //           this.load();
// //         },
// //         error: () => (this.saving = false),
// //       });
// //   }

// //   closeOnBackdrop(e: MouseEvent): void {
// //     if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
// //       this.showModal = false;
// //       this.showEntryModal = false;
// //     }
// //   }
// // }import { Component, OnInit } from '@angular/core';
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

// /**
//  * Arrears page: customers with an outstanding balance, manually recorded
//  * arrears (add / edit / delete) and the Collect Payment dialog.
//  *
//  * Colour scheme: STS logo blue as the main colour, logo orange only for money
//  * that is still owed. Every element uses a single colour (no gradients, no
//  * mixed-colour parts). Change the --ar-* variables on :host to match the
//  * exact logo colours.
//  */
// @Component({
//   selector: 'app-arrears',
//   standalone: true,
//   imports: [CommonModule, FormsModule, CustomerSelectComponent],
//   styles: [
//     `
//       :host {
//         display: block;
//         --ar-blue: #1f4e9c;
//         --ar-blue-dark: #173b78;
//         --ar-blue-soft: #e8eef8;
//         --ar-orange: #f28c1b;
//         --ar-orange-ink: #b8600a;
//         --ar-orange-soft: #fdf0e1;
//         --ar-text: #1b2433;
//         --ar-muted: #6b7686;
//         --ar-line: #e3e7ee;
//         --ar-surface: #f4f6f9;
//       }

//       @keyframes arFade {
//         from {
//           opacity: 0;
//           transform: translateY(6px);
//         }
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }
//       @keyframes arPop {
//         from {
//           opacity: 0;
//           transform: translateY(12px) scale(0.98);
//         }
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }
//       .kpi-grid,
//       .panel {
//         animation: arFade 0.35s ease both;
//       }

//       /* ---------- Toolbar ---------- */
//       .toolbar {
//         display: flex;
//         flex-wrap: wrap;
//         align-items: center;
//         justify-content: space-between;
//         gap: 12px;
//         padding: 12px 14px;
//         margin-bottom: 16px;
//         background: #fff;
//         border: 1px solid var(--ar-line);
//         border-radius: 12px;
//         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
//       }

//       /* search bars (toolbar search + customer picker) */
//       .ar-search {
//         position: relative;
//         display: flex;
//         align-items: center;
//         width: 300px;
//         max-width: 100%;
//         background: #fff;
//         border: 1px solid var(--ar-line);
//         border-radius: 10px;
//         transition:
//           border-color 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .ar-search.block {
//         width: 100%;
//       }
//       .ar-search:hover {
//         border-color: var(--ar-blue);
//       }
//       .ar-search:focus-within {
//         border-color: var(--ar-blue);
//         box-shadow: 0 0 0 3px var(--ar-blue-soft);
//       }
//       .ar-search > i {
//         position: absolute;
//         left: 13px;
//         z-index: 2;
//         font-size: 13px;
//         color: var(--ar-muted);
//         pointer-events: none;
//         transition: color 0.15s ease;
//       }
//       .ar-search:focus-within > i {
//         color: var(--ar-blue);
//       }
//       .ar-search app-customer-select {
//         display: block;
//         flex: 1;
//         width: 100%;
//       }
//       .ar-search ::ng-deep input {
//         width: 100%;
//         padding: 10px 12px 10px 36px;
//         font-size: 13.5px;
//         color: var(--ar-text);
//         background: transparent;
//         border: 0 !important;
//         border-radius: 10px;
//         box-shadow: none !important;
//         outline: none;
//       }
//       .ar-search ::ng-deep input::placeholder {
//         color: var(--ar-muted);
//       }

//       /* ---------- Buttons ---------- */
//       .ar-btn {
//         display: inline-flex;
//         align-items: center;
//         justify-content: center;
//         gap: 8px;
//         padding: 9px 16px;
//         font-size: 13px;
//         font-weight: 600;
//         color: #fff;
//         background: var(--ar-blue);
//         border: 1px solid var(--ar-blue);
//         border-radius: 8px;
//         cursor: pointer;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease,
//           transform 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .ar-btn:hover:not([disabled]) {
//         background: var(--ar-blue-dark);
//         border-color: var(--ar-blue-dark);
//         transform: translateY(-1px);
//         box-shadow: 0 6px 14px rgba(23, 59, 120, 0.2);
//       }
//       .ar-btn[disabled] {
//         opacity: 0.55;
//         cursor: not-allowed;
//       }
//       .ar-btn.outline {
//         color: var(--ar-blue);
//         background: #fff;
//       }
//       .ar-btn.outline:hover:not([disabled]) {
//         color: #fff;
//         background: var(--ar-blue);
//         border-color: var(--ar-blue);
//         box-shadow: none;
//       }
//       .ar-btn.sm {
//         padding: 6px 12px;
//         font-size: 12.5px;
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
//         border: 1px solid var(--ar-line);
//         border-top: 3px solid var(--ar-blue);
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
//         border-top-color: var(--ar-orange);
//       }
//       .kpi .lbl {
//         font-size: 11px;
//         font-weight: 600;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         color: var(--ar-muted);
//       }
//       .kpi .val {
//         margin-top: 4px;
//         font-size: 22px;
//         font-weight: 700;
//         color: var(--ar-text);
//       }
//       .kpi .sub {
//         margin-top: 2px;
//         font-size: 12px;
//         color: var(--ar-muted);
//       }

//       /* ---------- Panels & tables ---------- */
//       .panel {
//         margin-bottom: 18px;
//         background: #fff;
//         border: 1px solid var(--ar-line);
//         border-radius: 12px;
//         box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
//         overflow: hidden;
//       }
//       .panel-head {
//         padding: 14px 18px;
//         background: #fff;
//         border-bottom: 1px solid var(--ar-line);
//       }
//       .panel-head h3 {
//         margin: 0;
//         padding-left: 12px;
//         font-family: var(--font-display);
//         font-size: 16px;
//         font-weight: 700;
//         color: var(--ar-text);
//         border-left: 4px solid var(--ar-blue);
//       }
//       .table-wrap {
//         overflow-x: auto;
//       }
//       table.ar {
//         width: 100%;
//         border-collapse: collapse;
//         color: var(--ar-text);
//       }
//       table.ar thead th {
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
//         background: var(--ar-blue);
//         border: 0;
//       }
//       table.ar .right {
//         text-align: right;
//       }
//       table.ar tbody td {
//         padding: 11px 12px;
//         font-size: 13.5px;
//         vertical-align: middle;
//         border-bottom: 1px solid var(--ar-line);
//         transition: background 0.15s ease;
//       }
//       table.ar tbody tr:hover td {
//         background: var(--ar-blue-soft);
//       }
//       table.ar tbody tr:last-child td {
//         border-bottom: 0;
//       }
//       .num {
//         font-variant-numeric: tabular-nums;
//       }
//       .muted {
//         color: var(--ar-muted);
//       }
//       .due {
//         font-weight: 700;
//         color: var(--ar-orange-ink);
//       }
//       table.ar tbody tr.empty-row td {
//         padding: 30px 12px;
//         text-align: center;
//         color: var(--ar-muted);
//       }
//       table.ar tbody tr.empty-row:hover td {
//         background: transparent;
//       }
//       .ok-ic {
//         margin-right: 8px;
//         color: var(--ar-blue);
//       }

//       /* row actions */
//       .row-actions {
//         display: flex;
//         justify-content: flex-end;
//         gap: 6px;
//       }
//       .icon-btn {
//         width: 32px;
//         height: 32px;
//         display: inline-flex;
//         align-items: center;
//         justify-content: center;
//         font-size: 13px;
//         color: var(--ar-blue);
//         background: #fff;
//         border: 1px solid var(--ar-line);
//         border-radius: 8px;
//         cursor: pointer;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease,
//           border-color 0.15s ease;
//       }
//       .icon-btn:hover {
//         color: #fff;
//         background: var(--ar-blue);
//         border-color: var(--ar-blue);
//       }
//       .icon-btn.danger {
//         color: var(--ar-orange-ink);
//       }
//       .icon-btn.danger:hover {
//         color: #fff;
//         background: var(--ar-orange);
//         border-color: var(--ar-orange);
//       }

//       /* ---------- Modals ---------- */
//       .modal-backdrop {
//         position: fixed;
//         inset: 0;
//         z-index: 1000;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         padding: 16px;
//         background: rgba(15, 23, 42, 0.55);
//         animation: arFade 0.2s ease both;
//       }
//       .modal {
//         width: 100%;
//         max-width: 480px;
//         max-height: 92vh;
//         display: flex;
//         flex-direction: column;
//         overflow: hidden;
//         background: #fff;
//         border-radius: 14px;
//         box-shadow: 0 24px 60px rgba(15, 23, 42, 0.35);
//         animation: arPop 0.25s ease both;
//       }
//       .modal-head {
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         gap: 12px;
//         padding: 16px 20px;
//         background: var(--ar-blue);
//       }
//       .modal-head h3 {
//         margin: 0;
//         font-family: var(--font-display);
//         font-size: 17px;
//         font-weight: 700;
//         color: #fff;
//       }
//       .modal-close {
//         width: 32px;
//         height: 32px;
//         display: inline-flex;
//         align-items: center;
//         justify-content: center;
//         font-size: 15px;
//         color: #fff;
//         background: transparent;
//         border: 0;
//         border-radius: 8px;
//         cursor: pointer;
//         transition: background 0.15s ease;
//       }
//       .modal-close:hover {
//         background: var(--ar-blue-dark);
//       }
//       .modal-body {
//         padding: 20px;
//         overflow-y: auto;
//       }
//       .field {
//         margin-bottom: 16px;
//       }
//       .field:last-child {
//         margin-bottom: 0;
//       }
//       .field label {
//         display: block;
//         margin-bottom: 6px;
//         font-size: 12px;
//         font-weight: 600;
//         letter-spacing: 0.3px;
//         text-transform: uppercase;
//         color: var(--ar-muted);
//       }
//       .field input,
//       .field select {
//         width: 100%;
//         padding: 10px 12px;
//         font-size: 14px;
//         color: var(--ar-text);
//         background: #fff;
//         border: 1px solid var(--ar-line);
//         border-radius: 8px;
//         transition:
//           border-color 0.15s ease,
//           box-shadow 0.15s ease;
//       }
//       .field input:hover,
//       .field select:hover {
//         border-color: var(--ar-blue);
//       }
//       .field input:focus,
//       .field select:focus {
//         outline: none;
//         border-color: var(--ar-blue);
//         box-shadow: 0 0 0 3px var(--ar-blue-soft);
//       }
//       .modal-foot {
//         display: flex;
//         justify-content: flex-end;
//         gap: 10px;
//         padding: 14px 20px;
//         background: var(--ar-surface);
//         border-top: 1px solid var(--ar-line);
//       }

//       @media (max-width: 640px) {
//         .toolbar > *,
//         .ar-search {
//           width: 100%;
//         }
//         .kpi .val {
//           font-size: 19px;
//         }
//         .modal-foot .ar-btn {
//           flex: 1;
//         }
//       }
//       @media (prefers-reduced-motion: reduce) {
//         .kpi-grid,
//         .panel,
//         .modal-backdrop,
//         .modal {
//           animation: none;
//         }
//         .kpi,
//         .ar-btn {
//           transition: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div class="toolbar">
//       <div class="left">
//         <div class="ar-search">
//           <i class="fa-solid fa-magnifying-glass"></i>
//           <input
//             type="text"
//             [(ngModel)]="search"
//             placeholder="Search customer…"
//           />
//         </div>
//       </div>
//       <button class="ar-btn" (click)="openAddModal()">
//         <i class="fa-solid fa-circle-plus"></i> Add Arrears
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
//           <table class="ar">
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
//                 <td class="right num due">
//                   {{ fmtMoney(x.due) }}
//                 </td>
//                 <td class="right">
//                   <button class="ar-btn sm" (click)="openCollect(x.customer)">
//                     Collect Payment
//                   </button>
//                 </td>
//               </tr>
//               <tr class="empty-row" *ngIf="!filteredOwing().length">
//                 <td colspan="5">
//                   <i class="fa-solid fa-circle-check ok-ic"></i>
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
//           <table class="ar">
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
//                   [class.due]="a.remainingArrears > 0"
//                   [class.muted]="!(a.remainingArrears > 0)"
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
//             <div class="ar-search block">
//               <i class="fa-solid fa-magnifying-glass"></i>
//               <app-customer-select
//                 [(ngModel)]="entryForm.customerId"
//                 [disabled]="!!editingEntry"
//                 [block]="true"
//                 placeholder="— Search / select customer —"
//               ></app-customer-select>
//             </div>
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
//           <button class="ar-btn outline" (click)="showEntryModal = false">
//             Cancel
//           </button>
//           <button class="ar-btn" [disabled]="savingEntry" (click)="saveEntry()">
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
//           <button class="ar-btn outline" (click)="showModal = false">
//             Cancel
//           </button>
//           <button class="ar-btn" [disabled]="saving" (click)="save()">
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
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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

/**
 * Arrears page: customers with an outstanding balance, manually recorded
 * arrears (add / edit / delete) and the Collect Payment dialog.
 *
 * Colour scheme: STS logo blue as the main colour, logo orange only for money
 * that is still owed. Every element uses a single colour (no gradients, no
 * mixed-colour parts). Change the --ar-* variables on :host to match the
 * exact logo colours.
 */
@Component({
  selector: 'app-arrears',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSelectComponent],
  styles: [
    `
      :host {
        display: block;
        --ar-blue: #1f4e9c;
        --ar-blue-dark: #173b78;
        --ar-blue-soft: #e8eef8;
        --ar-orange: #f28c1b;
        --ar-orange-ink: #b8600a;
        --ar-orange-soft: #fdf0e1;
        --ar-text: #1b2433;
        --ar-muted: #6b7686;
        --ar-line: #e3e7ee;
        --ar-surface: #f4f6f9;
      }

      @keyframes arFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      @keyframes arPop {
        from {
          opacity: 0;
          transform: translateY(12px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .kpi-grid,
      .panel {
        animation: arFade 0.35s ease both;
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
        border: 1px solid var(--ar-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
      }

      /* search bars (toolbar search + customer picker) */
      .ar-search {
        position: relative;
        display: flex;
        align-items: center;
        width: 300px;
        max-width: 100%;
        background: #fff;
        border: 1px solid var(--ar-line);
        border-radius: 10px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .ar-search.block {
        width: 100%;
      }
      .ar-search:hover {
        border-color: var(--ar-blue);
      }
      .ar-search:focus-within {
        border-color: var(--ar-blue);
        box-shadow: 0 0 0 3px var(--ar-blue-soft);
      }
      .ar-search > i {
        position: absolute;
        left: 13px;
        z-index: 2;
        font-size: 13px;
        color: var(--ar-muted);
        pointer-events: none;
        transition: color 0.15s ease;
      }
      .ar-search:focus-within > i {
        color: var(--ar-blue);
      }
      .ar-search app-customer-select {
        display: block;
        flex: 1;
        width: 100%;
      }
      .ar-search ::ng-deep input {
        width: 100%;
        padding: 10px 12px 10px 36px;
        font-size: 13.5px;
        color: var(--ar-text);
        background: transparent;
        border: 0 !important;
        border-radius: 10px;
        box-shadow: none !important;
        outline: none;
      }
      .ar-search ::ng-deep input::placeholder {
        color: var(--ar-muted);
      }

      /* ---------- Buttons ---------- */
      .ar-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 9px 16px;
        font-size: 13px;
        font-weight: 600;
        color: #fff;
        background: var(--ar-blue);
        border: 1px solid var(--ar-blue);
        border-radius: 8px;
        cursor: pointer;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          transform 0.15s ease,
          box-shadow 0.15s ease;
      }
      .ar-btn:hover:not([disabled]) {
        background: var(--ar-blue-dark);
        border-color: var(--ar-blue-dark);
        transform: translateY(-1px);
        box-shadow: 0 6px 14px rgba(23, 59, 120, 0.2);
      }
      .ar-btn[disabled] {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .ar-btn.outline {
        color: var(--ar-blue);
        background: #fff;
      }
      .ar-btn.outline:hover:not([disabled]) {
        color: #fff;
        background: var(--ar-blue);
        border-color: var(--ar-blue);
        box-shadow: none;
      }
      .ar-btn.sm {
        padding: 6px 12px;
        font-size: 12.5px;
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
        border: 1px solid var(--ar-line);
        border-top: 3px solid var(--ar-blue);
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
        border-top-color: var(--ar-orange);
      }
      .kpi .lbl {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--ar-muted);
      }
      .kpi .val {
        margin-top: 4px;
        font-size: 22px;
        font-weight: 700;
        color: var(--ar-text);
      }
      .kpi .sub {
        margin-top: 2px;
        font-size: 12px;
        color: var(--ar-muted);
      }

      /* ---------- Panels & tables ---------- */
      .panel {
        margin-bottom: 18px;
        background: #fff;
        border: 1px solid var(--ar-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
        overflow: hidden;
      }
      .panel-head {
        padding: 14px 18px;
        background: #fff;
        border-bottom: 1px solid var(--ar-line);
      }
      .panel-head h3 {
        margin: 0;
        padding-left: 12px;
        font-family: var(--font-display);
        font-size: 16px;
        font-weight: 700;
        color: var(--ar-text);
        border-left: 4px solid var(--ar-blue);
      }
      .table-wrap {
        overflow-x: auto;
      }
      table.ar {
        width: 100%;
        border-collapse: collapse;
        color: var(--ar-text);
      }
      table.ar thead th {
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
        background: var(--ar-blue);
        border: 0;
      }
      table.ar .right {
        text-align: right;
      }
      table.ar tbody td {
        padding: 11px 12px;
        font-size: 13.5px;
        vertical-align: middle;
        border-bottom: 1px solid var(--ar-line);
        transition: background 0.15s ease;
      }
      table.ar tbody tr:hover td {
        background: var(--ar-blue-soft);
      }
      table.ar tbody tr:last-child td {
        border-bottom: 0;
      }
      .num {
        font-variant-numeric: tabular-nums;
      }
      .muted {
        color: var(--ar-muted);
      }
      .due {
        font-weight: 700;
        color: var(--ar-orange-ink);
      }
      table.ar tbody tr.empty-row td {
        padding: 30px 12px;
        text-align: center;
        color: var(--ar-muted);
      }
      table.ar tbody tr.empty-row:hover td {
        background: transparent;
      }
      .ok-ic {
        margin-right: 8px;
        color: var(--ar-blue);
      }

      /* row actions */
      .row-actions {
        display: flex;
        justify-content: flex-end;
        gap: 6px;
      }
      .icon-btn {
        width: 32px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        color: var(--ar-blue);
        background: #fff;
        border: 1px solid var(--ar-line);
        border-radius: 8px;
        cursor: pointer;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          border-color 0.15s ease;
      }
      .icon-btn:hover {
        color: #fff;
        background: var(--ar-blue);
        border-color: var(--ar-blue);
      }
      .icon-btn.danger {
        color: var(--ar-orange-ink);
      }
      .icon-btn.danger:hover {
        color: #fff;
        background: var(--ar-orange);
        border-color: var(--ar-orange);
      }

      /* ---------- Modals ---------- */
      .modal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(15, 23, 42, 0.55);
        animation: arFade 0.2s ease both;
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
        animation: arPop 0.25s ease both;
      }
      .modal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 20px;
        background: var(--ar-blue);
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
        background: var(--ar-blue-dark);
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
        color: var(--ar-muted);
      }
      .field input,
      .field select {
        width: 100%;
        padding: 10px 12px;
        font-size: 14px;
        color: var(--ar-text);
        background: #fff;
        border: 1px solid var(--ar-line);
        border-radius: 8px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .field input:hover,
      .field select:hover {
        border-color: var(--ar-blue);
      }
      .field input:focus,
      .field select:focus {
        outline: none;
        border-color: var(--ar-blue);
        box-shadow: 0 0 0 3px var(--ar-blue-soft);
      }
      .modal-foot {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding: 14px 20px;
        background: var(--ar-surface);
        border-top: 1px solid var(--ar-line);
      }

      @media (max-width: 640px) {
        .toolbar > *,
        .ar-search {
          width: 100%;
        }
        .kpi .val {
          font-size: 19px;
        }
        .modal-foot .ar-btn {
          flex: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .kpi-grid,
        .panel,
        .modal-backdrop,
        .modal {
          animation: none;
        }
        .kpi,
        .ar-btn {
          transition: none;
        }
      }
    `,
  ],
  template: `
    <div class="toolbar">
      <div class="left">
        <div class="ar-search">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            [(ngModel)]="search"
            placeholder="Search customer…"
          />
        </div>
      </div>
      <button class="ar-btn" (click)="openAddModal()">
        <i class="fa-solid fa-circle-plus"></i> Add Arrears
      </button>
    </div>

    <div
      class="kpi-grid"
      style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr));"
    >
      <div class="kpi warn">
        <div class="lbl">Total Outstanding</div>
        <div class="val">{{ fmtMoney(totalDue()) }}</div>
        <div class="sub">across {{ owing.length }} customer(s)</div>
      </div>
      <div class="kpi">
        <div class="lbl">Manually Recorded Arrears</div>
        <div class="val">{{ fmtMoney(totalManualArrears()) }}</div>
        <div class="sub">not yet folded into a bill</div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Customers with Outstanding Balance</h3></div>
      <div class="panel-body">
        <div class="table-wrap">
          <table class="ar">
            <thead>
              <tr>
                <th>Customer</th>
                <th>City</th>
                <th>Phone</th>
                <th class="right">Outstanding</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let x of filteredOwing(); trackBy: trackByOwing">
                <td>
                  <strong>{{ x.customer.fullName }}</strong>
                </td>
                <td>{{ x.customer.city }}</td>
                <td class="num">{{ x.customer.phone }}</td>
                <td class="right num due">
                  {{ fmtMoney(x.due) }}
                </td>
                <td class="right">
                  <button class="ar-btn sm" (click)="openCollect(x.customer)">
                    Collect Payment
                  </button>
                </td>
              </tr>
              <tr class="empty-row" *ngIf="!filteredOwing().length">
                <td colspan="5">
                  <i class="fa-solid fa-circle-check ok-ic"></i>
                  No outstanding balances — all customers are settled.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head">
        <h3>Manually Recorded Arrears</h3>
      </div>
      <div class="panel-body">
        <div class="table-wrap">
          <table class="ar">
            <thead>
              <tr>
                <th>Arrears ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th class="right">Amount</th>
                <th class="right">Remaining</th>
                <th>Remarks</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of filteredEntries(); trackBy: trackById">
                <td class="num muted">{{ a.displayId }}</td>
                <td>{{ customerName(a) }}</td>
                <td>{{ fmtDate(a.date) }}</td>
                <td class="right num">{{ fmtMoney(a.amount) }}</td>
                <td
                  class="right num"
                  [class.due]="a.remainingArrears > 0"
                  [class.muted]="!(a.remainingArrears > 0)"
                >
                  {{ fmtMoney(a.remainingArrears) }}
                </td>
                <td class="muted">{{ a.remarks || '—' }}</td>
                <td>
                  <div class="row-actions">
                    <button
                      class="icon-btn"
                      title="Edit"
                      (click)="openEditModal(a)"
                    >
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      class="icon-btn danger"
                      title="Delete"
                      (click)="deleteEntry(a)"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
              <tr class="empty-row" *ngIf="!filteredEntries().length">
                <td colspan="7">No arrears entries recorded yet.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ADD / EDIT ARREARS MODAL -->
    <div
      class="modal-backdrop"
      *ngIf="showEntryModal"
      (click)="closeOnBackdrop($event)"
    >
      <div class="modal">
        <div class="modal-head">
          <h3>{{ editingEntry ? 'Edit Arrears Entry' : 'Add Arrears' }}</h3>
          <button class="modal-close" (click)="showEntryModal = false">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="field">
            <label>Customer</label>
            <div class="ar-search block">
              <i class="fa-solid fa-magnifying-glass"></i>
              <app-customer-select
                [(ngModel)]="entryForm.customerId"
                [disabled]="!!editingEntry"
                [block]="true"
                placeholder="— Search / select customer —"
              ></app-customer-select>
            </div>
          </div>
          <div class="field">
            <label>Arrears Amount</label
            ><input
              type="number"
              min="0"
              [(ngModel)]="entryForm.amount"
              placeholder="e.g. 15000"
            />
          </div>
          <div class="field">
            <label>Date</label
            ><input type="date" [(ngModel)]="entryForm.date" />
          </div>
          <div class="field">
            <label>Remarks</label
            ><input
              [(ngModel)]="entryForm.remarks"
              placeholder="Optional — reason / reference"
            />
          </div>
        </div>
        <div class="modal-foot">
          <button class="ar-btn outline" (click)="showEntryModal = false">
            Cancel
          </button>
          <button class="ar-btn" [disabled]="savingEntry" (click)="saveEntry()">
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

    <!-- COLLECT PAYMENT MODAL -->
    <div
      class="modal-backdrop"
      *ngIf="showModal"
      (click)="closeOnBackdrop($event)"
    >
      <div class="modal">
        <div class="modal-head">
          <h3>Collect Payment — {{ activeCustomer?.fullName }}</h3>
          <button class="modal-close" (click)="showModal = false">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="field">
            <label>Select Unpaid Bill</label>
            <select [(ngModel)]="form.billId">
              <option *ngFor="let b of unpaidBills" [value]="b._id">
                {{ b.displayId }} — Due {{ fmtMoney(b.remainingBalance) }} ({{
                  fmtDate(b.date)
                }})
              </option>
            </select>
          </div>
          <div class="field">
            <label>Amount Received</label
            ><input type="number" [(ngModel)]="form.amount" />
          </div>
          <div class="field">
            <label>Payment Method</label>
            <select [(ngModel)]="form.method">
              <option>Bank Transfer</option>
              <option>Cash</option>
              <option>Cheque</option>
              <option>Online</option>
            </select>
          </div>
          <div class="field">
            <label>Remarks</label
            ><input [(ngModel)]="form.remarks" placeholder="Optional" />
          </div>
        </div>
        <div class="modal-foot">
          <button class="ar-btn outline" (click)="showModal = false">
            Cancel
          </button>
          <button class="ar-btn" [disabled]="saving" (click)="save()">
            {{ saving ? 'Saving…' : 'Record Payment' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ArrearsComponent implements OnInit {
  owing: Owing[] = [];
  entries: Arrears[] = [];
  customers: Customer[] = [];
  search = '';

  showModal = false;
  saving = false;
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

  showEntryModal = false;
  savingEntry = false;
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

  /** Reloads outstanding balances and manually-recorded arrears together, so the two stay in sync. */
  load(): void {
    this.customerService.list().subscribe((res) => {
      this.customers = res.data;
      this.owing = res.data
        .filter((c) => (c.outstanding || 0) > 0)
        .map((c) => ({ customer: c, due: c.outstanding || 0 }));
      this.owing.sort((a, b) => b.due - a.due);
    });
    this.arrearsService.list().subscribe((res) => (this.entries = res.data));
  }

  trackById(_i: number, a: { _id: string }): string {
    return a._id;
  }

  trackByOwing(_i: number, x: Owing): string {
    return x.customer._id;
  }

  filteredOwing(): Owing[] {
    const q = this.search.toLowerCase();
    if (!q) return this.owing;
    return this.owing.filter((x) =>
      x.customer.fullName.toLowerCase().includes(q),
    );
  }

  filteredEntries(): Arrears[] {
    const q = this.search.toLowerCase();
    if (!q) return this.entries;
    return this.entries.filter((a) =>
      this.customerName(a).toLowerCase().includes(q),
    );
  }

  totalDue(): number {
    return this.owing.reduce((s, x) => s + x.due, 0);
  }

  totalManualArrears(): number {
    return this.entries.reduce((s, a) => s + (a.remainingArrears || 0), 0);
  }

  customerName(a: Arrears): string {
    return typeof a.customerId === 'string'
      ? '—'
      : a.customerId?.fullName || '—';
  }

  /* -------------------- Manual arrears CRUD -------------------- */

  openAddModal(): void {
    this.editingEntry = null;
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
    this.entryForm = {
      customerId:
        typeof entry.customerId === 'string'
          ? entry.customerId
          : entry.customerId._id,
      amount: entry.amount,
      date: (entry.date || '').slice(0, 10) || todayIso(),
      remarks: entry.remarks || '',
    };
    this.showEntryModal = true;
  }

  saveEntry(): void {
    if (
      !this.entryForm.customerId ||
      !this.entryForm.amount ||
      this.entryForm.amount <= 0
    ) {
      this.toast.error('Select a customer and enter a valid arrears amount.');
      return;
    }
    this.savingEntry = true;
    const request = this.editingEntry
      ? this.arrearsService.update(this.editingEntry._id, {
          amount: this.entryForm.amount,
          date: this.entryForm.date,
          remarks: this.entryForm.remarks,
        })
      : this.arrearsService.create({
          customerId: this.entryForm.customerId,
          amount: this.entryForm.amount,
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
    if (
      !confirm(
        `Delete arrears entry ${entry.displayId}? This cannot be undone.`,
      )
    )
      return;
    this.arrearsService.delete(entry._id).subscribe({
      next: () => {
        this.toast.success('Arrears entry deleted.');
        this.load();
      },
      error: (err) =>
        this.toast.error(
          err?.error?.message || 'Could not delete this arrears entry.',
        ),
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
    this.billService
      .list({ customerId: customer._id, status: 'due' })
      .subscribe((res) => {
        this.billService
          .list({ customerId: customer._id, status: 'partial' })
          .subscribe((res2) => {
            this.unpaidBills = [...res.data, ...res2.data].sort(
              (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
            );
            if (this.unpaidBills.length)
              this.form.billId = this.unpaidBills[0]._id;
            this.showModal = true;
          });
      });
  }

  save(): void {
    if (this.saving) return;
    if (!this.form.billId || !this.form.amount || this.form.amount <= 0) {
      this.toast.error('Enter a valid amount.');
      return;
    }
    const bill = this.unpaidBills.find((b) => b._id === this.form.billId);
    if (bill && this.form.amount > Number(bill.remainingBalance)) {
      this.toast.error(
        `Amount cannot exceed the ${fmtMoney(bill.remainingBalance)} still due on ${bill.displayId}.`,
      );
      return;
    }
    this.saving = true;
    this.paymentService
      .collect({
        billId: this.form.billId,
        amount: this.form.amount,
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

  closeOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.showModal = false;
      this.showEntryModal = false;
    }
  }
}
