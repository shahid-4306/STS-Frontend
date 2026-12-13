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
//   TempAccountInput,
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
//                     [(senderTemp)]="pay.senderTemp"
//                     [(receiverTemp)]="pay.receiverTemp"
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
//     senderTemp: null as TempAccountInput | null,
//     receiverTemp: null as TempAccountInput | null,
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
//     this.pay.senderTemp = null;
//     this.pay.receiverTemp = null;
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
//     if (
//       wantsPay &&
//       ((!this.pay.senderTemp && !this.pay.senderAccountId) ||
//         (!this.pay.receiverTemp && !this.pay.receiverAccountId))
//     )
//       return this.toast.error(
//         'Enter the sender and receiver account details in the Account Transaction boxes.',
//       );
//     if (
//       wantsPay &&
//       [this.pay.senderTemp, this.pay.receiverTemp].some(
//         (a) => a && (!a.title || !a.bankName),
//       )
//     )
//       return this.toast.error(
//         'Account Title and Bank Name are required in both account boxes.',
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
//           // an account typed for this invoice only is sent as details (kept in the
//           // invoice Remarks), never as an account id
//           senderAccountId: this.pay.senderTemp ? '' : this.pay.senderAccountId,
//           receiverAccountId: this.pay.receiverTemp
//             ? ''
//             : this.pay.receiverAccountId,
//           ...(this.pay.senderTemp ? { senderTemp: this.pay.senderTemp } : {}),
//           ...(this.pay.receiverTemp
//             ? { receiverTemp: this.pay.receiverTemp }
//             : {}),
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
//       senderTemp: null,
//       receiverTemp: null,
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
type StepKey = 'supplier' | 'products' | 'payment' | 'review';
interface Step {
  key: StepKey;
  label: string;
  icon: string;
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
      /* ---------- stepper ---------- */
      .stepper {
        list-style: none;
        display: flex;
        margin: 0 0 20px;
        padding: 14px 18px;
        background: var(--white);
        border: 1px solid var(--line);
        border-radius: 10px;
        box-shadow: var(--shadow);
      }
      .stepper li {
        flex: 1;
        position: relative;
        min-width: 0;
      }
      .stepper li:not(:last-child)::after {
        content: '';
        position: absolute;
        top: 19px;
        left: calc(50% + 24px);
        right: calc(-50% + 24px);
        height: 2px;
        background: var(--line);
        transition: background 0.25s;
      }
      .stepper li.done:not(:last-child)::after {
        background: var(--green);
      }
      .stepper button {
        all: unset;
        cursor: pointer;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        text-align: center;
        box-sizing: border-box;
      }
      .stepper .dot {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-weight: 700;
        font-size: 14px;
        background: var(--paper-2);
        color: var(--ink-soft);
        border: 2px solid var(--line);
        transition: all 0.2s;
        position: relative;
        z-index: 1;
      }
      .stepper li.active .dot {
        background: var(--navy);
        color: #fff;
        border-color: var(--navy);
        box-shadow: 0 0 0 4px rgba(193, 131, 43, 0.28);
      }
      .stepper li.done .dot {
        background: var(--green);
        border-color: var(--green);
        color: #fff;
      }
      .stepper button:hover .dot {
        transform: translateY(-1px);
      }
      .stepper .lbl {
        font-size: 12.5px;
        font-weight: 700;
        letter-spacing: 0.3px;
        color: var(--ink-soft);
      }
      .stepper li.active .lbl {
        color: var(--ink);
      }
      .stepper .cap {
        font-size: 11.5px;
        color: var(--ink-faint);
        max-width: 100%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        min-height: 14px;
      }

      /* ---------- step card ---------- */
      .card {
        background: var(--white);
        border: 1px solid var(--line);
        border-radius: 10px;
        box-shadow: var(--shadow);
        overflow: hidden;
        animation: slideIn 0.22s ease-out;
      }
      @keyframes slideIn {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .card-head {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
        background: linear-gradient(135deg, var(--navy), var(--navy-3));
        color: #fff;
      }
      .card-head .ico {
        width: 38px;
        height: 38px;
        border-radius: 9px;
        display: grid;
        place-items: center;
        background: rgba(255, 255, 255, 0.12);
        color: var(--amber-2);
        font-size: 16px;
      }
      .card-head h3 {
        margin: 0;
        font-size: 17px;
        color: #fff;
      }
      .card-head p {
        margin: 2px 0 0;
        font-size: 12.5px;
        color: rgba(255, 255, 255, 0.7);
      }
      .card-head .tools {
        margin-left: auto;
      }
      .card-body {
        padding: 20px;
      }
      .card-foot {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 14px 20px;
        border-top: 1px solid var(--line-soft);
        background: var(--paper);
      }
      .card-foot .sp {
        flex: 1;
      }
      .card-foot .btn {
        min-width: 120px;
      }

      /* ---------- supplier info chips ---------- */
      .infos {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 12px;
        margin-top: 16px;
      }
      .info {
        padding: 12px 14px;
        border: 1px solid var(--line-soft);
        border-radius: 8px;
        background: var(--paper);
      }
      .info small {
        display: block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: var(--ink-faint);
      }
      .info b {
        font-size: 14.5px;
      }
      .balance {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 14px;
        padding: 12px 14px;
        border-radius: 8px;
        font-size: 13.5px;
        border: 1px solid var(--line);
        background: var(--paper);
      }
      .balance.owe {
        border-color: rgba(168, 67, 42, 0.35);
        background: rgba(168, 67, 42, 0.07);
        color: var(--rust);
      }
      .balance.adv {
        border-color: rgba(46, 122, 86, 0.35);
        background: rgba(46, 122, 86, 0.07);
        color: var(--green);
      }
      .balance b {
        font-family: var(--font-mono);
      }

      /* ---------- product rows ---------- */
      .prow {
        display: grid;
        grid-template-columns: 34px 2.4fr 1fr 1fr 1.1fr 32px;
        gap: 10px;
        align-items: center;
        padding: 10px 6px;
        border-bottom: 1px solid var(--line-soft);
        border-radius: 6px;
        transition: background 0.15s;
      }
      .prow:not(.head):hover {
        background: var(--paper);
      }
      .prow.head {
        font-size: 11.5px;
        text-transform: uppercase;
        font-weight: 800;
        letter-spacing: 0.6px;
        color: var(--ink-soft);
        border-bottom: 2px solid var(--line);
      }
      .prow .no {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-size: 11.5px;
        font-weight: 700;
        background: var(--paper-2);
        color: var(--ink-soft);
      }
      .prow input {
        padding: 8px 10px;
        border: 1.5px solid var(--line);
        border-radius: 6px;
        width: 100%;
        min-width: 0;
        background: var(--white);
      }
      .prow input:focus {
        outline: none;
        border-color: var(--amber);
        box-shadow: 0 0 0 3px rgba(193, 131, 43, 0.18);
      }
      .prow .tot {
        text-align: right;
        font-family: var(--font-mono);
        font-weight: 600;
      }
      .subline {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 14px;
        padding: 12px 14px;
        border-radius: 8px;
        background: var(--paper);
        border: 1px dashed var(--line);
        font-weight: 600;
      }
      .subline .v {
        font-family: var(--font-mono);
        font-size: 16px;
      }
      .ro input {
        background: var(--paper-2);
        color: var(--ink-soft);
      }
      .optional {
        font-weight: 400;
        font-size: 12px;
        opacity: 0.8;
      }

      /* ---------- review ---------- */
      .rv-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }
      .rv {
        border: 1px solid var(--line-soft);
        border-radius: 8px;
        padding: 14px 16px;
        background: var(--paper);
      }
      .rv h4 {
        margin: 0 0 8px;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        color: var(--amber-deep);
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .rv .row {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding: 3px 0;
        font-size: 13.5px;
      }
      .rv .row span:first-child {
        color: var(--ink-soft);
      }
      .rv .row b {
        text-align: right;
      }
      .rv.full {
        grid-column: 1 / -1;
      }
      .rtable {
        width: 100%;
        border-collapse: collapse;
        font-size: 13.5px;
      }
      .rtable th {
        text-align: left;
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: var(--ink-soft);
        padding: 6px 8px;
        border-bottom: 2px solid var(--line);
      }
      .rtable td {
        padding: 7px 8px;
        border-bottom: 1px solid var(--line-soft);
      }
      .rtable .n {
        text-align: right;
        font-family: var(--font-mono);
      }
      .note {
        margin-top: 12px;
        padding: 10px 14px;
        border-radius: 8px;
        font-size: 12.5px;
        background: rgba(193, 131, 43, 0.1);
        border: 1px solid rgba(193, 131, 43, 0.35);
        color: var(--amber-deep);
      }

      /* ---------- summary ---------- */
      .sticky {
        position: sticky;
        top: 14px;
      }
      .sum-card {
        background: var(--white);
        border: 1px solid var(--line);
        border-radius: 10px;
        box-shadow: var(--shadow);
        overflow: hidden;
      }
      .sum-card .card-head {
        padding: 14px 18px;
      }
      .sum-card .card-head h3 {
        font-size: 15px;
      }

      @media (max-width: 900px) {
        .rv-grid,
        .infos {
          grid-template-columns: 1fr;
        }
        .sticky {
          position: static;
        }
      }
      @media (max-width: 700px) {
        .stepper {
          padding: 12px 6px;
        }
        .stepper .cap {
          display: none;
        }
        .stepper .lbl {
          font-size: 11px;
        }
        .prow {
          grid-template-columns: 24px 1.6fr 1fr 1fr 1fr 28px;
          gap: 6px;
        }
        .card-foot .btn {
          min-width: 0;
          flex: 1;
        }
      }
    `,
  ],
  template: `
    <ng-container *ngIf="!saved; else done">
      <!-- ============ STEPPER ============ -->
      <ol class="stepper">
        <li
          *ngFor="let s of steps; let i = index"
          [class.active]="i === step"
          [class.done]="i < step"
        >
          <button type="button" (click)="goTo(i)" [attr.aria-current]="i === step ? 'step' : null">
            <span class="dot">
              <i *ngIf="i < step" class="fa-solid fa-check"></i>
              <ng-container *ngIf="i >= step">{{ i + 1 }}</ng-container>
            </span>
            <span class="lbl">{{ s.label }}</span>
            <span class="cap">{{ caption(s.key) }}</span>
          </button>
        </li>
      </ol>

      <div class="grid-2">
        <div>
          <!-- ============ STEP 1 · SUPPLIER ============ -->
          <div class="card" *ngIf="current === 'supplier'">
            <div class="card-head">
              <span class="ico"><i class="fa-solid fa-user-tie"></i></span>
              <div>
                <h3>
                  {{
                    editId
                      ? 'Edit Purchase ' + editInvoice?.displayId
                      : 'Select Supplier'
                  }}
                </h3>
                <p>Choose who you are buying from and the purchase date.</p>
              </div>
            </div>
            <div class="card-body">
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
                <div class="field">
                  <label>Purchase Date</label
                  ><input type="date" [(ngModel)]="date" />
                </div>
              </div>

              <div class="infos" *ngIf="supplierId">
                <div class="info">
                  <small>Name</small
                  ><b>{{ ctx?.supplier?.fullName || '…' }}</b>
                </div>
                <div class="info">
                  <small>City</small><b>{{ ctx?.supplier?.city || '…' }}</b>
                </div>
                <div class="info">
                  <small>Phone</small><b>{{ ctx?.supplier?.phone || '…' }}</b>
                </div>
              </div>
              <div
                class="balance"
                *ngIf="ctx?.supplier"
                [class.owe]="prev() > 0"
                [class.adv]="prev() < 0"
              >
                <i class="fa-solid fa-scale-balanced"></i>
                <span *ngIf="prev() > 0"
                  >Previous balance (we owe supplier):
                  <b>{{ fmtMoney(prev()) }}</b></span
                >
                <span *ngIf="prev() < 0"
                  >Previous advance (supplier owes us):
                  <b>{{ fmtMoney(-prev()) }}</b></span
                >
                <span *ngIf="prev() === 0">No previous balance.</span>
              </div>
            </div>
            <div class="card-foot">
              <button
                *ngIf="editId"
                class="btn btn-outline"
                routerLink="/purchase-history"
              >
                Cancel
              </button>
              <span class="sp"></span>
              <button class="btn btn-primary" (click)="next()">
                Next: Products <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>

          <!-- ============ STEP 2 · PRODUCTS ============ -->
          <div class="card" *ngIf="current === 'products'">
            <div class="card-head">
              <span class="ico"><i class="fa-solid fa-boxes-stacked"></i></span>
              <div>
                <h3>Products</h3>
                <p>Add every bag you are purchasing. Totals calculate automatically.</p>
              </div>
              <span class="tools">
                <button class="btn btn-sm" style="background:var(--amber);color:#fff;border-color:var(--amber)" (click)="addRow()">
                  <i class="fa-solid fa-plus"></i> Add Product
                </button>
              </span>
            </div>
            <div class="card-body">
              <div class="prow head">
                <span>#</span><span>Bag Name</span><span>Rate</span
                ><span>Quantity</span><span style="text-align:right">Total</span
                ><span></span>
              </div>
              <div
                class="prow"
                *ngFor="let r of rows; let i = index; trackBy: trackRow"
              >
                <span class="no">{{ i + 1 }}</span>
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
              <div class="subline">
                <span>Subtotal ({{ rows.length }} item{{ rows.length > 1 ? 's' : '' }})</span>
                <span class="v">{{ fmtMoney(subtotal()) }}</span>
              </div>
              <div class="field" style="margin-top:16px">
                <label>Remarks <span class="muted">(optional)</span></label>
                <input type="text" maxlength="1000" [(ngModel)]="remarks" />
              </div>
            </div>
            <div class="card-foot">
              <button class="btn btn-outline" (click)="back()">
                <i class="fa-solid fa-arrow-left"></i> Back
              </button>
              <span class="sp"></span>
              <button class="btn btn-primary" (click)="next()">
                Next: {{ editId ? 'Review' : 'Payment' }}
                <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>

          <!-- ============ STEP 3 · PAYMENT ============ -->
          <div class="card" *ngIf="current === 'payment' && !editId">
            <div class="card-head">
              <span class="ico"><i class="fa-solid fa-wallet"></i></span>
              <div>
                <h3>Payment <span class="optional">(optional)</span></h3>
                <p>Leave the amount empty if you are not paying now.</p>
              </div>
            </div>
            <div class="card-body">
              <div class="form-grid">
                <div class="field">
                  <label>Payment Amount</label
                  ><input
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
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
            <div class="card-foot">
              <button class="btn btn-outline" (click)="back()">
                <i class="fa-solid fa-arrow-left"></i> Back
              </button>
              <span class="sp"></span>
              <button class="btn btn-primary" (click)="next()">
                Next: Review <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>

          <!-- ============ STEP 4 · REVIEW ============ -->
          <div class="card" *ngIf="current === 'review'">
            <div class="card-head">
              <span class="ico"><i class="fa-solid fa-clipboard-check"></i></span>
              <div>
                <h3>Review &amp; Save</h3>
                <p>Check everything once, then save the purchase.</p>
              </div>
            </div>
            <div class="card-body">
              <div class="rv-grid">
                <div class="rv">
                  <h4><i class="fa-solid fa-user-tie"></i> Supplier</h4>
                  <div class="row"><span>Name</span><b>{{ ctx?.supplier?.fullName }}</b></div>
                  <div class="row"><span>City</span><b>{{ ctx?.supplier?.city }}</b></div>
                  <div class="row"><span>Phone</span><b>{{ ctx?.supplier?.phone }}</b></div>
                  <div class="row"><span>Purchase Date</span><b>{{ date }}</b></div>
                </div>

                <div class="rv" *ngIf="!editId">
                  <h4><i class="fa-solid fa-wallet"></i> Payment</h4>
                  <ng-container *ngIf="wantsPay(); else noPay">
                    <div class="row"><span>Amount</span><b>{{ fmtMoney(payNow()) }}</b></div>
                    <div class="row"><span>Date</span><b>{{ pay.date || date }}</b></div>
                    <div class="row"><span>Method</span><b>{{ pay.method }}</b></div>
                    <div class="row"><span>Sender (ours)</span><b>{{ accLabel('sender') }}</b></div>
                    <div class="row"><span>Receiver</span><b>{{ accLabel('receiver') }}</b></div>
                    <div class="row" *ngIf="pay.reference"><span>Reference</span><b>{{ pay.reference }}</b></div>
                  </ng-container>
                  <ng-template #noPay>
                    <div class="muted" style="font-size:13.5px">No payment with this purchase.</div>
                  </ng-template>
                </div>

                <div class="rv full">
                  <h4><i class="fa-solid fa-boxes-stacked"></i> Products</h4>
                  <table class="rtable">
                    <thead>
                      <tr><th>#</th><th>Bag</th><th class="n">Rate</th><th class="n">Qty</th><th class="n">Total</th></tr>
                    </thead>
                    <tbody>
                      <tr *ngFor="let r of rows; let i = index">
                        <td>{{ i + 1 }}</td>
                        <td>{{ r.bagName }}</td>
                        <td class="n">{{ fmtMoney(+(r.rate || 0)) }}</td>
                        <td class="n">{{ r.quantity }}</td>
                        <td class="n">{{ fmtMoney(lineTotal(r)) }}</td>
                      </tr>
                    </tbody>
                  </table>
                  <div class="row" style="margin-top:8px" *ngIf="remarks">
                    <span>Remarks</span><b>{{ remarks }}</b>
                  </div>
                </div>
              </div>

              <div class="note" *ngIf="wantsPay() && (pay.senderTemp || pay.receiverTemp)">
                <i class="fa-solid fa-circle-info"></i>
                The account details you typed are saved only in this invoice's
                Remarks. They are not added to any account list.
              </div>
              <div class="note" *ngIf="editId">
                <i class="fa-solid fa-circle-info"></i>
                Payments are managed from
                <a routerLink="/purchase-history" style="text-decoration:underline">Billing History</a>
                or
                <a routerLink="/purchase-payments" style="text-decoration:underline">Payment History</a>.
              </div>
            </div>
            <div class="card-foot">
              <button class="btn btn-outline" (click)="back()">
                <i class="fa-solid fa-arrow-left"></i> Back
              </button>
              <button
                *ngIf="editId"
                class="btn btn-outline"
                routerLink="/purchase-history"
              >
                Cancel
              </button>
              <span class="sp"></span>
              <button
                class="btn btn-primary"
                [disabled]="saving"
                (click)="save()"
              >
                <i class="fa-solid fa-floppy-disk"></i>
                {{ saving ? 'Saving…' : editId ? 'Save Changes' : 'Save Purchase' }}
              </button>
            </div>
          </div>
        </div>

        <!-- ============ LIVE SUMMARY ============ -->
        <div>
          <div class="sum-card sticky">
            <div class="card-head">
              <span class="ico"><i class="fa-solid fa-file-invoice-dollar"></i></span>
              <div><h3>Invoice Summary</h3></div>
            </div>
            <div class="card-body">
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
              <p class="muted" style="font-size:11.5px;margin:10px 0 0">
                Previous balance is read live from the supplier ledger. The
                saved invoice shows the figures calculated by the server.
              </p>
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
  /** index of the visible step */
  step = 0;
  private uid = 0;
  private requestId = newRequestId();
  fmtMoney = fmtMoney;

  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  /* ------------------------------ steps ------------------------------ */
  /** editing an invoice has no payment step (payments are managed separately) */
  get steps(): Step[] {
    const s: Step[] = [
      { key: 'supplier', label: 'Supplier', icon: 'user-tie' },
      { key: 'products', label: 'Products', icon: 'boxes-stacked' },
    ];
    if (!this.editId)
      s.push({ key: 'payment', label: 'Payment', icon: 'wallet' });
    s.push({ key: 'review', label: 'Review & Save', icon: 'clipboard-check' });
    return s;
  }
  get current(): StepKey {
    return this.steps[Math.min(this.step, this.steps.length - 1)].key;
  }

  /** short line under each step circle */
  caption(key: StepKey): string {
    switch (key) {
      case 'supplier':
        return this.ctx?.supplier?.fullName || '';
      case 'products': {
        const n = this.rows.filter((r) => r.bagName.trim()).length;
        return n ? `${n} item${n > 1 ? 's' : ''} · ${fmtMoney(this.subtotal())}` : '';
      }
      case 'payment':
        return this.wantsPay() ? fmtMoney(this.payNow()) : 'No payment';
      default:
        return '';
    }
  }

  /** returns the first problem of a step, or null when the step is complete */
  private errorFor(key: StepKey): string | null {
    if (key === 'supplier') {
      if (!this.supplierId) return 'Select a supplier to continue.';
      if (!this.date) return 'Select the purchase date.';
      if (!this.ctx) return 'Loading supplier details… please try again.';
      return null;
    }
    if (key === 'products') {
      for (const [i, r] of this.rows.entries()) {
        if (!r.bagName.trim()) return `Row ${i + 1}: enter the bag name.`;
        if (!(Number(r.rate) > 0))
          return `Row ${i + 1}: enter a rate greater than zero.`;
        if (!(Number(r.quantity) > 0))
          return `Row ${i + 1}: enter a quantity greater than zero.`;
      }
      return null;
    }
    if (key === 'payment') {
      if (!this.wantsPay()) return null;
      if (
        (!this.pay.senderTemp && !this.pay.senderAccountId) ||
        (!this.pay.receiverTemp && !this.pay.receiverAccountId)
      )
        return 'Enter the sender and receiver account details in the Account Transaction boxes.';
      if (
        [this.pay.senderTemp, this.pay.receiverTemp].some(
          (a) => a && (!a.title || !a.bankName),
        )
      )
        return 'Account Title and Bank Name are required in both account boxes.';
      if ((this.pay.date || this.date) < this.date)
        return 'Payment date cannot be earlier than the purchase date.';
      return null;
    }
    return null;
  }

  next(): void {
    const err = this.errorFor(this.current);
    if (err) return this.toast.error(err);
    if (this.step < this.steps.length - 1) this.step++;
    this.scrollTop();
  }
  back(): void {
    if (this.step > 0) this.step--;
    this.scrollTop();
  }
  /** jump to a step; moving forward requires every step before it to be complete */
  goTo(i: number): void {
    if (i <= this.step) {
      this.step = i;
      return;
    }
    for (let j = this.step; j < i; j++) {
      const err = this.errorFor(this.steps[j].key);
      if (err) {
        this.step = j;
        return this.toast.error(err);
      }
    }
    this.step = i;
    this.scrollTop();
  }
  private scrollTop(): void {
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      /* non-browser */
    }
  }

  /** text for the review card: typed details or the chosen saved account */
  accLabel(side: 'sender' | 'receiver'): string {
    const t = side === 'sender' ? this.pay.senderTemp : this.pay.receiverTemp;
    if (t)
      return `${t.title} (${[t.bankName, t.accountNumber ? 'A/C ' + t.accountNumber : '']
        .filter(Boolean)
        .join(', ')})`;
    const id = side === 'sender' ? this.pay.senderAccountId : this.pay.receiverAccountId;
    const list =
      side === 'sender' ? this.ctx?.companyAccounts : this.ctx?.supplierAccounts;
    const a = (list || []).find((x) => x._id === id);
    return a ? `${a.title}${a.bankName ? ' (' + a.bankName + ')' : ''}` : '—';
  }

  wantsPay(): boolean {
    return !this.editId && Number(this.pay.amount) > 0;
  }

  /* ------------------------------ lifecycle ------------------------------ */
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
    // re-check every step; jump back to the first one that has a problem
    for (const [i, s] of this.steps.entries()) {
      const err = this.errorFor(s.key);
      if (err) {
        this.step = i;
        return this.toast.error(err);
      }
    }
    const items = this.rows.map((r) => ({
      bagName: r.bagName.trim(),
      rate: Number(r.rate),
      quantity: Number(r.quantity),
    }));
    const wantsPay = this.wantsPay();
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
    this.step = 0;
  }
}