// // // import { Component, OnInit } from '@angular/core';
// // // import { CommonModule } from '@angular/common';
// // // import { FormsModule } from '@angular/forms';
// // // import { CustomerService } from '../../services/customer.service';
// // // import { ToastService } from '../../services/toast.service';
// // // import { Customer } from '../../models';
// // // import { fmtDate, fmtMoney } from '../../shared/format.util';

// // // @Component({
// // //   selector: 'app-customers',
// // //   standalone: true,
// // //   imports: [CommonModule, FormsModule],
// // //   template: `
// // //     <div class="toolbar">
// // //       <div class="left">
// // //         <input
// // //           type="text"
// // //           [(ngModel)]="search"
// // //           (ngModelChange)="onSearch()"
// // //           placeholder="Search by name, city or phone…"
// // //           style="width:280px;"
// // //         />
// // //       </div>
// // //       <button class="btn btn-primary" (click)="openAdd()">
// // //         + Add Customer
// // //       </button>
// // //     </div>

// // //     <div class="panel">
// // //       <div class="panel-body">
// // //         <div class="table-wrap">
// // //           <table>
// // //             <thead>
// // //               <tr>
// // //                 <th>Customer ID</th>
// // //                 <th>Full Name</th>
// // //                 <th>City</th>
// // //                 <th>Phone</th>
// // //                 <th>Added</th>
// // //                 <th class="right">Outstanding</th>
// // //                 <th></th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               <tr *ngFor="let c of customers; trackBy: trackById">
// // //                 <td class="num muted">{{ c.displayId }}</td>
// // //                 <td>
// // //                   <strong>{{ c.fullName }}</strong>
// // //                 </td>
// // //                 <td>{{ c.city }}</td>
// // //                 <td class="num">{{ c.phone }}</td>
// // //                 <td>{{ fmtDate(c.createdAt) }}</td>
// // //                 <td
// // //                   class="right num"
// // //                   [style.color]="
// // //                     (c.outstanding || 0) > 0 ? 'var(--rust)' : 'var(--green)'
// // //                   "
// // //                 >
// // //                   {{ fmtMoney(c.outstanding) }}
// // //                 </td>
// // //                 <td>
// // //                   <div class="row-actions">
// // //                     <button class="icon-btn" title="Edit" (click)="openEdit(c)">
// // //                       <i class="fa-solid fa-pen"></i>
// // //                     </button>
// // //                     <button
// // //                       class="icon-btn danger"
// // //                       title="Delete"
// // //                       (click)="remove(c)"
// // //                     >
// // //                       <i class="fa-solid fa-trash"></i>
// // //                     </button>
// // //                   </div>
// // //                 </td>
// // //               </tr>
// // //               <tr class="empty-row" *ngIf="!customers.length && !loading">
// // //                 <td colspan="7">No customers found.</td>
// // //               </tr>
// // //               <tr class="empty-row" *ngIf="loading">
// // //                 <td colspan="7">Loading…</td>
// // //               </tr>
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </div>
// // //     </div>

// // //     <div
// // //       class="modal-backdrop"
// // //       *ngIf="showModal"
// // //       (click)="closeOnBackdrop($event)"
// // //     >
// // //       <div class="modal">
// // //         <div class="modal-head">
// // //           <h3>{{ editing ? 'Edit Customer' : 'Add Customer' }}</h3>
// // //           <button class="modal-close" (click)="showModal = false">
// // //             <i class="fa-solid fa-xmark"></i>
// // //           </button>
// // //         </div>
// // //         <div class="modal-body">
// // //           <div class="form-grid">
// // //             <div class="field full">
// // //               <label>Full Name</label>
// // //               <input
// // //                 [(ngModel)]="form.fullName"
// // //                 placeholder="e.g. Waqas Traders"
// // //               />
// // //             </div>
// // //             <div class="field">
// // //               <label>City</label>
// // //               <input [(ngModel)]="form.city" placeholder="e.g. Lahore" />
// // //             </div>
// // //             <div class="field">
// // //               <label>Phone Number</label>
// // //               <input [(ngModel)]="form.phone" placeholder="03xx-xxxxxxx" />
// // //             </div>
// // //           </div>
// // //         </div>
// // //         <div class="modal-foot">
// // //           <button class="btn btn-outline" (click)="showModal = false">
// // //             Cancel
// // //           </button>
// // //           <button class="btn btn-primary" [disabled]="saving" (click)="save()">
// // //             {{ editing ? 'Save Changes' : 'Add Customer' }}
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   `,
// // // })
// // // export class CustomersComponent implements OnInit {
// // //   customers: Customer[] = [];
// // //   search = '';
// // //   loading = true;
// // //   saving = false;
// // //   showModal = false;
// // //   editing: Customer | null = null;
// // //   form: { fullName: string; city: string; phone: string } = {
// // //     fullName: '',
// // //     city: '',
// // //     phone: '',
// // //   };
// // //   private searchTimeout: any;

// // //   fmtDate = fmtDate;
// // //   fmtMoney = fmtMoney;

// // //   constructor(
// // //     private customerService: CustomerService,
// // //     private toast: ToastService,
// // //   ) {}

// // //   ngOnInit(): void {
// // //     this.load();
// // //   }

// // //   trackById(_i: number, c: { _id: string }): string {
// // //     return c._id;
// // //   }

// // //   load(): void {
// // //     this.loading = true;
// // //     this.customerService.list(this.search).subscribe({
// // //       next: (res) => {
// // //         this.customers = res.data;
// // //         this.loading = false;
// // //       },
// // //       error: () => (this.loading = false),
// // //     });
// // //   }

// // //   onSearch(): void {
// // //     clearTimeout(this.searchTimeout);
// // //     this.searchTimeout = setTimeout(() => this.load(), 300);
// // //   }

// // //   openAdd(): void {
// // //     this.editing = null;
// // //     this.form = { fullName: '', city: '', phone: '' };
// // //     this.showModal = true;
// // //   }

// // //   openEdit(c: Customer): void {
// // //     this.editing = c;
// // //     this.form = { fullName: c.fullName, city: c.city, phone: c.phone };
// // //     this.showModal = true;
// // //   }

// // //   save(): void {
// // //     if (
// // //       !this.form.fullName.trim() ||
// // //       !this.form.city.trim() ||
// // //       !this.form.phone.trim()
// // //     ) {
// // //       this.toast.error('Please fill in all fields.');
// // //       return;
// // //     }
// // //     this.saving = true;
// // //     const obs = this.editing
// // //       ? this.customerService.update(this.editing._id, this.form)
// // //       : this.customerService.create(this.form);

// // //     obs.subscribe({
// // //       next: () => {
// // //         this.saving = false;
// // //         this.showModal = false;
// // //         this.toast.success(
// // //           this.editing ? 'Customer updated.' : 'Customer added.',
// // //         );
// // //         this.load();
// // //       },
// // //       error: () => (this.saving = false),
// // //     });
// // //   }

// // //   remove(c: Customer): void {
// // //     if (
// // //       !confirm(
// // //         'Delete this customer? Their bill history will remain but will no longer link to an active account.',
// // //       )
// // //     )
// // //       return;
// // //     this.customerService.delete(c._id).subscribe({
// // //       next: () => {
// // //         this.toast.success('Customer deleted.');
// // //         this.load();
// // //       },
// // //     });
// // //   }

// // //   closeOnBackdrop(e: MouseEvent): void {
// // //     if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
// // //       this.showModal = false;
// // //   }
// // // }

// // import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { CustomerService } from '../../services/customer.service';
// // import { ToastService } from '../../services/toast.service';
// // import { Customer } from '../../models';
// // import { fmtDate, fmtMoney } from '../../shared/format.util';

// // type CustFilter = 'all' | 'due' | 'clear';
// // type SortKey = 'fullName' | 'city' | 'createdAt' | 'outstanding';

// // @Component({
// //   selector: 'app-customers',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule],
// //   styles: [
// //     `
// //       :host {
// //         display: block;
// //         /* STS logo colour scheme: blue + orange (+ green for "settled", the one extra colour) */
// //         --brand-blue: #0b63c9;
// //         --brand-blue-deep: #0a4fa3;
// //         --brand-blue-dark: #0b2a55;
// //         --brand-orange: #ff6a00;
// //         --brand-orange-deep: #e05a00;
// //         --brand-orange-light: #ff9a4d;
// //         --ok: #1f9d6b;
// //         --t-ink: #12253f;
// //         --t-soft: #4d5f78;
// //         --t-faint: #7b8aa0;
// //         --t-line: #d8e2f0;
// //         --t-line-soft: #e8eef7;
// //         --t-paper: #f5f8fd;
// //         --t-paper2: #e9f0fa;
// //         --t-shadow:
// //           0 1px 3px rgba(11, 42, 85, 0.08), 0 8px 20px rgba(11, 42, 85, 0.06);
// //       }

// //       /* ---------- header ---------- */
// //       .head {
// //         display: flex;
// //         align-items: center;
// //         gap: 16px;
// //         flex-wrap: wrap;
// //         padding: 20px 24px;
// //         margin-bottom: 18px;
// //         border-radius: 12px;
// //         color: #fff;
// //         background:
// //           radial-gradient(
// //             circle at 94% 0%,
// //             rgba(255, 106, 0, 0.45),
// //             transparent 45%
// //           ),
// //           linear-gradient(
// //             120deg,
// //             var(--brand-blue-dark),
// //             var(--brand-blue-deep) 55%,
// //             var(--brand-blue)
// //           );
// //         box-shadow: var(--t-shadow);
// //       }
// //       .head .ico {
// //         width: 46px;
// //         height: 46px;
// //         border-radius: 12px;
// //         display: grid;
// //         place-items: center;
// //         font-size: 20px;
// //         background: rgba(255, 255, 255, 0.14);
// //         color: var(--brand-orange-light);
// //       }
// //       .head h2 {
// //         margin: 0;
// //         font-size: 22px;
// //         color: #fff;
// //       }
// //       .head p {
// //         margin: 2px 0 0;
// //         font-size: 13px;
// //         color: rgba(255, 255, 255, 0.72);
// //       }
// //       .head .push {
// //         margin-left: auto;
// //       }
// //       .btn-add {
// //         all: unset;
// //         box-sizing: border-box;
// //         cursor: pointer;
// //         display: inline-flex;
// //         align-items: center;
// //         gap: 8px;
// //         padding: 10px 18px;
// //         border-radius: 9px;
// //         font-weight: 700;
// //         font-size: 14px;
// //         color: #fff;
// //         background: var(--brand-orange);
// //         box-shadow: 0 4px 12px rgba(255, 106, 0, 0.4);
// //         transition:
// //           background 0.15s,
// //           transform 0.15s;
// //       }
// //       .btn-add:hover {
// //         background: var(--brand-orange-deep);
// //         transform: translateY(-1px);
// //       }
// //       .btn-add:focus-visible {
// //         outline: 2px solid #fff;
// //         outline-offset: 2px;
// //       }

// //       /* ---------- stat cards ---------- */
// //       .stats {
// //         display: grid;
// //         grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
// //         gap: 14px;
// //         margin-bottom: 18px;
// //       }
// //       .stat {
// //         all: unset;
// //         box-sizing: border-box;
// //         position: relative;
// //         display: flex;
// //         flex-direction: column;
// //         gap: 3px;
// //         padding: 14px 16px 13px;
// //         background: #fff;
// //         border: 1px solid var(--t-line);
// //         border-radius: 10px;
// //         box-shadow: var(--t-shadow);
// //         overflow: hidden;
// //       }
// //       .stat::before {
// //         content: '';
// //         position: absolute;
// //         left: 0;
// //         top: 0;
// //         bottom: 0;
// //         width: 4px;
// //         background: var(--tone);
// //       }
// //       button.stat {
// //         cursor: pointer;
// //         transition:
// //           transform 0.18s,
// //           box-shadow 0.18s,
// //           border-color 0.18s;
// //       }
// //       button.stat:hover {
// //         transform: translateY(-3px);
// //         border-color: var(--tone);
// //         box-shadow: 0 10px 24px rgba(11, 42, 85, 0.16);
// //       }
// //       button.stat:focus-visible {
// //         outline: 2px solid var(--brand-orange);
// //         outline-offset: 2px;
// //       }
// //       button.stat.on {
// //         border-color: var(--tone);
// //         background: var(--tone-bg);
// //       }
// //       .stat.blue {
// //         --tone: var(--brand-blue);
// //         --tone-bg: rgba(11, 99, 201, 0.07);
// //       }
// //       .stat.orange {
// //         --tone: var(--brand-orange);
// //         --tone-bg: rgba(255, 106, 0, 0.08);
// //       }
// //       .stat.deep {
// //         --tone: var(--brand-orange-deep);
// //         --tone-bg: rgba(224, 90, 0, 0.08);
// //       }
// //       .stat.green {
// //         --tone: var(--ok);
// //         --tone-bg: rgba(31, 157, 107, 0.08);
// //       }
// //       .stat .lbl {
// //         font-size: 11.5px;
// //         font-weight: 700;
// //         letter-spacing: 0.6px;
// //         text-transform: uppercase;
// //         color: var(--t-soft);
// //         display: flex;
// //         align-items: center;
// //         gap: 7px;
// //       }
// //       .stat .lbl i {
// //         color: var(--tone);
// //       }
// //       .stat .val {
// //         font-family: var(--font-mono);
// //         font-size: 24px;
// //         font-weight: 700;
// //         color: var(--t-ink);
// //         line-height: 1.25;
// //       }
// //       .stat .sub {
// //         font-size: 12px;
// //         color: var(--t-faint);
// //       }

// //       /* ---------- toolbar ---------- */
// //       .bar {
// //         display: flex;
// //         align-items: center;
// //         gap: 12px;
// //         flex-wrap: wrap;
// //         padding: 14px 18px;
// //         background: #fff;
// //         border: 1px solid var(--t-line);
// //         border-bottom: none;
// //         border-radius: 10px 10px 0 0;
// //       }
// //       .search {
// //         position: relative;
// //         flex: 1 1 280px;
// //         max-width: 420px;
// //       }
// //       .search > i.lens {
// //         position: absolute;
// //         left: 12px;
// //         top: 50%;
// //         transform: translateY(-50%);
// //         font-size: 13px;
// //         color: var(--t-faint);
// //       }
// //       .search input {
// //         width: 100%;
// //         box-sizing: border-box;
// //         padding: 10px 34px 10px 34px;
// //         border: 1.5px solid var(--t-line);
// //         border-radius: 9px;
// //         background: var(--t-paper);
// //         transition:
// //           border-color 0.15s,
// //           box-shadow 0.15s,
// //           background 0.15s;
// //       }
// //       .search input:focus {
// //         outline: none;
// //         background: #fff;
// //         border-color: var(--brand-blue);
// //         box-shadow: 0 0 0 3px rgba(11, 99, 201, 0.16);
// //       }
// //       .search .clear {
// //         all: unset;
// //         cursor: pointer;
// //         position: absolute;
// //         right: 6px;
// //         top: 50%;
// //         transform: translateY(-50%);
// //         width: 24px;
// //         height: 24px;
// //         border-radius: 50%;
// //         display: grid;
// //         place-items: center;
// //         font-size: 12px;
// //         color: var(--t-faint);
// //       }
// //       .search .clear:hover {
// //         background: var(--t-paper2);
// //         color: var(--t-ink);
// //       }
// //       .chips {
// //         display: flex;
// //         gap: 6px;
// //         flex-wrap: wrap;
// //       }
// //       .chip {
// //         all: unset;
// //         box-sizing: border-box;
// //         cursor: pointer;
// //         padding: 7px 13px;
// //         border-radius: 99px;
// //         font-size: 12.5px;
// //         font-weight: 600;
// //         color: var(--t-soft);
// //         background: #fff;
// //         border: 1px solid var(--t-line);
// //         transition: all 0.15s;
// //       }
// //       .chip:hover {
// //         border-color: var(--brand-blue);
// //         color: var(--t-ink);
// //       }
// //       .chip:focus-visible {
// //         outline: 2px solid var(--brand-orange);
// //         outline-offset: 2px;
// //       }
// //       .chip.on {
// //         background: var(--brand-blue);
// //         color: #fff;
// //         border-color: var(--brand-blue);
// //       }
// //       .chip.on.due {
// //         background: var(--brand-orange);
// //         border-color: var(--brand-orange);
// //       }
// //       .chip.on.clear {
// //         background: var(--ok);
// //         border-color: var(--ok);
// //       }

// //       /* ---------- table ---------- */
// //       .card {
// //         background: #fff;
// //         border: 1px solid var(--t-line);
// //         border-radius: 0 0 10px 10px;
// //         box-shadow: var(--t-shadow);
// //         overflow: hidden;
// //       }
// //       table {
// //         width: 100%;
// //         border-collapse: collapse;
// //       }
// //       thead th {
// //         background: var(--t-paper);
// //         color: var(--t-soft);
// //         font-size: 11.5px;
// //         text-transform: uppercase;
// //         letter-spacing: 0.5px;
// //         white-space: nowrap;
// //         border-bottom: 2px solid var(--t-line);
// //       }
// //       .th-btn {
// //         all: unset;
// //         cursor: pointer;
// //         display: inline-flex;
// //         align-items: center;
// //         gap: 6px;
// //       }
// //       .th-btn:hover {
// //         color: var(--brand-blue);
// //       }
// //       .th-btn:focus-visible {
// //         outline: 2px solid var(--brand-orange);
// //         outline-offset: 2px;
// //         border-radius: 3px;
// //       }
// //       .th-btn i {
// //         font-size: 10.5px;
// //         opacity: 0.45;
// //       }
// //       .th-btn i.act {
// //         opacity: 1;
// //         color: var(--brand-orange);
// //       }
// //       tbody tr.row {
// //         transition: background 0.12s;
// //       }
// //       tbody tr.row:hover {
// //         background: var(--t-paper);
// //       }
// //       tbody td {
// //         border-bottom: 1px solid var(--t-line-soft);
// //       }
// //       .who {
// //         display: flex;
// //         align-items: center;
// //         gap: 12px;
// //         min-width: 0;
// //       }
// //       .avatar {
// //         width: 38px;
// //         height: 38px;
// //         border-radius: 50%;
// //         display: grid;
// //         place-items: center;
// //         flex: none;
// //         font-size: 13px;
// //         font-weight: 700;
// //         color: #fff;
// //         background: linear-gradient(
// //           135deg,
// //           var(--brand-blue),
// //           var(--brand-orange)
// //         );
// //       }
// //       .who .nm {
// //         font-weight: 700;
// //         color: var(--t-ink);
// //       }
// //       .who .id {
// //         font-size: 11.5px;
// //         color: var(--t-faint);
// //         font-family: var(--font-mono);
// //       }
// //       .city i {
// //         color: var(--brand-orange);
// //         margin-right: 5px;
// //         font-size: 12px;
// //       }
// //       a.tel {
// //         color: var(--brand-blue);
// //         text-decoration: none;
// //         font-family: var(--font-mono);
// //         font-size: 13.5px;
// //       }
// //       a.tel:hover {
// //         text-decoration: underline;
// //       }
// //       a.tel i {
// //         margin-right: 6px;
// //         font-size: 11.5px;
// //       }
// //       .amt {
// //         display: inline-block;
// //         min-width: 70px;
// //         padding: 4px 11px;
// //         border-radius: 99px;
// //         font-family: var(--font-mono);
// //         font-weight: 700;
// //         font-size: 13px;
// //         text-align: right;
// //       }
// //       .amt.due {
// //         background: rgba(255, 106, 0, 0.14);
// //         color: var(--brand-orange-deep);
// //       }
// //       .amt.ok {
// //         background: rgba(31, 157, 107, 0.13);
// //         color: #157a52;
// //       }
// //       .acts {
// //         display: flex;
// //         gap: 6px;
// //         justify-content: flex-end;
// //         opacity: 0.55;
// //         transition: opacity 0.15s;
// //       }
// //       tr.row:hover .acts,
// //       .acts:focus-within {
// //         opacity: 1;
// //       }
// //       .ibtn {
// //         all: unset;
// //         box-sizing: border-box;
// //         cursor: pointer;
// //         width: 32px;
// //         height: 32px;
// //         border-radius: 8px;
// //         display: grid;
// //         place-items: center;
// //         font-size: 13px;
// //         color: var(--brand-blue);
// //         background: rgba(11, 99, 201, 0.09);
// //         transition: all 0.15s;
// //       }
// //       .ibtn:hover {
// //         background: var(--brand-blue);
// //         color: #fff;
// //       }
// //       .ibtn.del {
// //         color: var(--brand-orange-deep);
// //         background: rgba(255, 106, 0, 0.1);
// //       }
// //       .ibtn.del:hover {
// //         background: var(--brand-orange-deep);
// //         color: #fff;
// //       }
// //       .ibtn:focus-visible {
// //         outline: 2px solid var(--brand-orange);
// //         outline-offset: 2px;
// //       }
// //       .dim {
// //         opacity: 0.55;
// //         transition: opacity 0.15s;
// //       }
// //       .foot {
// //         padding: 11px 20px;
// //         font-size: 12px;
// //         color: var(--t-faint);
// //         background: var(--t-paper);
// //         border-top: 1px solid var(--t-line-soft);
// //         display: flex;
// //         justify-content: space-between;
// //         gap: 10px;
// //         flex-wrap: wrap;
// //       }

// //       /* ---------- skeleton / empty ---------- */
// //       .skel {
// //         height: 14px;
// //         border-radius: 6px;
// //         background: linear-gradient(
// //           90deg,
// //           var(--t-paper2) 25%,
// //           var(--t-paper) 50%,
// //           var(--t-paper2) 75%
// //         );
// //         background-size: 200% 100%;
// //         animation: shimmer 1.3s infinite linear;
// //       }
// //       @keyframes shimmer {
// //         from {
// //           background-position: 200% 0;
// //         }
// //         to {
// //           background-position: -200% 0;
// //         }
// //       }
// //       .none {
// //         padding: 38px 20px;
// //         text-align: center;
// //         color: var(--t-faint);
// //         font-size: 14px;
// //       }
// //       .none i {
// //         display: block;
// //         font-size: 30px;
// //         margin-bottom: 10px;
// //         color: var(--brand-orange);
// //         opacity: 0.75;
// //       }
// //       .none button {
// //         all: unset;
// //         cursor: pointer;
// //         margin-top: 10px;
// //         font-weight: 700;
// //         color: var(--brand-blue);
// //         text-decoration: underline;
// //       }

// //       /* ---------- modal ---------- */
// //       .backdrop {
// //         position: fixed;
// //         inset: 0;
// //         z-index: 1000;
// //         display: grid;
// //         place-items: center;
// //         padding: 16px;
// //         background: rgba(11, 42, 85, 0.55);
// //         backdrop-filter: blur(3px);
// //         animation: fade 0.15s ease-out;
// //       }
// //       @keyframes fade {
// //         from {
// //           opacity: 0;
// //         }
// //         to {
// //           opacity: 1;
// //         }
// //       }
// //       .dlg {
// //         width: 100%;
// //         max-width: 520px;
// //         background: #fff;
// //         border-radius: 14px;
// //         overflow: hidden;
// //         box-shadow: 0 24px 60px rgba(11, 42, 85, 0.35);
// //         animation: pop 0.2s ease-out;
// //       }
// //       @keyframes pop {
// //         from {
// //           opacity: 0;
// //           transform: translateY(10px) scale(0.98);
// //         }
// //         to {
// //           opacity: 1;
// //           transform: none;
// //         }
// //       }
// //       .dlg-head {
// //         display: flex;
// //         align-items: center;
// //         gap: 12px;
// //         padding: 16px 20px;
// //         color: #fff;
// //         background: linear-gradient(
// //           120deg,
// //           var(--brand-blue-dark),
// //           var(--brand-blue)
// //         );
// //       }
// //       .dlg-head .ico {
// //         width: 38px;
// //         height: 38px;
// //         border-radius: 10px;
// //         display: grid;
// //         place-items: center;
// //         background: rgba(255, 255, 255, 0.14);
// //         color: var(--brand-orange-light);
// //       }
// //       .dlg-head h3 {
// //         margin: 0;
// //         font-size: 17px;
// //         color: #fff;
// //       }
// //       .dlg-head p {
// //         margin: 1px 0 0;
// //         font-size: 12px;
// //         color: rgba(255, 255, 255, 0.7);
// //       }
// //       .dlg-head .x {
// //         all: unset;
// //         cursor: pointer;
// //         margin-left: auto;
// //         width: 32px;
// //         height: 32px;
// //         border-radius: 8px;
// //         display: grid;
// //         place-items: center;
// //         color: #fff;
// //       }
// //       .dlg-head .x:hover {
// //         background: rgba(255, 255, 255, 0.18);
// //       }
// //       .dlg-body {
// //         padding: 20px;
// //         display: grid;
// //         grid-template-columns: 1fr 1fr;
// //         gap: 14px;
// //       }
// //       .dlg-body .full {
// //         grid-column: 1 / -1;
// //       }
// //       .dlg-body label {
// //         display: block;
// //         font-size: 12px;
// //         font-weight: 700;
// //         letter-spacing: 0.3px;
// //         color: var(--t-soft);
// //         margin-bottom: 6px;
// //       }
// //       .dlg-body label b {
// //         color: var(--brand-orange-deep);
// //       }
// //       .dlg-body input {
// //         width: 100%;
// //         box-sizing: border-box;
// //         padding: 10px 12px;
// //         border: 1.5px solid var(--t-line);
// //         border-radius: 9px;
// //         background: #fff;
// //         transition:
// //           border-color 0.15s,
// //           box-shadow 0.15s;
// //       }
// //       .dlg-body input:focus {
// //         outline: none;
// //         border-color: var(--brand-blue);
// //         box-shadow: 0 0 0 3px rgba(11, 99, 201, 0.16);
// //       }
// //       .dlg-body input.bad {
// //         border-color: var(--brand-orange);
// //         box-shadow: 0 0 0 3px rgba(255, 106, 0, 0.18);
// //       }
// //       .dlg-body .msg {
// //         margin-top: 5px;
// //         font-size: 11.5px;
// //         color: var(--brand-orange-deep);
// //       }
// //       .dlg-foot {
// //         display: flex;
// //         justify-content: flex-end;
// //         gap: 10px;
// //         padding: 14px 20px;
// //         background: var(--t-paper);
// //         border-top: 1px solid var(--t-line-soft);
// //       }
// //       .b {
// //         all: unset;
// //         box-sizing: border-box;
// //         cursor: pointer;
// //         padding: 10px 20px;
// //         border-radius: 9px;
// //         font-weight: 700;
// //         font-size: 14px;
// //         transition: all 0.15s;
// //       }
// //       .b.ghost {
// //         color: var(--t-soft);
// //         border: 1.5px solid var(--t-line);
// //         background: #fff;
// //       }
// //       .b.ghost:hover {
// //         border-color: var(--brand-blue);
// //         color: var(--brand-blue);
// //       }
// //       .b.go {
// //         color: #fff;
// //         background: var(--brand-orange);
// //         box-shadow: 0 3px 10px rgba(255, 106, 0, 0.35);
// //       }
// //       .b.go:hover {
// //         background: var(--brand-orange-deep);
// //       }
// //       .b[disabled] {
// //         opacity: 0.6;
// //         cursor: progress;
// //       }
// //       .b:focus-visible {
// //         outline: 2px solid var(--brand-blue);
// //         outline-offset: 2px;
// //       }

// //       @media (max-width: 800px) {
// //         .col-hide {
// //           display: none;
// //         }
// //         .head .push {
// //           margin-left: 0;
// //           width: 100%;
// //         }
// //         .btn-add {
// //           width: 100%;
// //           justify-content: center;
// //         }
// //         .search {
// //           max-width: none;
// //         }
// //         .dlg-body {
// //           grid-template-columns: 1fr;
// //         }
// //       }
// //     `,
// //   ],
// //   template: `
// //     <!-- ============ HEADER ============ -->
// //     <section class="head">
// //       <span class="ico"><i class="fa-solid fa-users"></i></span>
// //       <div>
// //         <h2>Customers</h2>
// //         <p>Add, search and manage your customer accounts.</p>
// //       </div>
// //       <span class="push">
// //         <button type="button" class="btn-add" (click)="openAdd()">
// //           <i class="fa-solid fa-user-plus"></i> Add Customer
// //         </button>
// //       </span>
// //     </section>

// //     <!-- ============ STATS (click to filter) ============ -->
// //     <div class="stats">
// //       <button
// //         type="button"
// //         class="stat blue"
// //         [class.on]="filter === 'all'"
// //         (click)="setFilter('all')"
// //       >
// //         <span class="lbl"><i class="fa-solid fa-users"></i> Customers</span>
// //         <span class="val">{{ customers.length }}</span>
// //         <span class="sub">{{
// //           search.trim() ? 'matching your search' : 'registered accounts'
// //         }}</span>
// //       </button>
// //       <button
// //         type="button"
// //         class="stat orange"
// //         [class.on]="filter === 'due'"
// //         (click)="setFilter('due')"
// //       >
// //         <span class="lbl"
// //           ><i class="fa-solid fa-hourglass-half"></i> With Outstanding</span
// //         >
// //         <span class="val">{{ stats.dueCount }}</span>
// //         <span class="sub">click to show only these</span>
// //       </button>
// //       <button
// //         type="button"
// //         class="stat green"
// //         [class.on]="filter === 'clear'"
// //         (click)="setFilter('clear')"
// //       >
// //         <span class="lbl"
// //           ><i class="fa-solid fa-circle-check"></i> Settled</span
// //         >
// //         <span class="val">{{ stats.clearCount }}</span>
// //         <span class="sub">nothing outstanding</span>
// //       </button>
// //       <div class="stat deep">
// //         <span class="lbl"
// //           ><i class="fa-solid fa-sack-dollar"></i> Total Outstanding</span
// //         >
// //         <span class="val">{{ fmtMoney(stats.dueTotal) }}</span>
// //         <span class="sub"
// //           >across {{ stats.dueCount }} customer{{
// //             stats.dueCount === 1 ? '' : 's'
// //           }}</span
// //         >
// //       </div>
// //     </div>

// //     <!-- ============ SEARCH + FILTERS ============ -->
// //     <div class="bar">
// //       <label class="search">
// //         <i class="fa-solid fa-magnifying-glass lens"></i>
// //         <input
// //           type="text"
// //           [(ngModel)]="search"
// //           (ngModelChange)="onSearch()"
// //           placeholder="Search by name, city or phone…"
// //           aria-label="Search customers"
// //         />
// //         <button
// //           type="button"
// //           class="clear"
// //           *ngIf="search"
// //           title="Clear search"
// //           aria-label="Clear search"
// //           (click)="clearSearch()"
// //         >
// //           <i class="fa-solid fa-xmark"></i>
// //         </button>
// //       </label>
// //       <div class="chips" aria-label="Filter customers">
// //         <button
// //           type="button"
// //           class="chip"
// //           [class.on]="filter === 'all'"
// //           (click)="setFilter('all')"
// //         >
// //           All
// //         </button>
// //         <button
// //           type="button"
// //           class="chip due"
// //           [class.on]="filter === 'due'"
// //           (click)="setFilter('due')"
// //         >
// //           With outstanding
// //         </button>
// //         <button
// //           type="button"
// //           class="chip clear"
// //           [class.on]="filter === 'clear'"
// //           (click)="setFilter('clear')"
// //         >
// //           Settled
// //         </button>
// //       </div>
// //     </div>

// //     <!-- ============ TABLE ============ -->
// //     <div class="card">
// //       <div class="table-wrap" [class.dim]="loading && customers.length">
// //         <table>
// //           <thead>
// //             <tr>
// //               <th>
// //                 <button
// //                   type="button"
// //                   class="th-btn"
// //                   (click)="sortBy('fullName')"
// //                 >
// //                   Customer
// //                   <i
// //                     class="fa-solid"
// //                     [ngClass]="sortIcon('fullName')"
// //                     [class.act]="sortKey === 'fullName'"
// //                   ></i>
// //                 </button>
// //               </th>
// //               <th>
// //                 <button type="button" class="th-btn" (click)="sortBy('city')">
// //                   City
// //                   <i
// //                     class="fa-solid"
// //                     [ngClass]="sortIcon('city')"
// //                     [class.act]="sortKey === 'city'"
// //                   ></i>
// //                 </button>
// //               </th>
// //               <th>Phone</th>
// //               <th class="col-hide">
// //                 <button
// //                   type="button"
// //                   class="th-btn"
// //                   (click)="sortBy('createdAt')"
// //                 >
// //                   Added
// //                   <i
// //                     class="fa-solid"
// //                     [ngClass]="sortIcon('createdAt')"
// //                     [class.act]="sortKey === 'createdAt'"
// //                   ></i>
// //                 </button>
// //               </th>
// //               <th class="right">
// //                 <button
// //                   type="button"
// //                   class="th-btn"
// //                   (click)="sortBy('outstanding')"
// //                 >
// //                   Outstanding
// //                   <i
// //                     class="fa-solid"
// //                     [ngClass]="sortIcon('outstanding')"
// //                     [class.act]="sortKey === 'outstanding'"
// //                   ></i>
// //                 </button>
// //               </th>
// //               <th></th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             <tr class="row" *ngFor="let c of visible; trackBy: trackById">
// //               <td>
// //                 <div class="who">
// //                   <span class="avatar">{{ initials(c.fullName) }}</span>
// //                   <div>
// //                     <div class="nm">{{ c.fullName }}</div>
// //                     <div class="id">{{ c.displayId }}</div>
// //                   </div>
// //                 </div>
// //               </td>
// //               <td class="city">
// //                 <i class="fa-solid fa-location-dot"></i>{{ c.city }}
// //               </td>
// //               <td>
// //                 <a class="tel" [href]="'tel:' + c.phone"
// //                   ><i class="fa-solid fa-phone"></i>{{ c.phone }}</a
// //                 >
// //               </td>
// //               <td class="col-hide">{{ fmtDate(c.createdAt) }}</td>
// //               <td class="right">
// //                 <span
// //                   class="amt"
// //                   [ngClass]="(c.outstanding || 0) > 0 ? 'due' : 'ok'"
// //                   >{{ fmtMoney(c.outstanding) }}</span
// //                 >
// //               </td>
// //               <td>
// //                 <div class="acts">
// //                   <button
// //                     type="button"
// //                     class="ibtn"
// //                     title="Edit"
// //                     aria-label="Edit customer"
// //                     (click)="openEdit(c)"
// //                   >
// //                     <i class="fa-solid fa-pen"></i>
// //                   </button>
// //                   <button
// //                     type="button"
// //                     class="ibtn del"
// //                     title="Delete"
// //                     aria-label="Delete customer"
// //                     (click)="remove(c)"
// //                   >
// //                     <i class="fa-solid fa-trash"></i>
// //                   </button>
// //                 </div>
// //               </td>
// //             </tr>

// //             <!-- loading skeleton (first load only) -->
// //             <ng-container *ngIf="loading && !customers.length">
// //               <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
// //                 <td><div class="skel" style="width:70%"></div></td>
// //                 <td><div class="skel" style="width:60%"></div></td>
// //                 <td><div class="skel" style="width:70%"></div></td>
// //                 <td class="col-hide">
// //                   <div class="skel" style="width:60%"></div>
// //                 </td>
// //                 <td>
// //                   <div class="skel" style="width:50%;margin-left:auto"></div>
// //                 </td>
// //                 <td></td>
// //               </tr>
// //             </ng-container>
// //           </tbody>
// //         </table>

// //         <div class="none" *ngIf="!loading && !customers.length">
// //           <i class="fa-solid fa-user-group"></i>
// //           {{
// //             search.trim()
// //               ? 'No customers match your search.'
// //               : 'No customers found.'
// //           }}<br />
// //           <button type="button" *ngIf="search.trim()" (click)="clearSearch()">
// //             Clear search
// //           </button>
// //           <button type="button" *ngIf="!search.trim()" (click)="openAdd()">
// //             + Add your first customer
// //           </button>
// //         </div>
// //         <div
// //           class="none"
// //           *ngIf="!loading && customers.length && !visible.length"
// //         >
// //           <i class="fa-solid fa-filter-circle-xmark"></i>
// //           No customers in this filter.<br />
// //           <button type="button" (click)="setFilter('all')">
// //             Show all customers
// //           </button>
// //         </div>
// //       </div>
// //       <div class="foot" *ngIf="customers.length">
// //         <span
// //           >Showing {{ visible.length }} of
// //           {{ customers.length }} customers</span
// //         >
// //         <span *ngIf="sortKey"
// //           >Sorted by {{ sortLabel() }} ({{
// //             sortDir === 'asc' ? 'A → Z / low → high' : 'Z → A / high → low'
// //           }})</span
// //         >
// //       </div>
// //     </div>

// //     <!-- ============ ADD / EDIT MODAL ============ -->
// //     <div class="backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
// //       <div
// //         class="dlg"
// //         role="dialog"
// //         aria-modal="true"
// //         [attr.aria-label]="editing ? 'Edit Customer' : 'Add Customer'"
// //       >
// //         <div class="dlg-head">
// //           <span class="ico"
// //             ><i
// //               class="fa-solid"
// //               [ngClass]="editing ? 'fa-user-pen' : 'fa-user-plus'"
// //             ></i
// //           ></span>
// //           <div>
// //             <h3>{{ editing ? 'Edit Customer' : 'Add Customer' }}</h3>
// //             <p>All fields are required.</p>
// //           </div>
// //           <button
// //             type="button"
// //             class="x"
// //             aria-label="Close"
// //             (click)="showModal = false"
// //           >
// //             <i class="fa-solid fa-xmark"></i>
// //           </button>
// //         </div>
// //         <div class="dlg-body">
// //           <div class="full">
// //             <label>Full Name <b>*</b></label>
// //             <input
// //               [(ngModel)]="form.fullName"
// //               [class.bad]="tried && !form.fullName.trim()"
// //               placeholder="e.g. Waqas Traders"
// //               (keydown.enter)="save()"
// //             />
// //             <div class="msg" *ngIf="tried && !form.fullName.trim()">
// //               Enter the customer's name.
// //             </div>
// //           </div>
// //           <div>
// //             <label>City <b>*</b></label>
// //             <input
// //               [(ngModel)]="form.city"
// //               [class.bad]="tried && !form.city.trim()"
// //               placeholder="e.g. Lahore"
// //               (keydown.enter)="save()"
// //             />
// //             <div class="msg" *ngIf="tried && !form.city.trim()">
// //               Enter the city.
// //             </div>
// //           </div>
// //           <div>
// //             <label>Phone Number <b>*</b></label>
// //             <input
// //               [(ngModel)]="form.phone"
// //               [class.bad]="tried && !form.phone.trim()"
// //               placeholder="03xx-xxxxxxx"
// //               (keydown.enter)="save()"
// //             />
// //             <div class="msg" *ngIf="tried && !form.phone.trim()">
// //               Enter the phone number.
// //             </div>
// //           </div>
// //         </div>
// //         <div class="dlg-foot">
// //           <button type="button" class="b ghost" (click)="showModal = false">
// //             Cancel
// //           </button>
// //           <button
// //             type="button"
// //             class="b go"
// //             [disabled]="saving"
// //             (click)="save()"
// //           >
// //             {{ saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Customer' }}
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   `,
// // })
// // export class CustomersComponent implements OnInit, OnDestroy {
// //   customers: Customer[] = [];
// //   search = '';
// //   loading = true;
// //   saving = false;
// //   showModal = false;
// //   editing: Customer | null = null;
// //   form: { fullName: string; city: string; phone: string } = {
// //     fullName: '',
// //     city: '',
// //     phone: '',
// //   };
// //   private searchTimeout: any;

// //   fmtDate = fmtDate;
// //   fmtMoney = fmtMoney;

// //   /* ---- view state (client-side filter / sort over the loaded list) ---- */
// //   filter: CustFilter = 'all';
// //   sortKey: SortKey | '' = '';
// //   sortDir: 'asc' | 'desc' = 'asc';
// //   visible: Customer[] = [];
// //   stats = { dueCount: 0, clearCount: 0, dueTotal: 0 };
// //   /** true after a failed Save attempt, so empty fields are highlighted */
// //   tried = false;

// //   constructor(
// //     private customerService: CustomerService,
// //     private toast: ToastService,
// //   ) {}

// //   ngOnInit(): void {
// //     this.load();
// //   }

// //   ngOnDestroy(): void {
// //     clearTimeout(this.searchTimeout);
// //   }

// //   trackById(_i: number, c: { _id: string }): string {
// //     return c._id;
// //   }

// //   load(): void {
// //     this.loading = true;
// //     this.customerService.list(this.search).subscribe({
// //       next: (res) => {
// //         this.customers = res.data;
// //         this.loading = false;
// //         this.refreshView();
// //       },
// //       error: () => (this.loading = false),
// //     });
// //   }

// //   onSearch(): void {
// //     clearTimeout(this.searchTimeout);
// //     this.searchTimeout = setTimeout(() => this.load(), 300);
// //   }

// //   clearSearch(): void {
// //     clearTimeout(this.searchTimeout);
// //     this.search = '';
// //     this.load();
// //   }

// //   openAdd(): void {
// //     this.editing = null;
// //     this.form = { fullName: '', city: '', phone: '' };
// //     this.tried = false;
// //     this.showModal = true;
// //   }

// //   openEdit(c: Customer): void {
// //     this.editing = c;
// //     this.form = { fullName: c.fullName, city: c.city, phone: c.phone };
// //     this.tried = false;
// //     this.showModal = true;
// //   }

// //   save(): void {
// //     if (this.saving) return;
// //     if (
// //       !this.form.fullName.trim() ||
// //       !this.form.city.trim() ||
// //       !this.form.phone.trim()
// //     ) {
// //       this.tried = true;
// //       this.toast.error('Please fill in all fields.');
// //       return;
// //     }
// //     this.saving = true;
// //     const obs = this.editing
// //       ? this.customerService.update(this.editing._id, this.form)
// //       : this.customerService.create(this.form);

// //     obs.subscribe({
// //       next: () => {
// //         this.saving = false;
// //         this.showModal = false;
// //         this.toast.success(
// //           this.editing ? 'Customer updated.' : 'Customer added.',
// //         );
// //         this.load();
// //       },
// //       error: () => (this.saving = false),
// //     });
// //   }

// //   remove(c: Customer): void {
// //     if (
// //       !confirm(
// //         'Delete this customer? Their bill history will remain but will no longer link to an active account.',
// //       )
// //     )
// //       return;
// //     this.customerService.delete(c._id).subscribe({
// //       next: () => {
// //         this.toast.success('Customer deleted.');
// //         this.load();
// //       },
// //     });
// //   }

// //   closeOnBackdrop(e: MouseEvent): void {
// //     if ((e.target as HTMLElement).classList.contains('backdrop'))
// //       this.showModal = false;
// //   }

// //   @HostListener('document:keydown.escape')
// //   onEscape(): void {
// //     if (this.showModal) this.showModal = false;
// //   }

// //   /* ---------------------------- filter / sort ---------------------------- */
// //   setFilter(f: CustFilter): void {
// //     this.filter = f;
// //     this.refreshView();
// //   }

// //   /** click a column: ascending -> descending -> back to the server's order */
// //   sortBy(k: SortKey): void {
// //     if (this.sortKey !== k) {
// //       this.sortKey = k;
// //       this.sortDir = 'asc';
// //     } else if (this.sortDir === 'asc') {
// //       this.sortDir = 'desc';
// //     } else {
// //       this.sortKey = '';
// //       this.sortDir = 'asc';
// //     }
// //     this.refreshView();
// //   }

// //   sortIcon(k: SortKey): string {
// //     if (this.sortKey !== k) return 'fa-sort';
// //     return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
// //   }

// //   sortLabel(): string {
// //     return (
// //       {
// //         fullName: 'name',
// //         city: 'city',
// //         createdAt: 'date added',
// //         outstanding: 'outstanding',
// //       }[this.sortKey as SortKey] || ''
// //     );
// //   }

// //   private refreshView(): void {
// //     const due = (c: Customer) => (Number(c.outstanding) || 0) > 0;
// //     this.stats = {
// //       dueCount: this.customers.filter(due).length,
// //       clearCount: this.customers.filter((c) => !due(c)).length,
// //       dueTotal: this.customers
// //         .filter(due)
// //         .reduce((s, c) => s + (Number(c.outstanding) || 0), 0),
// //     };
// //     let list = this.customers.filter(
// //       (c) =>
// //         this.filter === 'all' || (this.filter === 'due' ? due(c) : !due(c)),
// //     );
// //     const k = this.sortKey;
// //     if (k) {
// //       const dir = this.sortDir === 'asc' ? 1 : -1;
// //       list = [...list].sort((a: any, b: any) => {
// //         if (k === 'outstanding')
// //           return ((Number(a[k]) || 0) - (Number(b[k]) || 0)) * dir;
// //         if (k === 'createdAt')
// //           return ((Date.parse(a[k]) || 0) - (Date.parse(b[k]) || 0)) * dir;
// //         return (
// //           String(a[k] || '').localeCompare(String(b[k] || ''), undefined, {
// //             sensitivity: 'base',
// //           }) * dir
// //         );
// //       });
// //     }
// //     this.visible = list;
// //   }

// //   initials(name: string): string {
// //     const p = String(name || '')
// //       .trim()
// //       .split(/\s+/)
// //       .filter(Boolean);
// //     return ((p[0]?.[0] || '') + (p[1]?.[0] || '')).toUpperCase() || '?';
// //   }
// // }
// import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { CustomerService } from '../../services/customer.service';
// import { ToastService } from '../../services/toast.service';
// import { Customer } from '../../models';
// import { fmtDate, fmtMoney } from '../../shared/format.util';

// type CustFilter = 'all' | 'due' | 'clear';
// type SortKey = 'fullName' | 'city' | 'createdAt' | 'outstanding';

// @Component({
//   selector: 'app-customers',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   styles: [
//     `
//       :host {
//         display: block;
//         /* STS logo colour scheme: blue + orange (+ green for "settled", the one extra colour) */
//         --brand-blue: #0b63c9;
//         --brand-blue-deep: #0a4fa3;
//         --brand-blue-dark: #0b2a55;
//         --brand-orange: #ff6a00;
//         --brand-orange-deep: #e05a00;
//         --brand-orange-light: #ff9a4d;
//         --ok: #1f9d6b;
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

//       /* ---------- header ---------- */
//       .head {
//         display: flex;
//         align-items: center;
//         gap: 16px;
//         flex-wrap: wrap;
//         padding: 20px 24px;
//         margin-bottom: 18px;
//         border-radius: 12px;
//         color: #fff;
//         background: var(--brand-blue-deep);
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
//         color: rgba(255, 255, 255, 0.72);
//       }
//       .head .push {
//         margin-left: auto;
//       }
//       .btn-add {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         display: inline-flex;
//         align-items: center;
//         gap: 8px;
//         padding: 10px 18px;
//         border-radius: 9px;
//         font-weight: 700;
//         font-size: 14px;
//         color: #fff;
//         background: var(--brand-orange);

//         transition:
//           background 0.15s,
//           transform 0.15s;
//       }
//       .btn-add:hover {
//         background: var(--brand-orange-deep);
//         transform: translateY(-1px);
//       }
//       .btn-add:focus-visible {
//         outline: 2px solid #fff;
//         outline-offset: 2px;
//       }

//       /* ---------- stat cards ---------- */
//       .stats {
//         display: grid;
//         grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
//         gap: 14px;
//         margin-bottom: 18px;
//       }
//       .stat {
//         all: unset;
//         box-sizing: border-box;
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
//       button.stat {
//         cursor: pointer;
//         transition:
//           transform 0.18s,
//           box-shadow 0.18s,
//           border-color 0.18s;
//       }
//       button.stat:hover {
//         transform: translateY(-3px);
//         border-color: var(--tone);
//         box-shadow: 0 10px 24px rgba(11, 42, 85, 0.16);
//       }
//       button.stat:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: 2px;
//       }
//       button.stat.on {
//         border-color: var(--tone);
//         background: var(--tone-bg);
//       }
//       .stat.blue {
//         --tone: var(--brand-blue);
//         --tone-bg: rgba(11, 99, 201, 0.07);
//       }
//       .stat.orange {
//         --tone: var(--brand-orange);
//         --tone-bg: rgba(255, 106, 0, 0.08);
//       }
//       .stat.deep {
//         --tone: var(--brand-orange-deep);
//         --tone-bg: rgba(224, 90, 0, 0.08);
//       }
//       .stat.green {
//         --tone: var(--ok);
//         --tone-bg: rgba(31, 157, 107, 0.08);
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
//         font-size: 24px;
//         font-weight: 700;
//         color: var(--t-ink);
//         line-height: 1.25;
//       }
//       .stat .sub {
//         font-size: 12px;
//         color: var(--t-faint);
//       }

//       /* ---------- toolbar ---------- */
//       .bar {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         flex-wrap: wrap;
//         padding: 14px 18px;
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-bottom: none;
//         border-radius: 10px 10px 0 0;
//       }
//       .search {
//         position: relative;
//         flex: 1 1 280px;
//         max-width: 420px;
//       }
//       .search > i.lens {
//         position: absolute;
//         left: 12px;
//         top: 50%;
//         transform: translateY(-50%);
//         font-size: 13px;
//         color: var(--t-faint);
//       }
//       .search input {
//         width: 100%;
//         box-sizing: border-box;
//         padding: 10px 34px 10px 34px;
//         border: 1.5px solid var(--t-line);
//         border-radius: 9px;
//         background: var(--t-paper);
//         transition:
//           border-color 0.15s,
//           box-shadow 0.15s,
//           background 0.15s;
//       }
//       .search input:focus {
//         outline: none;
//         background: #fff;
//         border-color: var(--brand-blue);
//         box-shadow: 0 0 0 3px rgba(11, 99, 201, 0.16);
//       }
//       .search .clear {
//         all: unset;
//         cursor: pointer;
//         position: absolute;
//         right: 6px;
//         top: 50%;
//         transform: translateY(-50%);
//         width: 24px;
//         height: 24px;
//         border-radius: 50%;
//         display: grid;
//         place-items: center;
//         font-size: 12px;
//         color: var(--t-faint);
//       }
//       .search .clear:hover {
//         background: var(--t-paper2);
//         color: var(--t-ink);
//       }
//       .chips {
//         display: flex;
//         gap: 6px;
//         flex-wrap: wrap;
//       }
//       .chip {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         padding: 7px 13px;
//         border-radius: 99px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: var(--t-soft);
//         background: #fff;
//         border: 1px solid var(--t-line);
//         transition: all 0.15s;
//       }
//       .chip:hover {
//         border-color: var(--brand-blue);
//         color: var(--t-ink);
//       }
//       .chip:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: 2px;
//       }
//       .chip.on {
//         background: var(--brand-blue);
//         color: #fff;
//         border-color: var(--brand-blue);
//       }
//       .chip.on.due {
//         background: var(--brand-orange);
//         border-color: var(--brand-orange);
//       }
//       .chip.on.clear {
//         background: var(--ok);
//         border-color: var(--ok);
//       }

//       /* ---------- table ---------- */
//       .card {
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-radius: 0 0 10px 10px;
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
//         color: var(--brand-blue);
//       }
//       .th-btn:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: 2px;
//         border-radius: 3px;
//       }
//       .th-btn i {
//         font-size: 10.5px;
//         opacity: 0.45;
//       }
//       .th-btn i.act {
//         opacity: 1;
//         color: var(--brand-orange);
//       }
//       tbody tr.row {
//         transition: background 0.12s;
//       }
//       tbody tr.row:hover {
//         background: var(--t-paper);
//       }
//       tbody td {
//         border-bottom: 1px solid var(--t-line-soft);
//       }
//       .who {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         min-width: 0;
//       }
//       .avatar {
//         width: 38px;
//         height: 38px;
//         border-radius: 50%;
//         display: grid;
//         place-items: center;
//         flex: none;
//         font-size: 13px;
//         font-weight: 700;
//         color: #fff;
//         background: var(--brand-blue);
//       }
//       .who .nm {
//         font-weight: 700;
//         color: var(--t-ink);
//       }
//       .who .id {
//         font-size: 11.5px;
//         color: var(--t-faint);
//         font-family: var(--font-mono);
//       }
//       .city i {
//         color: var(--brand-orange);
//         margin-right: 5px;
//         font-size: 12px;
//       }
//       a.tel {
//         color: var(--brand-blue);
//         text-decoration: none;
//         font-family: var(--font-mono);
//         font-size: 13.5px;
//       }
//       a.tel:hover {
//         text-decoration: underline;
//       }
//       a.tel i {
//         margin-right: 6px;
//         font-size: 11.5px;
//       }
//       .amt {
//         display: inline-block;
//         min-width: 70px;
//         padding: 4px 11px;
//         border-radius: 99px;
//         font-family: var(--font-mono);
//         font-weight: 700;
//         font-size: 13px;
//         text-align: right;
//       }
//       .amt.due {
//         background: rgba(255, 106, 0, 0.14);
//         color: var(--brand-orange-deep);
//       }
//       .amt.ok {
//         background: rgba(31, 157, 107, 0.13);
//         color: #157a52;
//       }
//       .acts {
//         display: flex;
//         gap: 6px;
//         justify-content: flex-end;
//         opacity: 0.55;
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
//         color: var(--brand-blue);
//         background: rgba(11, 99, 201, 0.09);
//         transition: all 0.15s;
//       }
//       .ibtn:hover {
//         background: var(--brand-blue);
//         color: #fff;
//       }
//       .ibtn.del {
//         color: var(--brand-orange-deep);
//         background: rgba(255, 106, 0, 0.1);
//       }
//       .ibtn.del:hover {
//         background: var(--brand-orange-deep);
//         color: #fff;
//       }
//       .ibtn:focus-visible {
//         outline: 2px solid var(--brand-orange);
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

//       /* ---------- skeleton / empty ---------- */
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
//         padding: 38px 20px;
//         text-align: center;
//         color: var(--t-faint);
//         font-size: 14px;
//       }
//       .none i {
//         display: block;
//         font-size: 30px;
//         margin-bottom: 10px;
//         color: var(--brand-orange);
//         opacity: 0.75;
//       }
//       .none button {
//         all: unset;
//         cursor: pointer;
//         margin-top: 10px;
//         font-weight: 700;
//         color: var(--brand-blue);
//         text-decoration: underline;
//       }

//       /* ---------- modal ---------- */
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
//         max-width: 520px;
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
//         background: var(--brand-blue-deep);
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
//       .dlg-head p {
//         margin: 1px 0 0;
//         font-size: 12px;
//         color: rgba(255, 255, 255, 0.7);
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
//         background: rgba(255, 255, 255, 0.18);
//       }
//       .dlg-body {
//         padding: 20px;
//         display: grid;
//         grid-template-columns: 1fr 1fr;
//         gap: 14px;
//       }
//       .dlg-body .full {
//         grid-column: 1 / -1;
//       }
//       .dlg-body label {
//         display: block;
//         font-size: 12px;
//         font-weight: 700;
//         letter-spacing: 0.3px;
//         color: var(--t-soft);
//         margin-bottom: 6px;
//       }
//       .dlg-body label b {
//         color: var(--brand-orange-deep);
//       }
//       .dlg-body input {
//         width: 100%;
//         box-sizing: border-box;
//         padding: 10px 12px;
//         border: 1.5px solid var(--t-line);
//         border-radius: 9px;
//         background: #fff;
//         transition:
//           border-color 0.15s,
//           box-shadow 0.15s;
//       }
//       .dlg-body input:focus {
//         outline: none;
//         border-color: var(--brand-blue);
//         box-shadow: 0 0 0 3px rgba(11, 99, 201, 0.16);
//       }
//       .dlg-body input.bad {
//         border-color: var(--brand-orange);
//         box-shadow: 0 0 0 3px rgba(255, 106, 0, 0.18);
//       }
//       .dlg-body .msg {
//         margin-top: 5px;
//         font-size: 11.5px;
//         color: var(--brand-orange-deep);
//       }
//       .dlg-foot {
//         display: flex;
//         justify-content: flex-end;
//         gap: 10px;
//         padding: 14px 20px;
//         background: var(--t-paper);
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
//         border-color: var(--brand-blue);
//         color: var(--brand-blue);
//       }
//       .b.go {
//         color: #fff;
//         background: var(--brand-orange);
//         box-shadow: 0 3px 10px rgba(255, 106, 0, 0.35);
//       }
//       .b.go:hover {
//         background: var(--brand-orange-deep);
//       }
//       .b[disabled] {
//         opacity: 0.6;
//         cursor: progress;
//       }
//       .b:focus-visible {
//         outline: 2px solid var(--brand-blue);
//         outline-offset: 2px;
//       }

//       @media (max-width: 800px) {
//         .col-hide {
//           display: none;
//         }
//         .head .push {
//           margin-left: 0;
//           width: 100%;
//         }
//         .btn-add {
//           width: 100%;
//           justify-content: center;
//         }
//         .search {
//           max-width: none;
//         }
//         .dlg-body {
//           grid-template-columns: 1fr;
//         }
//       }
//     `,
//   ],
//   template: `
//     <!-- ============ HEADER ============ -->
//     <section class="head">
//       <span class="ico"><i class="fa-solid fa-users"></i></span>
//       <div>
//         <h2>Customers</h2>
//         <p>Add, search and manage your customer accounts.</p>
//       </div>
//       <span class="push">
//         <button type="button" class="btn-add" (click)="openAdd()">
//           <i class="fa-solid fa-user-plus"></i> Add Customer
//         </button>
//       </span>
//     </section>

//     <!-- ============ STATS (click to filter) ============ -->
//     <div class="stats">
//       <button
//         type="button"
//         class="stat blue"
//         [class.on]="filter === 'all'"
//         (click)="setFilter('all')"
//       >
//         <span class="lbl"><i class="fa-solid fa-users"></i> Customers</span>
//         <span class="val">{{ customers.length }}</span>
//         <span class="sub">{{
//           search.trim() ? 'matching your search' : 'registered accounts'
//         }}</span>
//       </button>
//       <button
//         type="button"
//         class="stat orange"
//         [class.on]="filter === 'due'"
//         (click)="setFilter('due')"
//       >
//         <span class="lbl"
//           ><i class="fa-solid fa-hourglass-half"></i> With Outstanding</span
//         >
//         <span class="val">{{ stats.dueCount }}</span>
//         <span class="sub">click to show only these</span>
//       </button>
//       <button
//         type="button"
//         class="stat green"
//         [class.on]="filter === 'clear'"
//         (click)="setFilter('clear')"
//       >
//         <span class="lbl"
//           ><i class="fa-solid fa-circle-check"></i> Settled</span
//         >
//         <span class="val">{{ stats.clearCount }}</span>
//         <span class="sub">nothing outstanding</span>
//       </button>
//       <div class="stat deep">
//         <span class="lbl"
//           ><i class="fa-solid fa-sack-dollar"></i> Total Outstanding</span
//         >
//         <span class="val">{{ fmtMoney(stats.dueTotal) }}</span>
//         <span class="sub"
//           >across {{ stats.dueCount }} customer{{
//             stats.dueCount === 1 ? '' : 's'
//           }}</span
//         >
//       </div>
//     </div>

//     <!-- ============ SEARCH + FILTERS ============ -->
//     <div class="bar">
//       <label class="search">
//         <i class="fa-solid fa-magnifying-glass lens"></i>
//         <input
//           type="text"
//           [(ngModel)]="search"
//           (ngModelChange)="onSearch()"
//           placeholder="Search by name, city or phone…"
//           aria-label="Search customers"
//         />
//         <button
//           type="button"
//           class="clear"
//           *ngIf="search"
//           title="Clear search"
//           aria-label="Clear search"
//           (click)="clearSearch()"
//         >
//           <i class="fa-solid fa-xmark"></i>
//         </button>
//       </label>
//       <div class="chips" aria-label="Filter customers">
//         <button
//           type="button"
//           class="chip"
//           [class.on]="filter === 'all'"
//           (click)="setFilter('all')"
//         >
//           All
//         </button>
//         <button
//           type="button"
//           class="chip due"
//           [class.on]="filter === 'due'"
//           (click)="setFilter('due')"
//         >
//           With outstanding
//         </button>
//         <button
//           type="button"
//           class="chip clear"
//           [class.on]="filter === 'clear'"
//           (click)="setFilter('clear')"
//         >
//           Settled
//         </button>
//       </div>
//     </div>

//     <!-- ============ TABLE ============ -->
//     <div class="card">
//       <div class="table-wrap" [class.dim]="loading && customers.length">
//         <table>
//           <thead>
//             <tr>
//               <th>
//                 <button
//                   type="button"
//                   class="th-btn"
//                   (click)="sortBy('fullName')"
//                 >
//                   Customer
//                   <i
//                     class="fa-solid"
//                     [ngClass]="sortIcon('fullName')"
//                     [class.act]="sortKey === 'fullName'"
//                   ></i>
//                 </button>
//               </th>
//               <th>
//                 <button type="button" class="th-btn" (click)="sortBy('city')">
//                   City
//                   <i
//                     class="fa-solid"
//                     [ngClass]="sortIcon('city')"
//                     [class.act]="sortKey === 'city'"
//                   ></i>
//                 </button>
//               </th>
//               <th>Phone</th>
//               <th class="col-hide">
//                 <button
//                   type="button"
//                   class="th-btn"
//                   (click)="sortBy('createdAt')"
//                 >
//                   Added
//                   <i
//                     class="fa-solid"
//                     [ngClass]="sortIcon('createdAt')"
//                     [class.act]="sortKey === 'createdAt'"
//                   ></i>
//                 </button>
//               </th>
//               <th class="right">
//                 <button
//                   type="button"
//                   class="th-btn"
//                   (click)="sortBy('outstanding')"
//                 >
//                   Outstanding
//                   <i
//                     class="fa-solid"
//                     [ngClass]="sortIcon('outstanding')"
//                     [class.act]="sortKey === 'outstanding'"
//                   ></i>
//                 </button>
//               </th>
//               <th></th>
//             </tr>
//           </thead>
//           <tbody>
//             <tr class="row" *ngFor="let c of visible; trackBy: trackById">
//               <td>
//                 <div class="who">
//                   <span class="avatar">{{ initials(c.fullName) }}</span>
//                   <div>
//                     <div class="nm">{{ c.fullName }}</div>
//                     <div class="id">{{ c.displayId }}</div>
//                   </div>
//                 </div>
//               </td>
//               <td class="city">
//                 <i class="fa-solid fa-location-dot"></i>{{ c.city }}
//               </td>
//               <td>
//                 <a class="tel" [href]="'tel:' + c.phone"
//                   ><i class="fa-solid fa-phone"></i>{{ c.phone }}</a
//                 >
//               </td>
//               <td class="col-hide">{{ fmtDate(c.createdAt) }}</td>
//               <td class="right">
//                 <span
//                   class="amt"
//                   [ngClass]="(c.outstanding || 0) > 0 ? 'due' : 'ok'"
//                   >{{ fmtMoney(c.outstanding) }}</span
//                 >
//               </td>
//               <td>
//                 <div class="acts">
//                   <button
//                     type="button"
//                     class="ibtn"
//                     title="Edit"
//                     aria-label="Edit customer"
//                     (click)="openEdit(c)"
//                   >
//                     <i class="fa-solid fa-pen"></i>
//                   </button>
//                   <button
//                     type="button"
//                     class="ibtn del"
//                     title="Delete"
//                     aria-label="Delete customer"
//                     (click)="remove(c)"
//                   >
//                     <i class="fa-solid fa-trash"></i>
//                   </button>
//                 </div>
//               </td>
//             </tr>

//             <!-- loading skeleton (first load only) -->
//             <ng-container *ngIf="loading && !customers.length">
//               <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
//                 <td><div class="skel" style="width:70%"></div></td>
//                 <td><div class="skel" style="width:60%"></div></td>
//                 <td><div class="skel" style="width:70%"></div></td>
//                 <td class="col-hide">
//                   <div class="skel" style="width:60%"></div>
//                 </td>
//                 <td>
//                   <div class="skel" style="width:50%;margin-left:auto"></div>
//                 </td>
//                 <td></td>
//               </tr>
//             </ng-container>
//           </tbody>
//         </table>

//         <div class="none" *ngIf="!loading && !customers.length">
//           <i class="fa-solid fa-user-group"></i>
//           {{
//             search.trim()
//               ? 'No customers match your search.'
//               : 'No customers found.'
//           }}<br />
//           <button type="button" *ngIf="search.trim()" (click)="clearSearch()">
//             Clear search
//           </button>
//           <button type="button" *ngIf="!search.trim()" (click)="openAdd()">
//             + Add your first customer
//           </button>
//         </div>
//         <div
//           class="none"
//           *ngIf="!loading && customers.length && !visible.length"
//         >
//           <i class="fa-solid fa-filter-circle-xmark"></i>
//           No customers in this filter.<br />
//           <button type="button" (click)="setFilter('all')">
//             Show all customers
//           </button>
//         </div>
//       </div>
//       <div class="foot" *ngIf="customers.length">
//         <span
//           >Showing {{ visible.length }} of
//           {{ customers.length }} customers</span
//         >
//         <span *ngIf="sortKey"
//           >Sorted by {{ sortLabel() }} ({{
//             sortDir === 'asc' ? 'A → Z / low → high' : 'Z → A / high → low'
//           }})</span
//         >
//       </div>
//     </div>

//     <!-- ============ ADD / EDIT MODAL ============ -->
//     <div class="backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
//       <div
//         class="dlg"
//         role="dialog"
//         aria-modal="true"
//         [attr.aria-label]="editing ? 'Edit Customer' : 'Add Customer'"
//       >
//         <div class="dlg-head">
//           <span class="ico"
//             ><i
//               class="fa-solid"
//               [ngClass]="editing ? 'fa-user-pen' : 'fa-user-plus'"
//             ></i
//           ></span>
//           <div>
//             <h3>{{ editing ? 'Edit Customer' : 'Add Customer' }}</h3>
//             <p>All fields are required.</p>
//           </div>
//           <button
//             type="button"
//             class="x"
//             aria-label="Close"
//             (click)="showModal = false"
//           >
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="dlg-body">
//           <div class="full">
//             <label>Full Name <b>*</b></label>
//             <input
//               [(ngModel)]="form.fullName"
//               [class.bad]="tried && !form.fullName.trim()"
//               placeholder="e.g. Waqas Traders"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && !form.fullName.trim()">
//               Enter the customer's name.
//             </div>
//           </div>
//           <div>
//             <label>City <b>*</b></label>
//             <input
//               [(ngModel)]="form.city"
//               [class.bad]="tried && !form.city.trim()"
//               placeholder="e.g. Lahore"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && !form.city.trim()">
//               Enter the city.
//             </div>
//           </div>
//           <div>
//             <label>Phone Number <b>*</b></label>
//             <input
//               [(ngModel)]="form.phone"
//               [class.bad]="tried && !form.phone.trim()"
//               placeholder="03xx-xxxxxxx"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && !form.phone.trim()">
//               Enter the phone number.
//             </div>
//           </div>
//         </div>
//         <div class="dlg-foot">
//           <button type="button" class="b ghost" (click)="showModal = false">
//             Cancel
//           </button>
//           <button
//             type="button"
//             class="b go"
//             [disabled]="saving"
//             (click)="save()"
//           >
//             {{ saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Customer' }}
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class CustomersComponent implements OnInit, OnDestroy {
//   customers: Customer[] = [];
//   search = '';
//   loading = true;
//   saving = false;
//   showModal = false;
//   editing: Customer | null = null;
//   form: { fullName: string; city: string; phone: string } = {
//     fullName: '',
//     city: '',
//     phone: '',
//   };
//   private searchTimeout: any;

//   fmtDate = fmtDate;
//   fmtMoney = fmtMoney;

//   /* ---- view state (client-side filter / sort over the loaded list) ---- */
//   filter: CustFilter = 'all';
//   sortKey: SortKey | '' = '';
//   sortDir: 'asc' | 'desc' = 'asc';
//   visible: Customer[] = [];
//   stats = { dueCount: 0, clearCount: 0, dueTotal: 0 };
//   /** true after a failed Save attempt, so empty fields are highlighted */
//   tried = false;

//   constructor(
//     private customerService: CustomerService,
//     private toast: ToastService,
//   ) {}

//   ngOnInit(): void {
//     this.load();
//   }

//   ngOnDestroy(): void {
//     clearTimeout(this.searchTimeout);
//   }

//   trackById(_i: number, c: { _id: string }): string {
//     return c._id;
//   }

//   load(): void {
//     this.loading = true;
//     this.customerService.list(this.search).subscribe({
//       next: (res) => {
//         this.customers = res.data;
//         this.loading = false;
//         this.refreshView();
//       },
//       error: () => (this.loading = false),
//     });
//   }

//   onSearch(): void {
//     clearTimeout(this.searchTimeout);
//     this.searchTimeout = setTimeout(() => this.load(), 300);
//   }

//   clearSearch(): void {
//     clearTimeout(this.searchTimeout);
//     this.search = '';
//     this.load();
//   }

//   openAdd(): void {
//     this.editing = null;
//     this.form = { fullName: '', city: '', phone: '' };
//     this.tried = false;
//     this.showModal = true;
//   }

//   openEdit(c: Customer): void {
//     this.editing = c;
//     this.form = { fullName: c.fullName, city: c.city, phone: c.phone };
//     this.tried = false;
//     this.showModal = true;
//   }

//   save(): void {
//     if (this.saving) return;
//     if (
//       !this.form.fullName.trim() ||
//       !this.form.city.trim() ||
//       !this.form.phone.trim()
//     ) {
//       this.tried = true;
//       this.toast.error('Please fill in all fields.');
//       return;
//     }
//     this.saving = true;
//     const obs = this.editing
//       ? this.customerService.update(this.editing._id, this.form)
//       : this.customerService.create(this.form);

//     obs.subscribe({
//       next: () => {
//         this.saving = false;
//         this.showModal = false;
//         this.toast.success(
//           this.editing ? 'Customer updated.' : 'Customer added.',
//         );
//         this.load();
//       },
//       error: () => (this.saving = false),
//     });
//   }

//   remove(c: Customer): void {
//     if (
//       !confirm(
//         'Delete this customer? Their bill history will remain but will no longer link to an active account.',
//       )
//     )
//       return;
//     this.customerService.delete(c._id).subscribe({
//       next: () => {
//         this.toast.success('Customer deleted.');
//         this.load();
//       },
//     });
//   }

//   closeOnBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('backdrop'))
//       this.showModal = false;
//   }

//   @HostListener('document:keydown.escape')
//   onEscape(): void {
//     if (this.showModal) this.showModal = false;
//   }

//   /* ---------------------------- filter / sort ---------------------------- */
//   setFilter(f: CustFilter): void {
//     this.filter = f;
//     this.refreshView();
//   }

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
//     this.refreshView();
//   }

//   sortIcon(k: SortKey): string {
//     if (this.sortKey !== k) return 'fa-sort';
//     return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
//   }

//   sortLabel(): string {
//     return (
//       {
//         fullName: 'name',
//         city: 'city',
//         createdAt: 'date added',
//         outstanding: 'outstanding',
//       }[this.sortKey as SortKey] || ''
//     );
//   }

//   private refreshView(): void {
//     const due = (c: Customer) => (Number(c.outstanding) || 0) > 0;
//     this.stats = {
//       dueCount: this.customers.filter(due).length,
//       clearCount: this.customers.filter((c) => !due(c)).length,
//       dueTotal: this.customers
//         .filter(due)
//         .reduce((s, c) => s + (Number(c.outstanding) || 0), 0),
//     };
//     let list = this.customers.filter(
//       (c) =>
//         this.filter === 'all' || (this.filter === 'due' ? due(c) : !due(c)),
//     );
//     const k = this.sortKey;
//     if (k) {
//       const dir = this.sortDir === 'asc' ? 1 : -1;
//       list = [...list].sort((a: any, b: any) => {
//         if (k === 'outstanding')
//           return ((Number(a[k]) || 0) - (Number(b[k]) || 0)) * dir;
//         if (k === 'createdAt')
//           return ((Date.parse(a[k]) || 0) - (Date.parse(b[k]) || 0)) * dir;
//         return (
//           String(a[k] || '').localeCompare(String(b[k] || ''), undefined, {
//             sensitivity: 'base',
//           }) * dir
//         );
//       });
//     }
//     this.visible = list;
//   }

//   initials(name: string): string {
//     const p = String(name || '')
//       .trim()
//       .split(/\s+/)
//       .filter(Boolean);
//     return ((p[0]?.[0] || '') + (p[1]?.[0] || '')).toUpperCase() || '?';
//   }
// }
// STS Frontend - Customers. Replace the WHOLE file with this content (Ctrl+A, then paste).
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../services/customer.service';
import { ToastService } from '../../services/toast.service';
import { Customer } from '../../models';
import { fmtDate, fmtMoney } from '../../shared/format.util';

type CustFilter = 'all' | 'due' | 'clear';
type SortKey = 'fullName' | 'city' | 'createdAt' | 'outstanding';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      :host {
        display: block;
        /* STS logo colour scheme: blue + orange (+ green for "settled", the one extra colour) */
        --brand-blue: #0b63c9;
        --brand-blue-deep: #0a4fa3;
        --brand-blue-dark: #0b2a55;
        --brand-orange: #ff6a00;
        --brand-orange-deep: #e05a00;
        --brand-orange-light: #ff9a4d;
        --ok: #1f9d6b;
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

      /* ---------- header ---------- */
      .head {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        padding: 20px 24px;
        margin-bottom: 18px;
        border-radius: 12px;
        color: #fff;
        background: var(--brand-blue-deep);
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
        color: rgba(255, 255, 255, 0.72);
      }
      .head .push {
        margin-left: auto;
      }
      .btn-add {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 18px;
        border-radius: 9px;
        font-weight: 700;
        font-size: 14px;
        color: #fff;
        background: var(--brand-orange);

        transition:
          background 0.15s,
          transform 0.15s;
      }
      .btn-add:hover {
        background: var(--brand-orange-deep);
        transform: translateY(-1px);
      }
      .btn-add:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }

      /* ---------- stat cards ---------- */
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 14px;
        margin-bottom: 18px;
      }
      .stat {
        all: unset;
        box-sizing: border-box;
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
      button.stat {
        cursor: pointer;
        transition:
          transform 0.18s,
          box-shadow 0.18s,
          border-color 0.18s;
      }
      button.stat:hover {
        transform: translateY(-3px);
        border-color: var(--tone);
        box-shadow: 0 10px 24px rgba(11, 42, 85, 0.16);
      }
      button.stat:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
      }
      button.stat.on {
        border-color: var(--tone);
        background: var(--tone-bg);
      }
      .stat.blue {
        --tone: var(--brand-blue);
        --tone-bg: rgba(11, 99, 201, 0.07);
      }
      .stat.orange {
        --tone: var(--brand-orange);
        --tone-bg: rgba(255, 106, 0, 0.08);
      }
      .stat.deep {
        --tone: var(--brand-orange-deep);
        --tone-bg: rgba(224, 90, 0, 0.08);
      }
      .stat.green {
        --tone: var(--ok);
        --tone-bg: rgba(31, 157, 107, 0.08);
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
        font-size: 24px;
        font-weight: 700;
        color: var(--t-ink);
        line-height: 1.25;
      }
      .stat .sub {
        font-size: 12px;
        color: var(--t-faint);
      }

      /* ---------- toolbar ---------- */
      .bar {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        padding: 14px 18px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-bottom: none;
        border-radius: 10px 10px 0 0;
      }
      .search {
        position: relative;
        flex: 1 1 280px;
        max-width: 420px;
      }
      .search > i.lens {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 13px;
        color: var(--t-faint);
      }
      .search input {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 34px 10px 34px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: var(--t-paper);
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background 0.15s;
      }
      .search input:focus {
        outline: none;
        background: #fff;
        border-color: var(--brand-blue);
        box-shadow: 0 0 0 3px rgba(11, 99, 201, 0.16);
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
      .chips {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .chip {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        padding: 7px 13px;
        border-radius: 99px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--t-soft);
        background: #fff;
        border: 1px solid var(--t-line);
        transition: all 0.15s;
      }
      .chip:hover {
        border-color: var(--brand-blue);
        color: var(--t-ink);
      }
      .chip:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
      }
      .chip.on {
        background: var(--brand-blue);
        color: #fff;
        border-color: var(--brand-blue);
      }
      .chip.on.due {
        background: var(--brand-orange);
        border-color: var(--brand-orange);
      }
      .chip.on.clear {
        background: var(--ok);
        border-color: var(--ok);
      }

      /* ---------- table ---------- */
      .card {
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 0 0 10px 10px;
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
        color: var(--brand-blue);
      }
      .th-btn:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
        border-radius: 3px;
      }
      .th-btn i {
        font-size: 10.5px;
        opacity: 0.45;
      }
      .th-btn i.act {
        opacity: 1;
        color: var(--brand-orange);
      }
      tbody tr.row {
        transition: background 0.12s;
      }
      tbody tr.row:hover {
        background: var(--t-paper);
      }
      tbody td {
        border-bottom: 1px solid var(--t-line-soft);
      }
      .who {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      .avatar {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        font-size: 13px;
        font-weight: 700;
        color: #fff;
        background: var(--brand-blue);
      }
      .who .nm {
        font-weight: 700;
        color: var(--t-ink);
      }
      .who .id {
        font-size: 11.5px;
        color: var(--t-faint);
        font-family: var(--font-mono);
      }
      .city i {
        color: var(--brand-orange);
        margin-right: 5px;
        font-size: 12px;
      }
      a.tel {
        color: var(--brand-blue);
        text-decoration: none;
        font-family: var(--font-mono);
        font-size: 13.5px;
      }
      a.tel:hover {
        text-decoration: underline;
      }
      a.tel i {
        margin-right: 6px;
        font-size: 11.5px;
      }
      .amt {
        display: inline-block;
        min-width: 70px;
        padding: 4px 11px;
        border-radius: 99px;
        font-family: var(--font-mono);
        font-weight: 700;
        font-size: 13px;
        text-align: right;
      }
      .amt.due {
        background: rgba(255, 106, 0, 0.14);
        color: var(--brand-orange-deep);
      }
      .amt.ok {
        background: rgba(31, 157, 107, 0.13);
        color: #157a52;
      }
      .acts {
        display: flex;
        gap: 6px;
        justify-content: flex-end;
        opacity: 0.55;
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
        color: var(--brand-blue);
        background: rgba(11, 99, 201, 0.09);
        transition: all 0.15s;
      }
      .ibtn:hover {
        background: var(--brand-blue);
        color: #fff;
      }
      .ibtn.del {
        color: var(--brand-orange-deep);
        background: rgba(255, 106, 0, 0.1);
      }
      .ibtn.del:hover {
        background: var(--brand-orange-deep);
        color: #fff;
      }
      .ibtn:focus-visible {
        outline: 2px solid var(--brand-orange);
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

      /* ---------- skeleton / empty ---------- */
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
        padding: 38px 20px;
        text-align: center;
        color: var(--t-faint);
        font-size: 14px;
      }
      .none i {
        display: block;
        font-size: 30px;
        margin-bottom: 10px;
        color: var(--brand-orange);
        opacity: 0.75;
      }
      .none button {
        all: unset;
        cursor: pointer;
        margin-top: 10px;
        font-weight: 700;
        color: var(--brand-blue);
        text-decoration: underline;
      }

      /* ---------- modal ---------- */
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
        max-width: 520px;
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
        background: var(--brand-blue-deep);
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
      .dlg-head p {
        margin: 1px 0 0;
        font-size: 12px;
        color: rgba(255, 255, 255, 0.7);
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
        background: rgba(255, 255, 255, 0.18);
      }
      .dlg-body {
        padding: 20px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }
      .dlg-body .full {
        grid-column: 1 / -1;
      }
      .dlg-body label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.3px;
        color: var(--t-soft);
        margin-bottom: 6px;
      }
      .dlg-body label b {
        color: var(--brand-orange-deep);
      }
      .dlg-body input {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: #fff;
        transition:
          border-color 0.15s,
          box-shadow 0.15s;
      }
      .dlg-body input:focus {
        outline: none;
        border-color: var(--brand-blue);
        box-shadow: 0 0 0 3px rgba(11, 99, 201, 0.16);
      }
      .dlg-body input.bad {
        border-color: var(--brand-orange);
        box-shadow: 0 0 0 3px rgba(255, 106, 0, 0.18);
      }
      .dlg-body .msg {
        margin-top: 5px;
        font-size: 11.5px;
        color: var(--brand-orange-deep);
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
        border-color: var(--brand-blue);
        color: var(--brand-blue);
      }
      .b.go {
        color: #fff;
        background: var(--brand-orange);
        box-shadow: 0 3px 10px rgba(255, 106, 0, 0.35);
      }
      .b.go:hover {
        background: var(--brand-orange-deep);
      }
      .b[disabled] {
        opacity: 0.6;
        cursor: progress;
      }
      .b:focus-visible {
        outline: 2px solid var(--brand-blue);
        outline-offset: 2px;
      }

      @media (max-width: 800px) {
        .col-hide {
          display: none;
        }
        .head .push {
          margin-left: 0;
          width: 100%;
        }
        .btn-add {
          width: 100%;
          justify-content: center;
        }
        .search {
          max-width: none;
        }
        .dlg-body {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
  template: `
    <!-- ============ HEADER ============ -->
    <section class="head">
      <span class="ico"><i class="fa-solid fa-users"></i></span>
      <div>
        <h2>Customers</h2>
        <p>Add, search and manage your customer accounts.</p>
      </div>
      <span class="push">
        <button type="button" class="btn-add" (click)="openAdd()">
          <i class="fa-solid fa-user-plus"></i> Add Customer
        </button>
      </span>
    </section>

    <!-- ============ STATS (click to filter) ============ -->
    <div class="stats">
      <button
        type="button"
        class="stat blue"
        [class.on]="filter === 'all'"
        (click)="setFilter('all')"
      >
        <span class="lbl"><i class="fa-solid fa-users"></i> Customers</span>
        <span class="val">{{ customers.length }}</span>
        <span class="sub">{{
          search.trim() ? 'matching your search' : 'registered accounts'
        }}</span>
      </button>
      <button
        type="button"
        class="stat orange"
        [class.on]="filter === 'due'"
        (click)="setFilter('due')"
      >
        <span class="lbl"
          ><i class="fa-solid fa-hourglass-half"></i> With Outstanding</span
        >
        <span class="val">{{ stats.dueCount }}</span>
        <span class="sub">click to show only these</span>
      </button>
      <button
        type="button"
        class="stat green"
        [class.on]="filter === 'clear'"
        (click)="setFilter('clear')"
      >
        <span class="lbl"
          ><i class="fa-solid fa-circle-check"></i> Settled</span
        >
        <span class="val">{{ stats.clearCount }}</span>
        <span class="sub">nothing outstanding</span>
      </button>
      <div class="stat deep">
        <span class="lbl"
          ><i class="fa-solid fa-sack-dollar"></i> Total Outstanding</span
        >
        <span class="val">{{ fmtMoney(stats.dueTotal) }}</span>
        <span class="sub"
          >across {{ stats.dueCount }} customer{{
            stats.dueCount === 1 ? '' : 's'
          }}</span
        >
      </div>
    </div>

    <!-- ============ SEARCH + FILTERS ============ -->
    <div class="bar">
      <label class="search">
        <i class="fa-solid fa-magnifying-glass lens"></i>
        <input
          type="text"
          [(ngModel)]="search"
          (ngModelChange)="onSearch()"
          placeholder="Search by name, city or phone…"
          aria-label="Search customers"
        />
        <button
          type="button"
          class="clear"
          *ngIf="search"
          title="Clear search"
          aria-label="Clear search"
          (click)="clearSearch()"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </label>
      <div class="chips" aria-label="Filter customers">
        <button
          type="button"
          class="chip"
          [class.on]="filter === 'all'"
          (click)="setFilter('all')"
        >
          All
        </button>
        <button
          type="button"
          class="chip due"
          [class.on]="filter === 'due'"
          (click)="setFilter('due')"
        >
          With outstanding
        </button>
        <button
          type="button"
          class="chip clear"
          [class.on]="filter === 'clear'"
          (click)="setFilter('clear')"
        >
          Settled
        </button>
      </div>
    </div>

    <!-- ============ TABLE ============ -->
    <div class="card">
      <div class="table-wrap" [class.dim]="loading && customers.length">
        <table>
          <thead>
            <tr>
              <th>
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortBy('fullName')"
                >
                  Customer
                  <i
                    class="fa-solid"
                    [ngClass]="sortIcon('fullName')"
                    [class.act]="sortKey === 'fullName'"
                  ></i>
                </button>
              </th>
              <th>
                <button type="button" class="th-btn" (click)="sortBy('city')">
                  City
                  <i
                    class="fa-solid"
                    [ngClass]="sortIcon('city')"
                    [class.act]="sortKey === 'city'"
                  ></i>
                </button>
              </th>
              <th>Phone</th>
              <th class="col-hide">
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortBy('createdAt')"
                >
                  Added
                  <i
                    class="fa-solid"
                    [ngClass]="sortIcon('createdAt')"
                    [class.act]="sortKey === 'createdAt'"
                  ></i>
                </button>
              </th>
              <th class="right">
                <button
                  type="button"
                  class="th-btn"
                  (click)="sortBy('outstanding')"
                >
                  Outstanding
                  <i
                    class="fa-solid"
                    [ngClass]="sortIcon('outstanding')"
                    [class.act]="sortKey === 'outstanding'"
                  ></i>
                </button>
              </th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr class="row" *ngFor="let c of visible; trackBy: trackById">
              <td>
                <div class="who">
                  <span class="avatar">{{ initials(c.fullName) }}</span>
                  <div>
                    <div class="nm">{{ c.fullName }}</div>
                    <div class="id">{{ c.displayId }}</div>
                  </div>
                </div>
              </td>
              <td class="city">
                <i class="fa-solid fa-location-dot"></i>{{ c.city }}
              </td>
              <td>
                <a class="tel" [href]="'tel:' + c.phone"
                  ><i class="fa-solid fa-phone"></i>{{ c.phone }}</a
                >
              </td>
              <td class="col-hide">{{ fmtDate(c.createdAt) }}</td>
              <td class="right">
                <span
                  class="amt"
                  [ngClass]="(c.outstanding || 0) > 0 ? 'due' : 'ok'"
                  >{{ fmtMoney(c.outstanding) }}</span
                >
              </td>
              <td>
                <div class="acts">
                  <button
                    type="button"
                    class="ibtn"
                    title="Edit"
                    aria-label="Edit customer"
                    (click)="openEdit(c)"
                  >
                    <i class="fa-solid fa-pen"></i>
                  </button>
                  <button
                    type="button"
                    class="ibtn del"
                    title="Delete"
                    aria-label="Delete customer"
                    (click)="remove(c)"
                  >
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              </td>
            </tr>

            <!-- loading skeleton (first load only) -->
            <ng-container *ngIf="loading && !customers.length">
              <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                <td><div class="skel" style="width:70%"></div></td>
                <td><div class="skel" style="width:60%"></div></td>
                <td><div class="skel" style="width:70%"></div></td>
                <td class="col-hide">
                  <div class="skel" style="width:60%"></div>
                </td>
                <td>
                  <div class="skel" style="width:50%;margin-left:auto"></div>
                </td>
                <td></td>
              </tr>
            </ng-container>
          </tbody>
        </table>

        <div class="none" *ngIf="!loading && !customers.length">
          <i class="fa-solid fa-user-group"></i>
          {{
            search.trim()
              ? 'No customers match your search.'
              : 'No customers found.'
          }}<br />
          <button type="button" *ngIf="search.trim()" (click)="clearSearch()">
            Clear search
          </button>
          <button type="button" *ngIf="!search.trim()" (click)="openAdd()">
            + Add your first customer
          </button>
        </div>
        <div
          class="none"
          *ngIf="!loading && customers.length && !visible.length"
        >
          <i class="fa-solid fa-filter-circle-xmark"></i>
          No customers in this filter.<br />
          <button type="button" (click)="setFilter('all')">
            Show all customers
          </button>
        </div>
      </div>
      <div class="foot" *ngIf="customers.length">
        <span
          >Showing {{ visible.length }} of
          {{ customers.length }} customers</span
        >
        <span *ngIf="sortKey"
          >Sorted by {{ sortLabel() }} ({{
            sortDir === 'asc' ? 'A → Z / low → high' : 'Z → A / high → low'
          }})</span
        >
      </div>
    </div>

    <!-- ============ ADD / EDIT MODAL ============ -->
    <div class="backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div
        class="dlg"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="editing ? 'Edit Customer' : 'Add Customer'"
      >
        <div class="dlg-head">
          <span class="ico"
            ><i
              class="fa-solid"
              [ngClass]="editing ? 'fa-user-pen' : 'fa-user-plus'"
            ></i
          ></span>
          <div>
            <h3>{{ editing ? 'Edit Customer' : 'Add Customer' }}</h3>
            <p>All fields are required.</p>
          </div>
          <button
            type="button"
            class="x"
            aria-label="Close"
            (click)="showModal = false"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="dlg-body">
          <div class="full">
            <label>Full Name <b>*</b></label>
            <input
              [(ngModel)]="form.fullName"
              [class.bad]="tried && !form.fullName.trim()"
              placeholder="e.g. Waqas Traders"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !form.fullName.trim()">
              Enter the customer's name.
            </div>
          </div>
          <div>
            <label>City <b>*</b></label>
            <input
              [(ngModel)]="form.city"
              [class.bad]="tried && !form.city.trim()"
              placeholder="e.g. Lahore"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !form.city.trim()">
              Enter the city.
            </div>
          </div>
          <div>
            <label>Phone Number <b>*</b></label>
            <input
              [(ngModel)]="form.phone"
              [class.bad]="tried && !form.phone.trim()"
              placeholder="03xx-xxxxxxx"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !form.phone.trim()">
              Enter the phone number.
            </div>
          </div>
        </div>
        <div class="dlg-foot">
          <button type="button" class="b ghost" (click)="showModal = false">
            Cancel
          </button>
          <button
            type="button"
            class="b go"
            [disabled]="saving"
            (click)="save()"
          >
            {{ saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Customer' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class CustomersComponent implements OnInit, OnDestroy {
  customers: Customer[] = [];
  search = '';
  loading = true;
  saving = false;
  showModal = false;
  editing: Customer | null = null;
  form: { fullName: string; city: string; phone: string } = {
    fullName: '',
    city: '',
    phone: '',
  };
  private searchTimeout: any;

  fmtDate = fmtDate;
  fmtMoney = fmtMoney;

  /* ---- view state (client-side filter / sort over the loaded list) ---- */
  filter: CustFilter = 'all';
  sortKey: SortKey | '' = '';
  sortDir: 'asc' | 'desc' = 'asc';
  visible: Customer[] = [];
  stats = { dueCount: 0, clearCount: 0, dueTotal: 0 };
  /** true after a failed Save attempt, so empty fields are highlighted */
  tried = false;

  constructor(
    private customerService: CustomerService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  ngOnDestroy(): void {
    clearTimeout(this.searchTimeout);
  }

  trackById(_i: number, c: { _id: string }): string {
    return c._id;
  }

  load(): void {
    this.loading = true;
    this.customerService.list(this.search).subscribe({
      next: (res) => {
        this.customers = res.data;
        this.loading = false;
        this.refreshView();
      },
      error: () => (this.loading = false),
    });
  }

  onSearch(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => this.load(), 300);
  }

  clearSearch(): void {
    clearTimeout(this.searchTimeout);
    this.search = '';
    this.load();
  }

  openAdd(): void {
    this.editing = null;
    this.form = { fullName: '', city: '', phone: '' };
    this.tried = false;
    this.showModal = true;
  }

  openEdit(c: Customer): void {
    this.editing = c;
    this.form = { fullName: c.fullName, city: c.city, phone: c.phone };
    this.tried = false;
    this.showModal = true;
  }

  save(): void {
    if (this.saving) return;
    if (
      !this.form.fullName.trim() ||
      !this.form.city.trim() ||
      !this.form.phone.trim()
    ) {
      this.tried = true;
      this.toast.error('Please fill in all fields.');
      return;
    }
    this.saving = true;
    const obs = this.editing
      ? this.customerService.update(this.editing._id, this.form)
      : this.customerService.create(this.form);

    obs.subscribe({
      next: () => {
        this.saving = false;
        this.showModal = false;
        this.toast.success(
          this.editing ? 'Customer updated.' : 'Customer added.',
        );
        this.load();
      },
      error: () => (this.saving = false),
    });
  }

  remove(c: Customer): void {
    if (
      !confirm(
        'Delete this customer? Their bill history will remain but will no longer link to an active account.',
      )
    )
      return;
    this.customerService.delete(c._id).subscribe({
      next: () => {
        this.toast.success('Customer deleted.');
        this.load();
      },
    });
  }

  closeOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('backdrop'))
      this.showModal = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.showModal) this.showModal = false;
  }

  /* ---------------------------- filter / sort ---------------------------- */
  setFilter(f: CustFilter): void {
    this.filter = f;
    this.refreshView();
  }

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
        fullName: 'name',
        city: 'city',
        createdAt: 'date added',
        outstanding: 'outstanding',
      }[this.sortKey as SortKey] || ''
    );
  }

  private refreshView(): void {
    const due = (c: Customer) => (Number(c.outstanding) || 0) > 0;
    this.stats = {
      dueCount: this.customers.filter(due).length,
      clearCount: this.customers.filter((c) => !due(c)).length,
      dueTotal: this.customers
        .filter(due)
        .reduce((s, c) => s + (Number(c.outstanding) || 0), 0),
    };
    let list = this.customers.filter(
      (c) =>
        this.filter === 'all' || (this.filter === 'due' ? due(c) : !due(c)),
    );
    const k = this.sortKey;
    if (k) {
      const dir = this.sortDir === 'asc' ? 1 : -1;
      list = [...list].sort((a: any, b: any) => {
        if (k === 'outstanding')
          return ((Number(a[k]) || 0) - (Number(b[k]) || 0)) * dir;
        if (k === 'createdAt')
          return ((Date.parse(a[k]) || 0) - (Date.parse(b[k]) || 0)) * dir;
        return (
          String(a[k] || '').localeCompare(String(b[k] || ''), undefined, {
            sensitivity: 'base',
          }) * dir
        );
      });
    }
    this.visible = list;
  }

  initials(name: string): string {
    const p = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return ((p[0]?.[0] || '') + (p[1]?.[0] || '')).toUpperCase() || '?';
  }
}
