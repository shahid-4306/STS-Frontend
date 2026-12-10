// // import { Component, OnInit, ViewChild } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { ActivatedRoute, Router, RouterLink } from '@angular/router';
// // import { PurchaseService, newRequestId } from '../../services/purchase.service';
// // import { ToastService } from '../../services/toast.service';
// // import {
// //   PAYMENT_METHODS,
// //   PurchaseContext,
// //   PurchaseInvoice,
// //   Supplier,
// // } from '../../models/purchase.models';
// // import { PurchaseInvoiceViewComponent } from '../../components/purchase-invoice-view/purchase-invoice-view.component';
// // import { todayIso } from '../../shared/format.util';
// // import { fmtMoney } from '../../shared/purchase-format.util';

// // interface Row {
// //   uid: number;
// //   bagName: string;
// //   rate: number | null;
// //   quantity: number | null;
// // }
// // const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

// // @Component({
// //   selector: 'app-purchase-entry',
// //   standalone: true,
// //   imports: [
// //     CommonModule,
// //     FormsModule,
// //     RouterLink,
// //     PurchaseInvoiceViewComponent,
// //   ],
// //   styles: [
// //     `
// //       .prow {
// //         display: grid;
// //         grid-template-columns: 34px 2.4fr 1fr 1fr 1.1fr 32px;
// //         gap: 10px;
// //         align-items: center;
// //         padding: 10px 0;
// //         border-bottom: 1px solid var(--line-soft);
// //       }
// //       .prow.head {
// //         font-size: 12px;
// //         text-transform: uppercase;
// //         font-weight: 800;
// //         letter-spacing: 0.5px;
// //         border-bottom: 2px solid var(--line);
// //       }
// //       .prow input {
// //         padding: 7px 9px;
// //         border: 1.5px solid var(--line);
// //         border-radius: var(--radius);
// //         width: 100%;
// //         min-width: 0;
// //         background: var(--white);
// //       }
// //       .prow .tot {
// //         text-align: right;
// //         font-family: var(--font-mono);
// //         font-weight: 600;
// //       }
// //       .ro input {
// //         background: var(--paper-2);
// //         color: var(--ink-soft);
// //       }
// //       .warn {
// //         color: var(--rust);
// //         font-size: 13px;
// //       }
// //       @media (max-width: 700px) {
// //         .prow {
// //           grid-template-columns: 24px 1.6fr 1fr 1fr 1fr 28px;
// //           gap: 6px;
// //         }
// //       }
// //     `,
// //   ],
// //   template: `
// //     <ng-container *ngIf="!saved; else done">
// //       <div class="grid-2">
// //         <div>
// //           <div class="panel">
// //             <div class="panel-head">
// //               <h3>
// //                 {{
// //                   editId
// //                     ? 'Edit Purchase ' + editInvoice?.displayId
// //                     : 'Supplier'
// //                 }}
// //               </h3>
// //             </div>
// //             <div class="panel-body pad">
// //               <div class="form-grid">
// //                 <div class="field full">
// //                   <label>Supplier</label>
// //                   <select
// //                     [(ngModel)]="supplierId"
// //                     (ngModelChange)="onSupplier()"
// //                     [disabled]="!!editId"
// //                   >
// //                     <option value="">— select supplier —</option>
// //                     <option *ngFor="let s of suppliers" [value]="s._id">
// //                       {{ s.fullName }} · {{ s.city }}
// //                     </option>
// //                   </select>
// //                   <div class="hint" *ngIf="!suppliers.length">
// //                     No suppliers yet —
// //                     <a routerLink="/suppliers" style="text-decoration:underline"
// //                       >add a supplier</a
// //                     >
// //                     first.
// //                   </div>
// //                 </div>
// //                 <div class="field ro">
// //                   <label>Name</label
// //                   ><input
// //                     type="text"
// //                     [value]="ctx?.supplier?.fullName || ''"
// //                     disabled
// //                   />
// //                 </div>
// //                 <div class="field ro">
// //                   <label>City</label
// //                   ><input
// //                     type="text"
// //                     [value]="ctx?.supplier?.city || ''"
// //                     disabled
// //                   />
// //                 </div>
// //                 <div class="field ro">
// //                   <label>Phone Number</label
// //                   ><input
// //                     type="text"
// //                     [value]="ctx?.supplier?.phone || ''"
// //                     disabled
// //                   />
// //                 </div>
// //                 <div class="field">
// //                   <label>Purchase Date</label
// //                   ><input type="date" [(ngModel)]="date" />
// //                 </div>
// //               </div>
// //             </div>
// //           </div>

// //           <div class="panel" style="margin-top:18px">
// //             <div class="panel-head">
// //               <h3>Products</h3>
// //               <button class="btn btn-outline btn-sm" (click)="addRow()">
// //                 + Add Product
// //               </button>
// //             </div>
// //             <div class="panel-body pad">
// //               <div class="prow head">
// //                 <span>#</span><span>Bag Name</span><span>Rate</span
// //                 ><span>Quantity</span><span style="text-align:right">Total</span
// //                 ><span></span>
// //               </div>
// //               <div
// //                 class="prow"
// //                 *ngFor="let r of rows; let i = index; trackBy: trackRow"
// //               >
// //                 <span class="muted">{{ i + 1 }}</span>
// //                 <input
// //                   type="text"
// //                   placeholder="e.g. PP Bag 50kg"
// //                   maxlength="120"
// //                   [(ngModel)]="r.bagName"
// //                 />
// //                 <input
// //                   type="number"
// //                   min="0"
// //                   step="0.01"
// //                   placeholder="0"
// //                   [(ngModel)]="r.rate"
// //                 />
// //                 <input
// //                   type="number"
// //                   min="0"
// //                   step="any"
// //                   placeholder="0"
// //                   [(ngModel)]="r.quantity"
// //                 />
// //                 <span class="tot">{{ fmtMoney(lineTotal(r)) }}</span>
// //                 <button
// //                   class="icon-btn danger"
// //                   title="Remove row"
// //                   [disabled]="rows.length === 1"
// //                   (click)="removeRow(i)"
// //                 >
// //                   <i class="fa-solid fa-xmark"></i>
// //                 </button>
// //               </div>
// //               <div class="field" style="margin-top:14px">
// //                 <label>Remarks <span class="muted">(optional)</span></label>
// //                 <input type="text" maxlength="1000" [(ngModel)]="remarks" />
// //               </div>
// //             </div>
// //           </div>

// //           <div class="panel" style="margin-top:18px" *ngIf="!editId">
// //             <div class="panel-head">
// //               <h3>
// //                 Payment
// //                 <span class="muted" style="font-weight:400;font-size:12px"
// //                   >(optional — leave amount empty for no payment)</span
// //                 >
// //               </h3>
// //             </div>
// //             <div class="panel-body pad">
// //               <p
// //                 class="warn"
// //                 *ngIf="
// //                   ctx &&
// //                   (!ctx.companyAccounts.length || !ctx.supplierAccounts.length)
// //                 "
// //               >
// //                 To pay now you need a company (sender) account and a receiver
// //                 account for this supplier.
// //                 <a
// //                   routerLink="/purchase-accounts"
// //                   style="text-decoration:underline"
// //                   >Add accounts</a
// //                 >
// //               </p>
// //               <div class="form-grid">
// //                 <div class="field">
// //                   <label>Payment Amount</label
// //                   ><input
// //                     type="number"
// //                     min="0"
// //                     step="0.01"
// //                     [(ngModel)]="pay.amount"
// //                   />
// //                 </div>
// //                 <div class="field">
// //                   <label>Payment Date</label
// //                   ><input type="date" [min]="date" [(ngModel)]="pay.date" />
// //                 </div>
// //                 <div class="field">
// //                   <label>Sender Account (ours)</label>
// //                   <select [(ngModel)]="pay.senderAccountId">
// //                     <option value="">— select —</option>
// //                     <option
// //                       *ngFor="let a of ctx?.companyAccounts || []"
// //                       [value]="a._id"
// //                     >
// //                       {{ a.title }}{{ a.bankName ? ' · ' + a.bankName : '' }}
// //                     </option>
// //                   </select>
// //                 </div>
// //                 <div class="field">
// //                   <label>Receiver Account (supplier)</label>
// //                   <select [(ngModel)]="pay.receiverAccountId">
// //                     <option value="">— select —</option>
// //                     <option
// //                       *ngFor="let a of ctx?.supplierAccounts || []"
// //                       [value]="a._id"
// //                     >
// //                       {{ a.title }}{{ a.bankName ? ' · ' + a.bankName : '' }}
// //                     </option>
// //                   </select>
// //                 </div>
// //                 <div class="field">
// //                   <label>Payment Method</label>
// //                   <select [(ngModel)]="pay.method">
// //                     <option *ngFor="let m of methods" [value]="m">
// //                       {{ m }}
// //                     </option>
// //                   </select>
// //                 </div>
// //                 <div class="field">
// //                   <label
// //                     >Reference / Cheque / Txn no.
// //                     <span class="muted">(optional)</span></label
// //                   >
// //                   <input
// //                     type="text"
// //                     maxlength="200"
// //                     [(ngModel)]="pay.reference"
// //                   />
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //           <p
// //             class="muted"
// //             *ngIf="editId"
// //             style="margin-top:14px;font-size:12.5px"
// //           >
// //             Payments are managed from
// //             <a routerLink="/purchase-history" style="text-decoration:underline"
// //               >Billing History</a
// //             >
// //             or
// //             <a routerLink="/purchase-payments" style="text-decoration:underline"
// //               >Payment History</a
// //             >.
// //           </p>
// //         </div>

// //         <div>
// //           <div class="panel">
// //             <div class="panel-head"><h3>Invoice Summary</h3></div>
// //             <div class="panel-body pad">
// //               <div class="summary-line">
// //                 <span>Subtotal</span
// //                 ><span class="v">{{ fmtMoney(subtotal()) }}</span>
// //               </div>
// //               <div class="summary-line" *ngIf="prev() > 0">
// //                 <span>Previous Balance (arrears)</span
// //                 ><span class="v">{{ fmtMoney(prev()) }}</span>
// //               </div>
// //               <div class="summary-line" *ngIf="prev() < 0">
// //                 <span>Previous Advance</span
// //                 ><span class="v">{{ fmtMoney(-prev()) }}</span>
// //               </div>
// //               <div class="summary-line" *ngIf="advAdj() > 0">
// //                 <span>Advance Adjusted</span
// //                 ><span class="v">− {{ fmtMoney(advAdj()) }}</span>
// //               </div>
// //               <div class="summary-line total">
// //                 <span>Grand Total</span
// //                 ><span class="v">{{ fmtMoney(grand()) }}</span>
// //               </div>
// //               <div class="summary-line">
// //                 <span>Payment Now</span
// //                 ><span class="v">{{ fmtMoney(payNow()) }}</span>
// //               </div>
// //               <div
// //                 class="summary-line total"
// //                 [style.color]="
// //                   outstanding() > 0
// //                     ? 'var(--rust)'
// //                     : outstanding() < 0
// //                       ? 'var(--green)'
// //                       : ''
// //                 "
// //               >
// //                 <span>{{
// //                   outstanding() < 0 ? 'Final Advance' : 'Final Outstanding'
// //                 }}</span
// //                 ><span class="v">{{
// //                   fmtMoney(outstanding() < 0 ? -outstanding() : outstanding())
// //                 }}</span>
// //               </div>
// //               <p class="muted" style="font-size:11.5px;margin-top:10px">
// //                 Previous balance is read live from the supplier ledger. The
// //                 saved invoice shows the figures calculated by the server.
// //               </p>
// //               <button
// //                 class="btn btn-primary btn-block"
// //                 style="margin-top:14px"
// //                 [disabled]="saving"
// //                 (click)="save()"
// //               >
// //                 {{ editId ? 'Save Changes' : 'Save Purchase' }}
// //               </button>
// //               <button
// //                 class="btn btn-outline btn-block"
// //                 style="margin-top:8px"
// //                 *ngIf="editId"
// //                 routerLink="/purchase-history"
// //               >
// //                 Cancel
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <ng-template #done>
// //       <div class="toolbar">
// //         <div class="left">
// //           <strong style="color:var(--green)"
// //             ><i class="fa-solid fa-circle-check"></i>
// //             {{ editId ? 'Purchase updated' : 'Purchase saved' }}</strong
// //           >
// //         </div>
// //         <div style="display:flex;gap:8px">
// //           <button class="btn btn-outline" (click)="view.print()">Print</button>
// //           <button class="btn btn-outline" routerLink="/purchase-history">
// //             Billing History
// //           </button>
// //           <button class="btn btn-primary" (click)="reset()" *ngIf="!editId">
// //             + New Purchase
// //           </button>
// //         </div>
// //       </div>
// //       <app-purchase-invoice-view
// //         #view
// //         [invoice]="saved"
// //       ></app-purchase-invoice-view>
// //     </ng-template>
// //   `,
// // })
// // export class PurchaseEntryComponent implements OnInit {
// //   @ViewChild('view') view!: PurchaseInvoiceViewComponent;
// //   suppliers: Supplier[] = [];
// //   ctx: PurchaseContext | null = null;
// //   supplierId = '';
// //   date = todayIso();
// //   remarks = '';
// //   rows: Row[] = [];
// //   pay = {
// //     amount: null as number | null,
// //     date: todayIso(),
// //     method: 'Bank Transfer',
// //     senderAccountId: '',
// //     receiverAccountId: '',
// //     reference: '',
// //   };
// //   methods = PAYMENT_METHODS;
// //   saving = false;
// //   saved: PurchaseInvoice | null = null;
// //   editId = '';
// //   editInvoice: PurchaseInvoice | null = null;
// //   private uid = 0;
// //   private requestId = newRequestId();
// //   fmtMoney = fmtMoney;

// //   constructor(
// //     private svc: PurchaseService,
// //     private toast: ToastService,
// //     private route: ActivatedRoute,
// //     private router: Router,
// //   ) {}

// //   ngOnInit(): void {
// //     this.addRow();
// //     this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
// //     const id = this.route.snapshot.paramMap.get('id');
// //     if (id) {
// //       this.editId = id;
// //       this.svc.purchase(id).subscribe((r) => {
// //         const inv = r.data;
// //         if (inv.status === 'void') {
// //           this.toast.error('This purchase was deleted.');
// //           this.router.navigate(['/purchase-history']);
// //           return;
// //         }
// //         this.editInvoice = inv;
// //         this.supplierId = inv.supplierId;
// //         this.date = inv.dayKey;
// //         this.remarks = inv.remarks;
// //         this.rows = inv.items.map((it) => ({
// //           uid: ++this.uid,
// //           bagName: it.bagName,
// //           rate: it.rate,
// //           quantity: it.quantity,
// //         }));
// //         this.svc.context(inv.supplierId).subscribe((c) => (this.ctx = c.data));
// //       });
// //     }
// //   }

// //   trackRow(_: number, r: Row) {
// //     return r.uid;
// //   }
// //   addRow(): void {
// //     this.rows.push({
// //       uid: ++this.uid,
// //       bagName: '',
// //       rate: null,
// //       quantity: null,
// //     });
// //   }
// //   removeRow(i: number): void {
// //     if (this.rows.length > 1) this.rows.splice(i, 1);
// //   }

// //   onSupplier(): void {
// //     this.ctx = null;
// //     this.pay.senderAccountId = '';
// //     this.pay.receiverAccountId = '';
// //     if (!this.supplierId) return;
// //     this.svc.context(this.supplierId).subscribe((r) => {
// //       this.ctx = r.data;
// //       if (r.data.companyAccounts.length === 1)
// //         this.pay.senderAccountId = r.data.companyAccounts[0]._id;
// //       if (r.data.supplierAccounts.length === 1)
// //         this.pay.receiverAccountId = r.data.supplierAccounts[0]._id;
// //     });
// //   }

// //   /* live preview only - the server recomputes and returns the authoritative figures */
// //   lineTotal(r: Row): number {
// //     return r2((Number(r.rate) || 0) * (Number(r.quantity) || 0));
// //   }
// //   subtotal(): number {
// //     return r2(this.rows.reduce((s, r) => s + this.lineTotal(r), 0));
// //   }
// //   prev(): number {
// //     return this.editId
// //       ? (this.editInvoice?.previousBalance ?? 0)
// //       : (this.ctx?.supplier.balance ?? 0);
// //   }
// //   advAdj(): number {
// //     return r2(Math.min(Math.max(-this.prev(), 0), this.subtotal()));
// //   }
// //   grand(): number {
// //     return r2(Math.max(this.prev() + this.subtotal(), 0));
// //   }
// //   payNow(): number {
// //     return this.editId
// //       ? (this.editInvoice?.paidAmount ?? 0)
// //       : Number(this.pay.amount) > 0
// //         ? r2(Number(this.pay.amount))
// //         : 0;
// //   }
// //   outstanding(): number {
// //     return r2(this.prev() + this.subtotal() - this.payNow());
// //   }

// //   save(): void {
// //     if (this.saving) return;
// //     if (!this.supplierId) return this.toast.error('Select a supplier.');
// //     for (const [i, r] of this.rows.entries()) {
// //       if (!r.bagName.trim())
// //         return this.toast.error(`Row ${i + 1}: enter the bag name.`);
// //       if (!(Number(r.rate) > 0))
// //         return this.toast.error(
// //           `Row ${i + 1}: enter a rate greater than zero.`,
// //         );
// //       if (!(Number(r.quantity) > 0))
// //         return this.toast.error(
// //           `Row ${i + 1}: enter a quantity greater than zero.`,
// //         );
// //     }
// //     const items = this.rows.map((r) => ({
// //       bagName: r.bagName.trim(),
// //       rate: Number(r.rate),
// //       quantity: Number(r.quantity),
// //     }));
// //     const wantsPay = !this.editId && Number(this.pay.amount) > 0;
// //     if (wantsPay && (!this.pay.senderAccountId || !this.pay.receiverAccountId))
// //       return this.toast.error(
// //         'Select the sender and receiver accounts for the payment.',
// //       );
// //     this.saving = true;
// //     const done = {
// //       next: (res: { data: PurchaseInvoice }) => {
// //         this.saving = false;
// //         this.saved = res.data;
// //         this.toast.success(
// //           this.editId ? 'Purchase updated.' : 'Purchase saved.',
// //         );
// //       },
// //       error: () => (this.saving = false),
// //     };
// //     if (this.editId) {
// //       this.svc
// //         .updatePurchase(this.editId, {
// //           date: this.date,
// //           items,
// //           remarks: this.remarks,
// //           expectedRevision: this.editInvoice?.revision,
// //         })
// //         .subscribe(done);
// //     } else {
// //       const body: any = {
// //         supplierId: this.supplierId,
// //         date: this.date,
// //         items,
// //         remarks: this.remarks,
// //         clientRequestId: this.requestId,
// //       };
// //       if (wantsPay)
// //         body.payment = {
// //           amount: Number(this.pay.amount),
// //           date: this.pay.date || this.date,
// //           method: this.pay.method,
// //           senderAccountId: this.pay.senderAccountId,
// //           receiverAccountId: this.pay.receiverAccountId,
// //           reference: this.pay.reference,
// //         };
// //       this.svc.createPurchase(body).subscribe(done);
// //     }
// //   }

// //   reset(): void {
// //     this.saved = null;
// //     this.rows = [];
// //     this.addRow();
// //     this.remarks = '';
// //     this.date = todayIso();
// //     this.pay = {
// //       amount: null,
// //       date: todayIso(),
// //       method: 'Bank Transfer',
// //       senderAccountId: '',
// //       receiverAccountId: '',
// //       reference: '',
// //     };
// //     this.requestId = newRequestId();
// //     this.supplierId = '';
// //     this.ctx = null;
// //   }
// // }
// import { Component, OnInit, ViewChild } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ActivatedRoute, Router, RouterLink } from '@angular/router';
// import { PurchaseService, newRequestId } from '../../services/purchase.service';
// import { ToastService } from '../../services/toast.service';
// import {
//   PAYMENT_METHODS,
//   PurchaseContext,
//   PurchaseInvoice,
//   Supplier,
// } from '../../models/purchase.models';
// import { PurchaseInvoiceViewComponent } from '../../components/purchase-invoice-view/purchase-invoice-view.component';
// import { AccountTransactionBoxComponent } from '../../components/account-transaction-box/account-transaction-box.component';
// import { todayIso } from '../../shared/format.util';
// import { fmtMoney } from '../../shared/purchase-format.util';

// interface Row {
//   uid: number;
//   bagName: string;
//   rate: number | null;
//   quantity: number | null;
// }
// const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

// @Component({
//   selector: 'app-purchase-entry',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     RouterLink,
//     PurchaseInvoiceViewComponent,
//     AccountTransactionBoxComponent,
//   ],
//   styles: [
//     `
//       .prow {
//         display: grid;
//         grid-template-columns: 34px 2.4fr 1fr 1fr 1.1fr 32px;
//         gap: 10px;
//         align-items: center;
//         padding: 10px 0;
//         border-bottom: 1px solid var(--line-soft);
//       }
//       .prow.head {
//         font-size: 12px;
//         text-transform: uppercase;
//         font-weight: 800;
//         letter-spacing: 0.5px;
//         border-bottom: 2px solid var(--line);
//       }
//       .prow input {
//         padding: 7px 9px;
//         border: 1.5px solid var(--line);
//         border-radius: var(--radius);
//         width: 100%;
//         min-width: 0;
//         background: var(--white);
//       }
//       .prow .tot {
//         text-align: right;
//         font-family: var(--font-mono);
//         font-weight: 600;
//       }
//       .ro input {
//         background: var(--paper-2);
//         color: var(--ink-soft);
//       }
//       .warn {
//         color: var(--rust);
//         font-size: 13px;
//       }
//       @media (max-width: 700px) {
//         .prow {
//           grid-template-columns: 24px 1.6fr 1fr 1fr 1fr 28px;
//           gap: 6px;
//         }
//       }
//     `,
//   ],
//   template: `
//     <ng-container *ngIf="!saved; else done">
//       <div class="grid-2">
//         <div>
//           <div class="panel">
//             <div class="panel-head">
//               <h3>
//                 {{
//                   editId
//                     ? 'Edit Purchase ' + editInvoice?.displayId
//                     : 'Supplier'
//                 }}
//               </h3>
//             </div>
//             <div class="panel-body pad">
//               <div class="form-grid">
//                 <div class="field full">
//                   <label>Supplier</label>
//                   <select
//                     [(ngModel)]="supplierId"
//                     (ngModelChange)="onSupplier()"
//                     [disabled]="!!editId"
//                   >
//                     <option value="">— select supplier —</option>
//                     <option *ngFor="let s of suppliers" [value]="s._id">
//                       {{ s.fullName }} · {{ s.city }}
//                     </option>
//                   </select>
//                   <div class="hint" *ngIf="!suppliers.length">
//                     No suppliers yet —
//                     <a routerLink="/suppliers" style="text-decoration:underline"
//                       >add a supplier</a
//                     >
//                     first.
//                   </div>
//                 </div>
//                 <div class="field ro">
//                   <label>Name</label
//                   ><input
//                     type="text"
//                     [value]="ctx?.supplier?.fullName || ''"
//                     disabled
//                   />
//                 </div>
//                 <div class="field ro">
//                   <label>City</label
//                   ><input
//                     type="text"
//                     [value]="ctx?.supplier?.city || ''"
//                     disabled
//                   />
//                 </div>
//                 <div class="field ro">
//                   <label>Phone Number</label
//                   ><input
//                     type="text"
//                     [value]="ctx?.supplier?.phone || ''"
//                     disabled
//                   />
//                 </div>
//                 <div class="field">
//                   <label>Purchase Date</label
//                   ><input type="date" [(ngModel)]="date" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div class="panel" style="margin-top:18px">
//             <div class="panel-head">
//               <h3>Products</h3>
//               <button class="btn btn-outline btn-sm" (click)="addRow()">
//                 + Add Product
//               </button>
//             </div>
//             <div class="panel-body pad">
//               <div class="prow head">
//                 <span>#</span><span>Bag Name</span><span>Rate</span
//                 ><span>Quantity</span><span style="text-align:right">Total</span
//                 ><span></span>
//               </div>
//               <div
//                 class="prow"
//                 *ngFor="let r of rows; let i = index; trackBy: trackRow"
//               >
//                 <span class="muted">{{ i + 1 }}</span>
//                 <input
//                   type="text"
//                   placeholder="e.g. PP Bag 50kg"
//                   maxlength="120"
//                   [(ngModel)]="r.bagName"
//                 />
//                 <input
//                   type="number"
//                   min="0"
//                   step="0.01"
//                   placeholder="0"
//                   [(ngModel)]="r.rate"
//                 />
//                 <input
//                   type="number"
//                   min="0"
//                   step="any"
//                   placeholder="0"
//                   [(ngModel)]="r.quantity"
//                 />
//                 <span class="tot">{{ fmtMoney(lineTotal(r)) }}</span>
//                 <button
//                   class="icon-btn danger"
//                   title="Remove row"
//                   [disabled]="rows.length === 1"
//                   (click)="removeRow(i)"
//                 >
//                   <i class="fa-solid fa-xmark"></i>
//                 </button>
//               </div>
//               <div class="field" style="margin-top:14px">
//                 <label>Remarks <span class="muted">(optional)</span></label>
//                 <input type="text" maxlength="1000" [(ngModel)]="remarks" />
//               </div>
//             </div>
//           </div>

//           <div class="panel" style="margin-top:18px" *ngIf="!editId">
//             <div class="panel-head">
//               <h3>
//                 Payment
//                 <span class="muted" style="font-weight:400;font-size:12px"
//                   >(optional — leave amount empty for no payment)</span
//                 >
//               </h3>
//             </div>
//             <div class="panel-body pad">
//               <div class="form-grid">
//                 <div class="field">
//                   <label>Payment Amount</label
//                   ><input
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     [(ngModel)]="pay.amount"
//                   />
//                 </div>
//                 <div class="field">
//                   <label>Payment Date</label
//                   ><input type="date" [min]="date" [(ngModel)]="pay.date" />
//                 </div>
//                 <div class="field full">
//                   <app-account-transaction-box
//                     [supplierId]="supplierId"
//                     [supplierName]="ctx?.supplier?.fullName || ''"
//                     [loaded]="!!ctx"
//                     [companyAccounts]="ctx?.companyAccounts || []"
//                     [supplierAccounts]="ctx?.supplierAccounts || []"
//                     [amount]="pay.amount"
//                     [(senderAccountId)]="pay.senderAccountId"
//                     [(receiverAccountId)]="pay.receiverAccountId"
//                     (accountCreated)="reloadContext()"
//                   ></app-account-transaction-box>
//                 </div>
//                 <div class="field">
//                   <label>Payment Method</label>
//                   <select [(ngModel)]="pay.method">
//                     <option *ngFor="let m of methods" [value]="m">
//                       {{ m }}
//                     </option>
//                   </select>
//                 </div>
//                 <div class="field">
//                   <label
//                     >Reference / Cheque / Txn no.
//                     <span class="muted">(optional)</span></label
//                   >
//                   <input
//                     type="text"
//                     maxlength="200"
//                     [(ngModel)]="pay.reference"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <p
//             class="muted"
//             *ngIf="editId"
//             style="margin-top:14px;font-size:12.5px"
//           >
//             Payments are managed from
//             <a routerLink="/purchase-history" style="text-decoration:underline"
//               >Billing History</a
//             >
//             or
//             <a routerLink="/purchase-payments" style="text-decoration:underline"
//               >Payment History</a
//             >.
//           </p>
//         </div>

//         <div>
//           <div class="panel">
//             <div class="panel-head"><h3>Invoice Summary</h3></div>
//             <div class="panel-body pad">
//               <div class="summary-line">
//                 <span>Subtotal</span
//                 ><span class="v">{{ fmtMoney(subtotal()) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="prev() > 0">
//                 <span>Previous Balance (arrears)</span
//                 ><span class="v">{{ fmtMoney(prev()) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="prev() < 0">
//                 <span>Previous Advance</span
//                 ><span class="v">{{ fmtMoney(-prev()) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="advAdj() > 0">
//                 <span>Advance Adjusted</span
//                 ><span class="v">− {{ fmtMoney(advAdj()) }}</span>
//               </div>
//               <div class="summary-line total">
//                 <span>Grand Total</span
//                 ><span class="v">{{ fmtMoney(grand()) }}</span>
//               </div>
//               <div class="summary-line">
//                 <span>Payment Now</span
//                 ><span class="v">{{ fmtMoney(payNow()) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="ctx?.supplier">
//                 <span>{{ outstanding() > 0 ? 'Payable To' : 'Supplier' }}</span
//                 ><span class="v">{{ ctx?.supplier?.fullName }}</span>
//               </div>
//               <div
//                 class="summary-line total"
//                 [style.color]="
//                   outstanding() > 0
//                     ? 'var(--rust)'
//                     : outstanding() < 0
//                       ? 'var(--green)'
//                       : ''
//                 "
//               >
//                 <span>{{
//                   outstanding() < 0 ? 'Final Advance' : 'Final Outstanding'
//                 }}</span
//                 ><span class="v">{{
//                   fmtMoney(outstanding() < 0 ? -outstanding() : outstanding())
//                 }}</span>
//               </div>
//               <p class="muted" style="font-size:11.5px;margin-top:10px">
//                 Previous balance is read live from the supplier ledger. The
//                 saved invoice shows the figures calculated by the server.
//               </p>
//               <button
//                 class="btn btn-primary btn-block"
//                 style="margin-top:14px"
//                 [disabled]="saving"
//                 (click)="save()"
//               >
//                 {{ editId ? 'Save Changes' : 'Save Purchase' }}
//               </button>
//               <button
//                 class="btn btn-outline btn-block"
//                 style="margin-top:8px"
//                 *ngIf="editId"
//                 routerLink="/purchase-history"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <ng-template #done>
//       <div class="toolbar">
//         <div class="left">
//           <strong style="color:var(--green)"
//             ><i class="fa-solid fa-circle-check"></i>
//             {{ editId ? 'Purchase updated' : 'Purchase saved' }}</strong
//           >
//         </div>
//         <div style="display:flex;gap:8px">
//           <button class="btn btn-outline" (click)="view.print()">Print</button>
//           <button class="btn btn-outline" routerLink="/purchase-history">
//             Billing History
//           </button>
//           <button class="btn btn-primary" (click)="reset()" *ngIf="!editId">
//             + New Purchase
//           </button>
//         </div>
//       </div>
//       <app-purchase-invoice-view
//         #view
//         [invoice]="saved"
//       ></app-purchase-invoice-view>
//     </ng-template>
//   `,
// })
// export class PurchaseEntryComponent implements OnInit {
//   @ViewChild('view') view!: PurchaseInvoiceViewComponent;
//   suppliers: Supplier[] = [];
//   ctx: PurchaseContext | null = null;
//   supplierId = '';
//   date = todayIso();
//   remarks = '';
//   rows: Row[] = [];
//   pay = {
//     amount: null as number | null,
//     date: todayIso(),
//     method: 'Bank Transfer',
//     senderAccountId: '',
//     receiverAccountId: '',
//     reference: '',
//   };
//   methods = PAYMENT_METHODS;
//   saving = false;
//   saved: PurchaseInvoice | null = null;
//   editId = '';
//   editInvoice: PurchaseInvoice | null = null;
//   private uid = 0;
//   private requestId = newRequestId();
//   fmtMoney = fmtMoney;

//   constructor(
//     private svc: PurchaseService,
//     private toast: ToastService,
//     private route: ActivatedRoute,
//     private router: Router,
//   ) {}

//   ngOnInit(): void {
//     this.addRow();
//     this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
//     const id = this.route.snapshot.paramMap.get('id');
//     if (id) {
//       this.editId = id;
//       this.svc.purchase(id).subscribe((r) => {
//         const inv = r.data;
//         if (inv.status === 'void') {
//           this.toast.error('This purchase was deleted.');
//           this.router.navigate(['/purchase-history']);
//           return;
//         }
//         this.editInvoice = inv;
//         this.supplierId = inv.supplierId;
//         this.date = inv.dayKey;
//         this.remarks = inv.remarks;
//         this.rows = inv.items.map((it) => ({
//           uid: ++this.uid,
//           bagName: it.bagName,
//           rate: it.rate,
//           quantity: it.quantity,
//         }));
//         this.svc.context(inv.supplierId).subscribe((c) => (this.ctx = c.data));
//       });
//     }
//   }

//   trackRow(_: number, r: Row) {
//     return r.uid;
//   }
//   addRow(): void {
//     this.rows.push({
//       uid: ++this.uid,
//       bagName: '',
//       rate: null,
//       quantity: null,
//     });
//   }
//   removeRow(i: number): void {
//     if (this.rows.length > 1) this.rows.splice(i, 1);
//   }

//   onSupplier(): void {
//     this.ctx = null;
//     this.pay.senderAccountId = '';
//     this.pay.receiverAccountId = '';
//     if (!this.supplierId) return;
//     // a single available route is auto-selected by the transaction box
//     this.reloadContext();
//   }

//   /** (re)loads the supplier's live balance and the accounts from the database */
//   reloadContext(): void {
//     const sid = this.supplierId;
//     if (!sid) return;
//     this.svc.context(sid).subscribe((r) => {
//       if (this.supplierId === sid) this.ctx = r.data;
//     });
//   }

//   /* live preview only - the server recomputes and returns the authoritative figures */
//   lineTotal(r: Row): number {
//     return r2((Number(r.rate) || 0) * (Number(r.quantity) || 0));
//   }
//   subtotal(): number {
//     return r2(this.rows.reduce((s, r) => s + this.lineTotal(r), 0));
//   }
//   prev(): number {
//     return this.editId
//       ? (this.editInvoice?.previousBalance ?? 0)
//       : (this.ctx?.supplier.balance ?? 0);
//   }
//   advAdj(): number {
//     return r2(Math.min(Math.max(-this.prev(), 0), this.subtotal()));
//   }
//   grand(): number {
//     return r2(Math.max(this.prev() + this.subtotal(), 0));
//   }
//   payNow(): number {
//     return this.editId
//       ? (this.editInvoice?.paidAmount ?? 0)
//       : Number(this.pay.amount) > 0
//         ? r2(Number(this.pay.amount))
//         : 0;
//   }
//   outstanding(): number {
//     return r2(this.prev() + this.subtotal() - this.payNow());
//   }

//   save(): void {
//     if (this.saving) return;
//     if (!this.supplierId) return this.toast.error('Select a supplier.');
//     for (const [i, r] of this.rows.entries()) {
//       if (!r.bagName.trim())
//         return this.toast.error(`Row ${i + 1}: enter the bag name.`);
//       if (!(Number(r.rate) > 0))
//         return this.toast.error(
//           `Row ${i + 1}: enter a rate greater than zero.`,
//         );
//       if (!(Number(r.quantity) > 0))
//         return this.toast.error(
//           `Row ${i + 1}: enter a quantity greater than zero.`,
//         );
//     }
//     const items = this.rows.map((r) => ({
//       bagName: r.bagName.trim(),
//       rate: Number(r.rate),
//       quantity: Number(r.quantity),
//     }));
//     const wantsPay = !this.editId && Number(this.pay.amount) > 0;
//     if (wantsPay && (!this.pay.senderAccountId || !this.pay.receiverAccountId))
//       return this.toast.error(
//         'Choose the payment route (From our account → To supplier account) in the Account Transaction box.',
//       );
//     this.saving = true;
//     const done = {
//       next: (res: { data: PurchaseInvoice }) => {
//         this.saving = false;
//         this.saved = res.data;
//         this.toast.success(
//           this.editId ? 'Purchase updated.' : 'Purchase saved.',
//         );
//       },
//       error: () => (this.saving = false),
//     };
//     if (this.editId) {
//       this.svc
//         .updatePurchase(this.editId, {
//           date: this.date,
//           items,
//           remarks: this.remarks,
//           expectedRevision: this.editInvoice?.revision,
//         })
//         .subscribe(done);
//     } else {
//       const body: any = {
//         supplierId: this.supplierId,
//         date: this.date,
//         items,
//         remarks: this.remarks,
//         clientRequestId: this.requestId,
//       };
//       if (wantsPay)
//         body.payment = {
//           amount: Number(this.pay.amount),
//           date: this.pay.date || this.date,
//           method: this.pay.method,
//           senderAccountId: this.pay.senderAccountId,
//           receiverAccountId: this.pay.receiverAccountId,
//           reference: this.pay.reference,
//         };
//       this.svc.createPurchase(body).subscribe(done);
//     }
//   }

//   reset(): void {
//     this.saved = null;
//     this.rows = [];
//     this.addRow();
//     this.remarks = '';
//     this.date = todayIso();
//     this.pay = {
//       amount: null,
//       date: todayIso(),
//       method: 'Bank Transfer',
//       senderAccountId: '',
//       receiverAccountId: '',
//       reference: '',
//     };
//     this.requestId = newRequestId();
//     this.supplierId = '';
//     this.ctx = null;
//   }
// }
// import { Component, OnInit, ViewChild } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ActivatedRoute, Router, RouterLink } from '@angular/router';
// import { PurchaseService, newRequestId } from '../../services/purchase.service';
// import { ToastService } from '../../services/toast.service';
// import {
//   PAYMENT_METHODS,
//   PurchaseContext,
//   PurchaseInvoice,
//   Supplier,
// } from '../../models/purchase.models';
// import { PurchaseInvoiceViewComponent } from '../../components/purchase-invoice-view/purchase-invoice-view.component';
// import { todayIso } from '../../shared/format.util';
// import { fmtMoney } from '../../shared/purchase-format.util';

// interface Row {
//   uid: number;
//   bagName: string;
//   rate: number | null;
//   quantity: number | null;
// }
// const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

// @Component({
//   selector: 'app-purchase-entry',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     RouterLink,
//     PurchaseInvoiceViewComponent,
//   ],
//   styles: [
//     `
//       .prow {
//         display: grid;
//         grid-template-columns: 34px 2.4fr 1fr 1fr 1.1fr 32px;
//         gap: 10px;
//         align-items: center;
//         padding: 10px 0;
//         border-bottom: 1px solid var(--line-soft);
//       }
//       .prow.head {
//         font-size: 12px;
//         text-transform: uppercase;
//         font-weight: 800;
//         letter-spacing: 0.5px;
//         border-bottom: 2px solid var(--line);
//       }
//       .prow input {
//         padding: 7px 9px;
//         border: 1.5px solid var(--line);
//         border-radius: var(--radius);
//         width: 100%;
//         min-width: 0;
//         background: var(--white);
//       }
//       .prow .tot {
//         text-align: right;
//         font-family: var(--font-mono);
//         font-weight: 600;
//       }
//       .ro input {
//         background: var(--paper-2);
//         color: var(--ink-soft);
//       }
//       .warn {
//         color: var(--rust);
//         font-size: 13px;
//       }
//       @media (max-width: 700px) {
//         .prow {
//           grid-template-columns: 24px 1.6fr 1fr 1fr 1fr 28px;
//           gap: 6px;
//         }
//       }
//     `,
//   ],
//   template: `
//     <ng-container *ngIf="!saved; else done">
//       <div class="grid-2">
//         <div>
//           <div class="panel">
//             <div class="panel-head">
//               <h3>
//                 {{
//                   editId
//                     ? 'Edit Purchase ' + editInvoice?.displayId
//                     : 'Supplier'
//                 }}
//               </h3>
//             </div>
//             <div class="panel-body pad">
//               <div class="form-grid">
//                 <div class="field full">
//                   <label>Supplier</label>
//                   <select
//                     [(ngModel)]="supplierId"
//                     (ngModelChange)="onSupplier()"
//                     [disabled]="!!editId"
//                   >
//                     <option value="">— select supplier —</option>
//                     <option *ngFor="let s of suppliers" [value]="s._id">
//                       {{ s.fullName }} · {{ s.city }}
//                     </option>
//                   </select>
//                   <div class="hint" *ngIf="!suppliers.length">
//                     No suppliers yet —
//                     <a routerLink="/suppliers" style="text-decoration:underline"
//                       >add a supplier</a
//                     >
//                     first.
//                   </div>
//                 </div>
//                 <div class="field ro">
//                   <label>Name</label
//                   ><input
//                     type="text"
//                     [value]="ctx?.supplier?.fullName || ''"
//                     disabled
//                   />
//                 </div>
//                 <div class="field ro">
//                   <label>City</label
//                   ><input
//                     type="text"
//                     [value]="ctx?.supplier?.city || ''"
//                     disabled
//                   />
//                 </div>
//                 <div class="field ro">
//                   <label>Phone Number</label
//                   ><input
//                     type="text"
//                     [value]="ctx?.supplier?.phone || ''"
//                     disabled
//                   />
//                 </div>
//                 <div class="field">
//                   <label>Purchase Date</label
//                   ><input type="date" [(ngModel)]="date" />
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div class="panel" style="margin-top:18px">
//             <div class="panel-head">
//               <h3>Products</h3>
//               <button class="btn btn-outline btn-sm" (click)="addRow()">
//                 + Add Product
//               </button>
//             </div>
//             <div class="panel-body pad">
//               <div class="prow head">
//                 <span>#</span><span>Bag Name</span><span>Rate</span
//                 ><span>Quantity</span><span style="text-align:right">Total</span
//                 ><span></span>
//               </div>
//               <div
//                 class="prow"
//                 *ngFor="let r of rows; let i = index; trackBy: trackRow"
//               >
//                 <span class="muted">{{ i + 1 }}</span>
//                 <input
//                   type="text"
//                   placeholder="e.g. PP Bag 50kg"
//                   maxlength="120"
//                   [(ngModel)]="r.bagName"
//                 />
//                 <input
//                   type="number"
//                   min="0"
//                   step="0.01"
//                   placeholder="0"
//                   [(ngModel)]="r.rate"
//                 />
//                 <input
//                   type="number"
//                   min="0"
//                   step="any"
//                   placeholder="0"
//                   [(ngModel)]="r.quantity"
//                 />
//                 <span class="tot">{{ fmtMoney(lineTotal(r)) }}</span>
//                 <button
//                   class="icon-btn danger"
//                   title="Remove row"
//                   [disabled]="rows.length === 1"
//                   (click)="removeRow(i)"
//                 >
//                   <i class="fa-solid fa-xmark"></i>
//                 </button>
//               </div>
//               <div class="field" style="margin-top:14px">
//                 <label>Remarks <span class="muted">(optional)</span></label>
//                 <input type="text" maxlength="1000" [(ngModel)]="remarks" />
//               </div>
//             </div>
//           </div>

//           <div class="panel" style="margin-top:18px" *ngIf="!editId">
//             <div class="panel-head">
//               <h3>
//                 Payment
//                 <span class="muted" style="font-weight:400;font-size:12px"
//                   >(optional — leave amount empty for no payment)</span
//                 >
//               </h3>
//             </div>
//             <div class="panel-body pad">
//               <p
//                 class="warn"
//                 *ngIf="
//                   ctx &&
//                   (!ctx.companyAccounts.length || !ctx.supplierAccounts.length)
//                 "
//               >
//                 To pay now you need a company (sender) account and a receiver
//                 account for this supplier.
//                 <a
//                   routerLink="/purchase-accounts"
//                   style="text-decoration:underline"
//                   >Add accounts</a
//                 >
//               </p>
//               <div class="form-grid">
//                 <div class="field">
//                   <label>Payment Amount</label
//                   ><input
//                     type="number"
//                     min="0"
//                     step="0.01"
//                     [(ngModel)]="pay.amount"
//                   />
//                 </div>
//                 <div class="field">
//                   <label>Payment Date</label
//                   ><input type="date" [min]="date" [(ngModel)]="pay.date" />
//                 </div>
//                 <div class="field">
//                   <label>Sender Account (ours)</label>
//                   <select [(ngModel)]="pay.senderAccountId">
//                     <option value="">— select —</option>
//                     <option
//                       *ngFor="let a of ctx?.companyAccounts || []"
//                       [value]="a._id"
//                     >
//                       {{ a.title }}{{ a.bankName ? ' · ' + a.bankName : '' }}
//                     </option>
//                   </select>
//                 </div>
//                 <div class="field">
//                   <label>Receiver Account (supplier)</label>
//                   <select [(ngModel)]="pay.receiverAccountId">
//                     <option value="">— select —</option>
//                     <option
//                       *ngFor="let a of ctx?.supplierAccounts || []"
//                       [value]="a._id"
//                     >
//                       {{ a.title }}{{ a.bankName ? ' · ' + a.bankName : '' }}
//                     </option>
//                   </select>
//                 </div>
//                 <div class="field">
//                   <label>Payment Method</label>
//                   <select [(ngModel)]="pay.method">
//                     <option *ngFor="let m of methods" [value]="m">
//                       {{ m }}
//                     </option>
//                   </select>
//                 </div>
//                 <div class="field">
//                   <label
//                     >Reference / Cheque / Txn no.
//                     <span class="muted">(optional)</span></label
//                   >
//                   <input
//                     type="text"
//                     maxlength="200"
//                     [(ngModel)]="pay.reference"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//           <p
//             class="muted"
//             *ngIf="editId"
//             style="margin-top:14px;font-size:12.5px"
//           >
//             Payments are managed from
//             <a routerLink="/purchase-history" style="text-decoration:underline"
//               >Billing History</a
//             >
//             or
//             <a routerLink="/purchase-payments" style="text-decoration:underline"
//               >Payment History</a
//             >.
//           </p>
//         </div>

//         <div>
//           <div class="panel">
//             <div class="panel-head"><h3>Invoice Summary</h3></div>
//             <div class="panel-body pad">
//               <div class="summary-line">
//                 <span>Subtotal</span
//                 ><span class="v">{{ fmtMoney(subtotal()) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="prev() > 0">
//                 <span>Previous Balance (arrears)</span
//                 ><span class="v">{{ fmtMoney(prev()) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="prev() < 0">
//                 <span>Previous Advance</span
//                 ><span class="v">{{ fmtMoney(-prev()) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="advAdj() > 0">
//                 <span>Advance Adjusted</span
//                 ><span class="v">− {{ fmtMoney(advAdj()) }}</span>
//               </div>
//               <div class="summary-line total">
//                 <span>Grand Total</span
//                 ><span class="v">{{ fmtMoney(grand()) }}</span>
//               </div>
//               <div class="summary-line">
//                 <span>Payment Now</span
//                 ><span class="v">{{ fmtMoney(payNow()) }}</span>
//               </div>
//               <div
//                 class="summary-line total"
//                 [style.color]="
//                   outstanding() > 0
//                     ? 'var(--rust)'
//                     : outstanding() < 0
//                       ? 'var(--green)'
//                       : ''
//                 "
//               >
//                 <span>{{
//                   outstanding() < 0 ? 'Final Advance' : 'Final Outstanding'
//                 }}</span
//                 ><span class="v">{{
//                   fmtMoney(outstanding() < 0 ? -outstanding() : outstanding())
//                 }}</span>
//               </div>
//               <p class="muted" style="font-size:11.5px;margin-top:10px">
//                 Previous balance is read live from the supplier ledger. The
//                 saved invoice shows the figures calculated by the server.
//               </p>
//               <button
//                 class="btn btn-primary btn-block"
//                 style="margin-top:14px"
//                 [disabled]="saving"
//                 (click)="save()"
//               >
//                 {{ editId ? 'Save Changes' : 'Save Purchase' }}
//               </button>
//               <button
//                 class="btn btn-outline btn-block"
//                 style="margin-top:8px"
//                 *ngIf="editId"
//                 routerLink="/purchase-history"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <ng-template #done>
//       <div class="toolbar">
//         <div class="left">
//           <strong style="color:var(--green)"
//             ><i class="fa-solid fa-circle-check"></i>
//             {{ editId ? 'Purchase updated' : 'Purchase saved' }}</strong
//           >
//         </div>
//         <div style="display:flex;gap:8px">
//           <button class="btn btn-outline" (click)="view.print()">Print</button>
//           <button class="btn btn-outline" routerLink="/purchase-history">
//             Billing History
//           </button>
//           <button class="btn btn-primary" (click)="reset()" *ngIf="!editId">
//             + New Purchase
//           </button>
//         </div>
//       </div>
//       <app-purchase-invoice-view
//         #view
//         [invoice]="saved"
//       ></app-purchase-invoice-view>
//     </ng-template>
//   `,
// })
// export class PurchaseEntryComponent implements OnInit {
//   @ViewChild('view') view!: PurchaseInvoiceViewComponent;
//   suppliers: Supplier[] = [];
//   ctx: PurchaseContext | null = null;
//   supplierId = '';
//   date = todayIso();
//   remarks = '';
//   rows: Row[] = [];
//   pay = {
//     amount: null as number | null,
//     date: todayIso(),
//     method: 'Bank Transfer',
//     senderAccountId: '',
//     receiverAccountId: '',
//     reference: '',
//   };
//   methods = PAYMENT_METHODS;
//   saving = false;
//   saved: PurchaseInvoice | null = null;
//   editId = '';
//   editInvoice: PurchaseInvoice | null = null;
//   private uid = 0;
//   private requestId = newRequestId();
//   fmtMoney = fmtMoney;

//   constructor(
//     private svc: PurchaseService,
//     private toast: ToastService,
//     private route: ActivatedRoute,
//     private router: Router,
//   ) {}

//   ngOnInit(): void {
//     this.addRow();
//     this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
//     const id = this.route.snapshot.paramMap.get('id');
//     if (id) {
//       this.editId = id;
//       this.svc.purchase(id).subscribe((r) => {
//         const inv = r.data;
//         if (inv.status === 'void') {
//           this.toast.error('This purchase was deleted.');
//           this.router.navigate(['/purchase-history']);
//           return;
//         }
//         this.editInvoice = inv;
//         this.supplierId = inv.supplierId;
//         this.date = inv.dayKey;
//         this.remarks = inv.remarks;
//         this.rows = inv.items.map((it) => ({
//           uid: ++this.uid,
//           bagName: it.bagName,
//           rate: it.rate,
//           quantity: it.quantity,
//         }));
//         this.svc.context(inv.supplierId).subscribe((c) => (this.ctx = c.data));
//       });
//     }
//   }

//   trackRow(_: number, r: Row) {
//     return r.uid;
//   }
//   addRow(): void {
//     this.rows.push({
//       uid: ++this.uid,
//       bagName: '',
//       rate: null,
//       quantity: null,
//     });
//   }
//   removeRow(i: number): void {
//     if (this.rows.length > 1) this.rows.splice(i, 1);
//   }

//   onSupplier(): void {
//     this.ctx = null;
//     this.pay.senderAccountId = '';
//     this.pay.receiverAccountId = '';
//     if (!this.supplierId) return;
//     this.svc.context(this.supplierId).subscribe((r) => {
//       this.ctx = r.data;
//       if (r.data.companyAccounts.length === 1)
//         this.pay.senderAccountId = r.data.companyAccounts[0]._id;
//       if (r.data.supplierAccounts.length === 1)
//         this.pay.receiverAccountId = r.data.supplierAccounts[0]._id;
//     });
//   }

//   /* live preview only - the server recomputes and returns the authoritative figures */
//   lineTotal(r: Row): number {
//     return r2((Number(r.rate) || 0) * (Number(r.quantity) || 0));
//   }
//   subtotal(): number {
//     return r2(this.rows.reduce((s, r) => s + this.lineTotal(r), 0));
//   }
//   prev(): number {
//     return this.editId
//       ? (this.editInvoice?.previousBalance ?? 0)
//       : (this.ctx?.supplier.balance ?? 0);
//   }
//   advAdj(): number {
//     return r2(Math.min(Math.max(-this.prev(), 0), this.subtotal()));
//   }
//   grand(): number {
//     return r2(Math.max(this.prev() + this.subtotal(), 0));
//   }
//   payNow(): number {
//     return this.editId
//       ? (this.editInvoice?.paidAmount ?? 0)
//       : Number(this.pay.amount) > 0
//         ? r2(Number(this.pay.amount))
//         : 0;
//   }
//   outstanding(): number {
//     return r2(this.prev() + this.subtotal() - this.payNow());
//   }

//   save(): void {
//     if (this.saving) return;
//     if (!this.supplierId) return this.toast.error('Select a supplier.');
//     for (const [i, r] of this.rows.entries()) {
//       if (!r.bagName.trim())
//         return this.toast.error(`Row ${i + 1}: enter the bag name.`);
//       if (!(Number(r.rate) > 0))
//         return this.toast.error(
//           `Row ${i + 1}: enter a rate greater than zero.`,
//         );
//       if (!(Number(r.quantity) > 0))
//         return this.toast.error(
//           `Row ${i + 1}: enter a quantity greater than zero.`,
//         );
//     }
//     const items = this.rows.map((r) => ({
//       bagName: r.bagName.trim(),
//       rate: Number(r.rate),
//       quantity: Number(r.quantity),
//     }));
//     const wantsPay = !this.editId && Number(this.pay.amount) > 0;
//     if (wantsPay && (!this.pay.senderAccountId || !this.pay.receiverAccountId))
//       return this.toast.error(
//         'Select the sender and receiver accounts for the payment.',
//       );
//     this.saving = true;
//     const done = {
//       next: (res: { data: PurchaseInvoice }) => {
//         this.saving = false;
//         this.saved = res.data;
//         this.toast.success(
//           this.editId ? 'Purchase updated.' : 'Purchase saved.',
//         );
//       },
//       error: () => (this.saving = false),
//     };
//     if (this.editId) {
//       this.svc
//         .updatePurchase(this.editId, {
//           date: this.date,
//           items,
//           remarks: this.remarks,
//           expectedRevision: this.editInvoice?.revision,
//         })
//         .subscribe(done);
//     } else {
//       const body: any = {
//         supplierId: this.supplierId,
//         date: this.date,
//         items,
//         remarks: this.remarks,
//         clientRequestId: this.requestId,
//       };
//       if (wantsPay)
//         body.payment = {
//           amount: Number(this.pay.amount),
//           date: this.pay.date || this.date,
//           method: this.pay.method,
//           senderAccountId: this.pay.senderAccountId,
//           receiverAccountId: this.pay.receiverAccountId,
//           reference: this.pay.reference,
//         };
//       this.svc.createPurchase(body).subscribe(done);
//     }
//   }

//   reset(): void {
//     this.saved = null;
//     this.rows = [];
//     this.addRow();
//     this.remarks = '';
//     this.date = todayIso();
//     this.pay = {
//       amount: null,
//       date: todayIso(),
//       method: 'Bank Transfer',
//       senderAccountId: '',
//       receiverAccountId: '',
//       reference: '',
//     };
//     this.requestId = newRequestId();
//     this.supplierId = '';
//     this.ctx = null;
//   }
// }
import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PurchaseService, newRequestId } from '../../services/purchase.service';
import { ToastService } from '../../services/toast.service';
import {
  PAYMENT_METHODS,
  PurchaseContext,
  PurchaseInvoice,
  Supplier,
  TempAccountInput,
} from '../../models/purchase.models';
import { PurchaseInvoiceViewComponent } from '../../components/purchase-invoice-view/purchase-invoice-view.component';
import { AccountTransactionBoxComponent } from '../../components/account-transaction-box/account-transaction-box.component';
import { todayIso } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';

interface Row {
  uid: number;
  bagName: string;
  rate: number | null;
  quantity: number | null;
}
const r2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

@Component({
  selector: 'app-purchase-entry',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    PurchaseInvoiceViewComponent,
    AccountTransactionBoxComponent,
  ],
  styles: [
    `
      .prow {
        display: grid;
        grid-template-columns: 34px 2.4fr 1fr 1fr 1.1fr 32px;
        gap: 10px;
        align-items: center;
        padding: 10px 0;
        border-bottom: 1px solid var(--line-soft);
      }
      .prow.head {
        font-size: 12px;
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 0.5px;
        border-bottom: 2px solid var(--line);
      }
      .prow input {
        padding: 7px 9px;
        border: 1.5px solid var(--line);
        border-radius: var(--radius);
        width: 100%;
        min-width: 0;
        background: var(--white);
      }
      .prow .tot {
        text-align: right;
        font-family: var(--font-mono);
        font-weight: 600;
      }
      .ro input {
        background: var(--paper-2);
        color: var(--ink-soft);
      }
      .warn {
        color: var(--rust);
        font-size: 13px;
      }
      @media (max-width: 700px) {
        .prow {
          grid-template-columns: 24px 1.6fr 1fr 1fr 1fr 28px;
          gap: 6px;
        }
      }
    `,
  ],
  template: `
    <ng-container *ngIf="!saved; else done">
      <div class="grid-2">
        <div>
          <div class="panel">
            <div class="panel-head">
              <h3>
                {{
                  editId
                    ? 'Edit Purchase ' + editInvoice?.displayId
                    : 'Supplier'
                }}
              </h3>
            </div>
            <div class="panel-body pad">
              <div class="form-grid">
                <div class="field full">
                  <label>Supplier</label>
                  <select
                    [(ngModel)]="supplierId"
                    (ngModelChange)="onSupplier()"
                    [disabled]="!!editId"
                  >
                    <option value="">— select supplier —</option>
                    <option *ngFor="let s of suppliers" [value]="s._id">
                      {{ s.fullName }} · {{ s.city }}
                    </option>
                  </select>
                  <div class="hint" *ngIf="!suppliers.length">
                    No suppliers yet —
                    <a routerLink="/suppliers" style="text-decoration:underline"
                      >add a supplier</a
                    >
                    first.
                  </div>
                </div>
                <div class="field ro">
                  <label>Name</label
                  ><input
                    type="text"
                    [value]="ctx?.supplier?.fullName || ''"
                    disabled
                  />
                </div>
                <div class="field ro">
                  <label>City</label
                  ><input
                    type="text"
                    [value]="ctx?.supplier?.city || ''"
                    disabled
                  />
                </div>
                <div class="field ro">
                  <label>Phone Number</label
                  ><input
                    type="text"
                    [value]="ctx?.supplier?.phone || ''"
                    disabled
                  />
                </div>
                <div class="field">
                  <label>Purchase Date</label
                  ><input type="date" [(ngModel)]="date" />
                </div>
              </div>
            </div>
          </div>

          <div class="panel" style="margin-top:18px">
            <div class="panel-head">
              <h3>Products</h3>
              <button class="btn btn-outline btn-sm" (click)="addRow()">
                + Add Product
              </button>
            </div>
            <div class="panel-body pad">
              <div class="prow head">
                <span>#</span><span>Bag Name</span><span>Rate</span
                ><span>Quantity</span><span style="text-align:right">Total</span
                ><span></span>
              </div>
              <div
                class="prow"
                *ngFor="let r of rows; let i = index; trackBy: trackRow"
              >
                <span class="muted">{{ i + 1 }}</span>
                <input
                  type="text"
                  placeholder="e.g. PP Bag 50kg"
                  maxlength="120"
                  [(ngModel)]="r.bagName"
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="0"
                  [(ngModel)]="r.rate"
                />
                <input
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  [(ngModel)]="r.quantity"
                />
                <span class="tot">{{ fmtMoney(lineTotal(r)) }}</span>
                <button
                  class="icon-btn danger"
                  title="Remove row"
                  [disabled]="rows.length === 1"
                  (click)="removeRow(i)"
                >
                  <i class="fa-solid fa-xmark"></i>
                </button>
              </div>
              <div class="field" style="margin-top:14px">
                <label>Remarks <span class="muted">(optional)</span></label>
                <input type="text" maxlength="1000" [(ngModel)]="remarks" />
              </div>
            </div>
          </div>

          <div class="panel" style="margin-top:18px" *ngIf="!editId">
            <div class="panel-head">
              <h3>
                Payment
                <span class="muted" style="font-weight:400;font-size:12px"
                  >(optional — leave amount empty for no payment)</span
                >
              </h3>
            </div>
            <div class="panel-body pad">
              <div class="form-grid">
                <div class="field">
                  <label>Payment Amount</label
                  ><input
                    type="number"
                    min="0"
                    step="0.01"
                    [(ngModel)]="pay.amount"
                  />
                </div>
                <div class="field">
                  <label>Payment Date</label
                  ><input type="date" [min]="date" [(ngModel)]="pay.date" />
                </div>
                <div class="field full">
                  <app-account-transaction-box
                    [supplierId]="supplierId"
                    [supplierName]="ctx?.supplier?.fullName || ''"
                    [loaded]="!!ctx"
                    [companyAccounts]="ctx?.companyAccounts || []"
                    [supplierAccounts]="ctx?.supplierAccounts || []"
                    [amount]="pay.amount"
                    [(senderAccountId)]="pay.senderAccountId"
                    [(receiverAccountId)]="pay.receiverAccountId"
                    [(senderTemp)]="pay.senderTemp"
                    [(receiverTemp)]="pay.receiverTemp"
                  ></app-account-transaction-box>
                </div>
                <div class="field">
                  <label>Payment Method</label>
                  <select [(ngModel)]="pay.method">
                    <option *ngFor="let m of methods" [value]="m">
                      {{ m }}
                    </option>
                  </select>
                </div>
                <div class="field">
                  <label
                    >Reference / Cheque / Txn no.
                    <span class="muted">(optional)</span></label
                  >
                  <input
                    type="text"
                    maxlength="200"
                    [(ngModel)]="pay.reference"
                  />
                </div>
              </div>
            </div>
          </div>
          <p
            class="muted"
            *ngIf="editId"
            style="margin-top:14px;font-size:12.5px"
          >
            Payments are managed from
            <a routerLink="/purchase-history" style="text-decoration:underline"
              >Billing History</a
            >
            or
            <a routerLink="/purchase-payments" style="text-decoration:underline"
              >Payment History</a
            >.
          </p>
        </div>

        <div>
          <div class="panel">
            <div class="panel-head"><h3>Invoice Summary</h3></div>
            <div class="panel-body pad">
              <div class="summary-line">
                <span>Subtotal</span
                ><span class="v">{{ fmtMoney(subtotal()) }}</span>
              </div>
              <div class="summary-line" *ngIf="prev() > 0">
                <span>Previous Balance (arrears)</span
                ><span class="v">{{ fmtMoney(prev()) }}</span>
              </div>
              <div class="summary-line" *ngIf="prev() < 0">
                <span>Previous Advance</span
                ><span class="v">{{ fmtMoney(-prev()) }}</span>
              </div>
              <div class="summary-line" *ngIf="advAdj() > 0">
                <span>Advance Adjusted</span
                ><span class="v">− {{ fmtMoney(advAdj()) }}</span>
              </div>
              <div class="summary-line total">
                <span>Grand Total</span
                ><span class="v">{{ fmtMoney(grand()) }}</span>
              </div>
              <div class="summary-line">
                <span>Payment Now</span
                ><span class="v">{{ fmtMoney(payNow()) }}</span>
              </div>
              <div class="summary-line" *ngIf="ctx?.supplier">
                <span>{{ outstanding() > 0 ? 'Payable To' : 'Supplier' }}</span
                ><span class="v">{{ ctx?.supplier?.fullName }}</span>
              </div>
              <div
                class="summary-line total"
                [style.color]="
                  outstanding() > 0
                    ? 'var(--rust)'
                    : outstanding() < 0
                      ? 'var(--green)'
                      : ''
                "
              >
                <span>{{
                  outstanding() < 0 ? 'Final Advance' : 'Final Outstanding'
                }}</span
                ><span class="v">{{
                  fmtMoney(outstanding() < 0 ? -outstanding() : outstanding())
                }}</span>
              </div>
              <p class="muted" style="font-size:11.5px;margin-top:10px">
                Previous balance is read live from the supplier ledger. The
                saved invoice shows the figures calculated by the server.
              </p>
              <button
                class="btn btn-primary btn-block"
                style="margin-top:14px"
                [disabled]="saving"
                (click)="save()"
              >
                {{ editId ? 'Save Changes' : 'Save Purchase' }}
              </button>
              <button
                class="btn btn-outline btn-block"
                style="margin-top:8px"
                *ngIf="editId"
                routerLink="/purchase-history"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </ng-container>

    <ng-template #done>
      <div class="toolbar">
        <div class="left">
          <strong style="color:var(--green)"
            ><i class="fa-solid fa-circle-check"></i>
            {{ editId ? 'Purchase updated' : 'Purchase saved' }}</strong
          >
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-outline" (click)="view.print()">Print</button>
          <button class="btn btn-outline" routerLink="/purchase-history">
            Billing History
          </button>
          <button class="btn btn-primary" (click)="reset()" *ngIf="!editId">
            + New Purchase
          </button>
        </div>
      </div>
      <app-purchase-invoice-view
        #view
        [invoice]="saved"
      ></app-purchase-invoice-view>
    </ng-template>
  `,
})
export class PurchaseEntryComponent implements OnInit {
  @ViewChild('view') view!: PurchaseInvoiceViewComponent;
  suppliers: Supplier[] = [];
  ctx: PurchaseContext | null = null;
  supplierId = '';
  date = todayIso();
  remarks = '';
  rows: Row[] = [];
  pay = {
    amount: null as number | null,
    date: todayIso(),
    method: 'Bank Transfer',
    senderAccountId: '',
    receiverAccountId: '',
    senderTemp: null as TempAccountInput | null,
    receiverTemp: null as TempAccountInput | null,
    reference: '',
  };
  methods = PAYMENT_METHODS;
  saving = false;
  saved: PurchaseInvoice | null = null;
  editId = '';
  editInvoice: PurchaseInvoice | null = null;
  private uid = 0;
  private requestId = newRequestId();
  fmtMoney = fmtMoney;

  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.addRow();
    this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = id;
      this.svc.purchase(id).subscribe((r) => {
        const inv = r.data;
        if (inv.status === 'void') {
          this.toast.error('This purchase was deleted.');
          this.router.navigate(['/purchase-history']);
          return;
        }
        this.editInvoice = inv;
        this.supplierId = inv.supplierId;
        this.date = inv.dayKey;
        this.remarks = inv.remarks;
        this.rows = inv.items.map((it) => ({
          uid: ++this.uid,
          bagName: it.bagName,
          rate: it.rate,
          quantity: it.quantity,
        }));
        this.svc.context(inv.supplierId).subscribe((c) => (this.ctx = c.data));
      });
    }
  }

  trackRow(_: number, r: Row) {
    return r.uid;
  }
  addRow(): void {
    this.rows.push({
      uid: ++this.uid,
      bagName: '',
      rate: null,
      quantity: null,
    });
  }
  removeRow(i: number): void {
    if (this.rows.length > 1) this.rows.splice(i, 1);
  }

  onSupplier(): void {
    this.ctx = null;
    this.pay.senderAccountId = '';
    this.pay.receiverAccountId = '';
    this.pay.senderTemp = null;
    this.pay.receiverTemp = null;
    if (!this.supplierId) return;
    // a single available route is auto-selected by the transaction box
    this.reloadContext();
  }

  /** (re)loads the supplier's live balance and the accounts from the database */
  reloadContext(): void {
    const sid = this.supplierId;
    if (!sid) return;
    this.svc.context(sid).subscribe((r) => {
      if (this.supplierId === sid) this.ctx = r.data;
    });
  }

  /* live preview only - the server recomputes and returns the authoritative figures */
  lineTotal(r: Row): number {
    return r2((Number(r.rate) || 0) * (Number(r.quantity) || 0));
  }
  subtotal(): number {
    return r2(this.rows.reduce((s, r) => s + this.lineTotal(r), 0));
  }
  prev(): number {
    return this.editId
      ? (this.editInvoice?.previousBalance ?? 0)
      : (this.ctx?.supplier.balance ?? 0);
  }
  advAdj(): number {
    return r2(Math.min(Math.max(-this.prev(), 0), this.subtotal()));
  }
  grand(): number {
    return r2(Math.max(this.prev() + this.subtotal(), 0));
  }
  payNow(): number {
    return this.editId
      ? (this.editInvoice?.paidAmount ?? 0)
      : Number(this.pay.amount) > 0
        ? r2(Number(this.pay.amount))
        : 0;
  }
  outstanding(): number {
    return r2(this.prev() + this.subtotal() - this.payNow());
  }

  save(): void {
    if (this.saving) return;
    if (!this.supplierId) return this.toast.error('Select a supplier.');
    for (const [i, r] of this.rows.entries()) {
      if (!r.bagName.trim())
        return this.toast.error(`Row ${i + 1}: enter the bag name.`);
      if (!(Number(r.rate) > 0))
        return this.toast.error(
          `Row ${i + 1}: enter a rate greater than zero.`,
        );
      if (!(Number(r.quantity) > 0))
        return this.toast.error(
          `Row ${i + 1}: enter a quantity greater than zero.`,
        );
    }
    const items = this.rows.map((r) => ({
      bagName: r.bagName.trim(),
      rate: Number(r.rate),
      quantity: Number(r.quantity),
    }));
    const wantsPay = !this.editId && Number(this.pay.amount) > 0;
    if (wantsPay && (!this.pay.senderAccountId || !this.pay.receiverAccountId))
      return this.toast.error(
        'Choose the payment route (From our account → To supplier account) in the Account Transaction box.',
      );
    this.saving = true;
    const done = {
      next: (res: { data: PurchaseInvoice }) => {
        this.saving = false;
        this.saved = res.data;
        this.toast.success(
          this.editId ? 'Purchase updated.' : 'Purchase saved.',
        );
      },
      error: () => (this.saving = false),
    };
    if (this.editId) {
      this.svc
        .updatePurchase(this.editId, {
          date: this.date,
          items,
          remarks: this.remarks,
          expectedRevision: this.editInvoice?.revision,
        })
        .subscribe(done);
    } else {
      const body: any = {
        supplierId: this.supplierId,
        date: this.date,
        items,
        remarks: this.remarks,
        clientRequestId: this.requestId,
      };
      if (wantsPay)
        body.payment = {
          amount: Number(this.pay.amount),
          date: this.pay.date || this.date,
          method: this.pay.method,
          // an account typed for this invoice only is sent as details (kept in the
          // invoice Remarks), never as an account id
          senderAccountId: this.pay.senderTemp ? '' : this.pay.senderAccountId,
          receiverAccountId: this.pay.receiverTemp
            ? ''
            : this.pay.receiverAccountId,
          ...(this.pay.senderTemp ? { senderTemp: this.pay.senderTemp } : {}),
          ...(this.pay.receiverTemp
            ? { receiverTemp: this.pay.receiverTemp }
            : {}),
          reference: this.pay.reference,
        };
      this.svc.createPurchase(body).subscribe(done);
    }
  }

  reset(): void {
    this.saved = null;
    this.rows = [];
    this.addRow();
    this.remarks = '';
    this.date = todayIso();
    this.pay = {
      amount: null,
      date: todayIso(),
      method: 'Bank Transfer',
      senderAccountId: '',
      receiverAccountId: '',
      senderTemp: null,
      receiverTemp: null,
      reference: '',
    };
    this.requestId = newRequestId();
    this.supplierId = '';
    this.ctx = null;
  }
}
