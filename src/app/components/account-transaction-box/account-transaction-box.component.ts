// import {
//   Component,
//   EventEmitter,
//   Input,
//   OnChanges,
//   Output,
// } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { PurchaseService } from '../../services/purchase.service';
// import { ToastService } from '../../services/toast.service';
// import {
//   PurchaseAccount,
//   TempAccountInput,
// } from '../../models/purchase.models';
// import { fmtMoney } from '../../shared/purchase-format.util';

// interface Route {
//   key: string;
//   from: PurchaseAccount;
//   to: PurchaseAccount;
// }

// @Component({
//   selector: 'app-account-transaction-box',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   styles: [
//     `
//       .atb {
//         border: 1.5px solid var(--line);
//         border-radius: var(--radius);
//         background: var(--white);
//       }
//       .atb.idle {
//         background: var(--paper);
//       }
//       .atb-head {
//         display: flex;
//         justify-content: space-between;
//         align-items: center;
//         gap: 8px;
//         padding: 9px 12px;
//         border-bottom: 1px solid var(--line-soft);
//         font-size: 11px;
//         font-weight: 800;
//         text-transform: uppercase;
//         letter-spacing: 0.6px;
//         color: var(--ink-soft);
//       }
//       .atb-state {
//         font-weight: 600;
//         text-transform: none;
//         letter-spacing: 0;
//         font-size: 11.5px;
//       }
//       .atb-state.on {
//         color: var(--green);
//       }
//       .flow {
//         display: grid;
//         grid-template-columns: 1fr auto 1fr;
//         gap: 10px;
//         align-items: stretch;
//         padding: 12px;
//       }
//       .side {
//         border: 1px solid var(--line-soft);
//         border-radius: var(--radius);
//         padding: 9px 10px;
//         min-width: 0;
//         background: var(--paper);
//       }
//       .side .tag {
//         font-size: 10px;
//         font-weight: 800;
//         text-transform: uppercase;
//         letter-spacing: 0.6px;
//         color: var(--ink-faint);
//       }
//       .side .t {
//         font-weight: 700;
//         margin-top: 2px;
//         overflow-wrap: anywhere;
//       }
//       .side .s {
//         font-size: 12px;
//         color: var(--ink-soft);
//         overflow-wrap: anywhere;
//       }
//       .side .bal {
//         font-size: 11.5px;
//         margin-top: 5px;
//         color: var(--ink-soft);
//       }
//       .side .bal b {
//         font-family: var(--font-mono);
//       }
//       .side.empty {
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         color: var(--ink-faint);
//         font-size: 12.5px;
//         text-align: center;
//         min-height: 80px;
//       }
//       .arrow {
//         display: flex;
//         flex-direction: column;
//         align-items: center;
//         justify-content: center;
//         gap: 2px;
//         min-width: 86px;
//         color: var(--amber-deep);
//       }
//       .arrow .amt {
//         font-family: var(--font-mono);
//         font-weight: 700;
//         font-size: 13px;
//         color: var(--ink);
//       }
//       .arrow i {
//         font-size: 18px;
//       }
//       .routes {
//         border-top: 1px solid var(--line-soft);
//         padding: 8px 12px 10px;
//       }
//       .routes .lbl {
//         font-size: 11px;
//         color: var(--ink-faint);
//         margin-bottom: 6px;
//       }
//       .route {
//         display: flex;
//         align-items: center;
//         gap: 8px;
//         padding: 7px 9px;
//         border: 1px solid var(--line-soft);
//         border-radius: var(--radius);
//         margin-bottom: 6px;
//         cursor: pointer;
//         font-size: 13px;
//         background: var(--white);
//       }
//       .route:hover {
//         border-color: var(--amber-2);
//       }
//       .route.sel {
//         border-color: var(--amber);
//         background: rgba(193, 131, 43, 0.08);
//       }
//       .route .r-from,
//       .route .r-to {
//         flex: 1;
//         min-width: 0;
//         overflow-wrap: anywhere;
//       }
//       .route .r-arrow {
//         color: var(--amber-deep);
//         flex-shrink: 0;
//       }
//       .route .muted {
//         font-size: 11.5px;
//       }
//       .list {
//         max-height: 220px;
//         overflow-y: auto;
//       }
//       .actions {
//         display: flex;
//         gap: 14px;
//         flex-wrap: wrap;
//         padding: 0 12px 10px;
//         font-size: 12.5px;
//       }
//       .actions .link-btn {
//         cursor: pointer;
//         color: var(--amber-deep);
//         font-weight: 600;
//         text-decoration: underline;
//       }
//       /* NAYA STYLE BOX KE LIYE */
//       .newacc-box {
//         border: 2px dashed var(--amber-2);
//         border-radius: var(--radius);
//         padding: 12px;
//         background: #fffdfa;
//         margin: 10px 12px;
//       }
//       .newacc-box h5 {
//         margin: 0 0 10px;
//         font-size: 13px;
//         color: var(--ink);
//       }
//       .newacc-box .form-grid {
//         display: grid;
//         grid-template-columns: 1fr 1fr;
//         gap: 10px;
//       }
//       .newacc-box .field {
//         display: flex;
//         flex-direction: column;
//       }
//       .newacc-box .field.full {
//         grid-column: 1 / -1;
//       }
//       .newacc-box label {
//         font-size: 11px;
//         font-weight: 700;
//         color: var(--ink-soft);
//         margin-bottom: 3px;
//       }
//       .newacc-box input {
//         padding: 6px 8px;
//         border: 1px solid var(--line);
//         border-radius: 4px;
//         font-size: 12.5px;
//       }
//       .newacc-box .btns {
//         display: flex;
//         gap: 8px;
//         margin-top: 12px;
//       }
//       .warn {
//         color: var(--rust);
//         font-size: 12.5px;
//         padding: 0 12px 10px;
//       }
//       @media (max-width: 560px) {
//         .flow {
//           grid-template-columns: 1fr;
//         }
//         .arrow {
//           flex-direction: row;
//           gap: 8px;
//         }
//         .arrow i {
//           transform: rotate(90deg);
//         }
//         .newacc-box .form-grid {
//           grid-template-columns: 1fr;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div class="atb" [class.idle]="!active()">
//       <div class="atb-head">
//         <span><i class="fa-solid fa-right-left"></i> Account Transaction</span>
//         <span class="atb-state" [class.on]="active() && selected()">
//           {{
//             !active()
//               ? 'No payment — no transaction will be recorded'
//               : selected()
//                 ? 'Ready to record'
//                 : 'Choose the payment route'
//           }}
//         </span>
//       </div>

//       <ng-container *ngIf="!supplierId">
//         <div class="flow">
//           <div class="side empty" style="grid-column: 1 / -1">
//             Select a supplier to choose the payment accounts.
//           </div>
//         </div>
//       </ng-container>

//       <ng-container *ngIf="supplierId && !loaded">
//         <div class="flow">
//           <div class="side empty" style="grid-column: 1 / -1">
//             Loading accounts…
//           </div>
//         </div>
//       </ng-container>

//       <ng-container *ngIf="supplierId && loaded">
//         <!-- SELECTED ACCOUNT SUMMARY (Automatically shows Sender & Receiver details) -->
//         <div class="flow" *ngIf="selected() as r">
//           <div class="side">
//             <div class="tag">FROM · OUR ACCOUNT (SENDER)</div>
//             <div class="t">{{ r.from.title }}</div>
//             <div class="s">
//               {{ r.from.bankName || 'Bank not specified' }}
//               <span *ngIf="r.from.accountNumber"
//                 >· {{ r.from.accountNumber }}</span
//               >
//             </div>
//             <div class="bal" *ngIf="!r.from.temporary">
//               Current Balance: <b>{{ fmtMoney(r.from.balance) }}</b>
//               <ng-container *ngIf="active()">
//                 <br />After Payment:
//                 <b style="color:var(--green)">{{
//                   fmtMoney(afterBalance(r.from))
//                 }}</b>
//               </ng-container>
//             </div>
//             <div class="bal" *ngIf="r.from.temporary">
//               <b>This invoice only</b> — kept in its Remarks, not saved to the
//               account list.
//             </div>
//           </div>

//           <div class="arrow">
//             <span class="amt">{{ active() ? fmtMoney(amount) : '—' }}</span>
//             <i class="fa-solid fa-arrow-right-long"></i>
//           </div>

//           <div class="side">
//             <div class="tag">
//               TO · {{ supplierName || 'SUPPLIER' }} (RECEIVER)
//             </div>
//             <div class="t">{{ r.to.title }}</div>
//             <div class="s">
//               {{ r.to.bankName || 'Bank not specified' }}
//               <span *ngIf="r.to.accountNumber">· {{ r.to.accountNumber }}</span>
//             </div>
//             <div class="bal" *ngIf="!r.to.temporary">
//               Total Received So Far: <b>{{ fmtMoney(r.to.totalReceived) }}</b>
//             </div>
//             <div class="bal" *ngIf="r.to.temporary">
//               <b>This invoice only</b> — kept in its Remarks, not saved to the
//               account list.
//             </div>
//           </div>
//         </div>

//         <!-- IF NO ACCOUNT SELECTED YET -->
//         <div class="flow" *ngIf="!selected()">
//           <div class="side empty" style="grid-column: 1 / -1">
//             Please select or create an account below to see the transaction
//             flow.
//           </div>
//         </div>

//         <!-- ROUTES LIST -->
//         <div class="routes" *ngIf="routes.length">
//           <div class="lbl">
//             {{
//               routes.length === 1
//                 ? 'Payment route'
//                 : 'Choose the payment route (' + routes.length + ' available)'
//             }}
//           </div>
//           <div class="list">
//             <div
//               class="route"
//               *ngFor="let r of routes; trackBy: trackRoute"
//               [class.sel]="isSelected(r)"
//               (click)="choose(r)"
//               role="radio"
//               [attr.aria-checked]="isSelected(r)"
//             >
//               <i
//                 class="fa-regular"
//                 [ngClass]="isSelected(r) ? 'fa-circle-dot' : 'fa-circle'"
//               ></i>
//               <span class="r-from"
//                 >{{ r.from.title }}
//                 <span class="muted" *ngIf="r.from.bankName"
//                   >· {{ r.from.bankName }}</span
//                 ><span class="muted" *ngIf="r.from.temporary">
//                   (this invoice only)</span
//                 ></span
//               >
//               <i class="fa-solid fa-arrow-right r-arrow"></i>
//               <span class="r-to"
//                 >{{ r.to.title }}
//                 <span class="muted" *ngIf="r.to.bankName"
//                   >· {{ r.to.bankName }}</span
//                 ><span class="muted" *ngIf="r.to.temporary">
//                   (this invoice only)</span
//                 ></span
//               >
//             </div>
//           </div>
//         </div>

//         <p class="warn" *ngIf="!allCompany().length">
//           None of our (paying) accounts exist yet — add one below.
//         </p>
//         <p class="warn" *ngIf="!allSupplier().length">
//           {{ supplierName || 'This supplier' }} has no receiving account yet —
//           add one below.
//         </p>

//         <!-- BUTTONS TO OPEN FORM -->
//         <div class="actions" *ngIf="!creating">
//           <a class="link-btn" (click)="openNew('company')"
//             >+ New account (ours)</a
//           >
//           <a class="link-btn" (click)="openNew('supplier')"
//             >+ New account for {{ supplierName || 'supplier' }}</a
//           >
//         </div>

//         <!-- NEW ACCOUNT FORM BOX -->
//         <div class="newacc-box" *ngIf="creating">
//           <h5>
//             {{
//               creating === 'company'
//                 ? 'Account Details for This Invoice (Ours — Pays Out)'
//                 : 'Account Details for This Invoice — ' +
//                   (supplierName || 'supplier') +
//                   ' (Receives)'
//             }}
//           </h5>
//           <p class="muted" style="font-size:12px;margin:0 0 10px">
//             These details are saved only in this invoice's Remarks. They are not
//             added to any account list.
//           </p>
//           <div class="form-grid">
//             <!-- Account Title (Required) -->
//             <div class="field full">
//               <label>Account Title <span style="color:red">*</span></label>
//               <input
//                 type="text"
//                 maxlength="120"
//                 [(ngModel)]="form.title"
//                 placeholder="e.g. Meezan Bank Main"
//                 required
//               />
//             </div>

//             <!-- Bank Name (Required) -->
//             <div class="field">
//               <label>Bank Name <span style="color:red">*</span></label>
//               <input
//                 type="text"
//                 maxlength="120"
//                 [(ngModel)]="form.bankName"
//                 placeholder="e.g. Meezan"
//                 required
//               />
//             </div>

//             <!-- Account No (Optional) -->
//             <div class="field">
//               <label>Account No. <span class="muted">(optional)</span></label>
//               <input
//                 type="text"
//                 maxlength="60"
//                 [(ngModel)]="form.accountNumber"
//                 placeholder="e.g. 12345678"
//               />
//             </div>
//           </div>

//           <div class="btns">
//             <button
//               type="button"
//               class="btn btn-primary btn-sm"
//               [disabled]="saving || !form.title || !form.bankName"
//               (click)="createAccount()"
//             >
//               <i class="fa-solid fa-check"></i> Use for This Invoice
//             </button>
//             <button
//               type="button"
//               class="btn btn-outline btn-sm"
//               (click)="creating = null"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       </ng-container>
//     </div>
//   `,
// })
// export class AccountTransactionBoxComponent implements OnChanges {
//   @Input() companyAccounts: PurchaseAccount[] = [];
//   @Input() supplierAccounts: PurchaseAccount[] = [];
//   @Input() supplierId = '';
//   @Input() supplierName = '';
//   @Input() amount: number | null = null;
//   @Input() loaded = true;
//   @Input() senderAccountId = '';
//   @Output() senderAccountIdChange = new EventEmitter<string>();
//   @Input() receiverAccountId = '';
//   @Output() receiverAccountIdChange = new EventEmitter<string>();
//   /**
//    * Details of an account typed in for THIS invoice only (null when a saved
//    * account is selected). The parent sends them with the payment; they are
//    * stored in the invoice Remarks and never saved as an account record.
//    */
//   @Input() senderTemp: TempAccountInput | null = null;
//   @Output() senderTempChange = new EventEmitter<TempAccountInput | null>();
//   @Input() receiverTemp: TempAccountInput | null = null;
//   @Output() receiverTempChange = new EventEmitter<TempAccountInput | null>();
//   /** false = never pick a route automatically (used when editing a payment whose accounts are kept as they are) */
//   @Input() autoSelect = true;
//   /** kept for template compatibility; the box no longer creates saved accounts, so it never fires */
//   @Output() accountCreated = new EventEmitter<PurchaseAccount>();

//   routes: Route[] = [];
//   creating: 'company' | 'supplier' | null = null;
//   saving = false;
//   form = this.blankForm();
//   fmtMoney = fmtMoney;
//   /** accounts typed for this invoice only, in memory; never sent to the account API */
//   private created: PurchaseAccount[] = [];
//   private tempSeq = 0;
//   private lastSupplierId = '';

//   constructor(
//     private svc: PurchaseService,
//     private toast: ToastService,
//   ) {}

//   ngOnChanges(): void {
//     // typed-in accounts belong to one invoice form; drop them when the supplier changes or the form resets
//     if (this.supplierId !== this.lastSupplierId) {
//       this.lastSupplierId = this.supplierId;
//       this.created = [];
//     }
//     this.rebuild();
//   }

//   allCompany(): PurchaseAccount[] {
//     return this.merge(this.companyAccounts, 'company');
//   }
//   allSupplier(): PurchaseAccount[] {
//     return this.merge(this.supplierAccounts, 'supplier').filter(
//       (a) => a.supplierId === this.supplierId,
//     );
//   }

//   active(): boolean {
//     return Number(this.amount) > 0;
//   }
//   selected(): Route | null {
//     return (
//       this.routes.find(
//         (r) =>
//           r.from._id === this.senderAccountId &&
//           r.to._id === this.receiverAccountId,
//       ) || null
//     );
//   }
//   isSelected(r: Route): boolean {
//     return (
//       r.from._id === this.senderAccountId && r.to._id === this.receiverAccountId
//     );
//   }
//   trackRoute(_: number, r: Route) {
//     return r.key;
//   }
//   accLine(a: PurchaseAccount): string {
//     return [a.bankName, a.accountNumber].filter(Boolean).join(' · ') || '—';
//   }
//   afterBalance(a: PurchaseAccount): number {
//     const v = (Number(a.balance) || 0) - (Number(this.amount) || 0);
//     return Math.round((v + Number.EPSILON) * 100) / 100;
//   }

//   choose(r: Route): void {
//     this.setSelection(r.from._id, r.to._id);
//   }

//   openNew(kind: 'company' | 'supplier'): void {
//     this.form = this.blankForm();
//     this.creating = kind;
//   }

//   /**
//    * Adds account details for THIS invoice only. Nothing is sent to the server
//    * here: the details stay in memory, appear in this box only, and are saved
//    * in the invoice Remarks together with the invoice.
//    */
//   createAccount(): void {
//     if (this.saving || !this.creating) return;
//     const title = this.form.title.trim();
//     const bankName = this.form.bankName.trim();

//     if (!title) return this.toast.error('Account title is required.');
//     if (!bankName) return this.toast.error('Bank name is required.');

//     const kind = this.creating;
//     if (kind === 'supplier' && !this.supplierId)
//       return this.toast.error('Select a supplier first.');

//     const acc: PurchaseAccount = {
//       _id: `tmp:${kind}:${++this.tempSeq}`,
//       displayId: '',
//       ownerType: kind,
//       supplierId: kind === 'supplier' ? this.supplierId : null,
//       title,
//       bankName,
//       accountNumber: this.form.accountNumber.trim(),
//       openingBalance: 0,
//       isActive: true,
//       balance: 0,
//       totalSent: 0,
//       totalReceived: 0,
//       paymentCount: 0,
//       temporary: true,
//     };
//     this.created.push(acc);
//     this.creating = null;
//     this.toast.success('Account added to this invoice only.');

//     const company = this.allCompany();
//     const supplier = this.allSupplier();
//     const sender =
//       kind === 'company'
//         ? acc._id
//         : this.senderAccountId || (company.length === 1 ? company[0]._id : '');
//     const receiver =
//       kind === 'supplier'
//         ? acc._id
//         : this.receiverAccountId ||
//           (supplier.length === 1 ? supplier[0]._id : '');
//     this.rebuild();
//     this.setSelection(sender, receiver);
//   }

//   private merge(list: PurchaseAccount[], type: 'company' | 'supplier') {
//     const ids = new Set(list.map((a) => a._id));
//     return [
//       ...list,
//       ...this.created.filter(
//         (a) => a.ownerType === type && a.isActive && !ids.has(a._id),
//       ),
//     ];
//   }

//   private rebuild(): void {
//     const company = this.allCompany();
//     const supplier = this.allSupplier();
//     this.routes = [];
//     for (const f of company)
//       for (const t of supplier)
//         this.routes.push({ key: f._id + '>' + t._id, from: f, to: t });

//     if (!this.loaded || !this.supplierId || !this.autoSelect) return;
//     const okSender = company.some((a) => a._id === this.senderAccountId);
//     const okReceiver = supplier.some((a) => a._id === this.receiverAccountId);
//     if (okSender && okReceiver) return;

//     if (this.routes.length === 1) {
//       const r = this.routes[0];
//       this.defer(() => this.setSelection(r.from._id, r.to._id));
//     } else {
//       const s = okSender ? this.senderAccountId : '';
//       const rc = okReceiver ? this.receiverAccountId : '';
//       if (s !== this.senderAccountId || rc !== this.receiverAccountId)
//         this.defer(() => this.setSelection(s, rc));
//     }
//   }

//   private setSelection(sender: string, receiver: string): void {
//     if (sender !== this.senderAccountId) {
//       this.senderAccountId = sender;
//       this.senderAccountIdChange.emit(sender);
//     }
//     if (receiver !== this.receiverAccountId) {
//       this.receiverAccountId = receiver;
//       this.receiverAccountIdChange.emit(receiver);
//     }
//     this.publishTemp();
//   }

//   /** tells the parent which side (if any) is an invoice-only account, with its details */
//   private publishTemp(): void {
//     const pick = (id: string): TempAccountInput | null => {
//       const a = this.created.find((x) => x._id === id);
//       return a
//         ? {
//             title: a.title,
//             bankName: a.bankName,
//             accountNumber: a.accountNumber,
//           }
//         : null;
//     };
//     const s = pick(this.senderAccountId);
//     const r = pick(this.receiverAccountId);
//     if (JSON.stringify(s) !== JSON.stringify(this.senderTemp)) {
//       this.senderTemp = s;
//       this.senderTempChange.emit(s);
//     }
//     if (JSON.stringify(r) !== JSON.stringify(this.receiverTemp)) {
//       this.receiverTemp = r;
//       this.receiverTempChange.emit(r);
//     }
//   }

//   private defer(fn: () => void): void {
//     Promise.resolve().then(fn);
//   }

//   private blankForm() {
//     return {
//       title: '',
//       bankName: '',
//       accountNumber: '',
//       openingBalance: 0 as number | null,
//     };
//   }
// }

import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  PurchaseAccount,
  TempAccountInput,
} from '../../models/purchase.models';
import { fmtMoney } from '../../shared/purchase-format.util';

interface Route {
  key: string;
  from: PurchaseAccount;
  to: PurchaseAccount;
}

@Component({
  selector: 'app-account-transaction-box',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      .atb {
        border: 1.5px solid var(--line);
        border-radius: var(--radius);
        background: var(--white);
      }
      .atb.idle {
        background: var(--paper);
      }
      .atb-head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        padding: 9px 12px;
        border-bottom: 1px solid var(--line-soft);
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        color: var(--ink-soft);
      }
      .atb-state {
        font-weight: 600;
        text-transform: none;
        letter-spacing: 0;
        font-size: 11.5px;
      }
      .atb-state.on {
        color: var(--green);
      }
      .flow {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        gap: 10px;
        align-items: stretch;
        padding: 12px;
      }
      .side {
        border: 1px solid var(--line-soft);
        border-radius: var(--radius);
        padding: 9px 10px;
        min-width: 0;
        background: var(--paper);
      }
      .side .tag {
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.6px;
        color: var(--ink-faint);
      }
      .side .t {
        font-weight: 700;
        margin-top: 2px;
        overflow-wrap: anywhere;
      }
      .side .s {
        font-size: 12px;
        color: var(--ink-soft);
        overflow-wrap: anywhere;
      }
      .side .bal {
        font-size: 11.5px;
        margin-top: 5px;
        color: var(--ink-soft);
      }
      .side .bal b {
        font-family: var(--font-mono);
      }
      .side.empty {
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ink-faint);
        font-size: 12.5px;
        text-align: center;
        min-height: 80px;
      }
      .arrow {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        min-width: 86px;
        color: var(--amber-deep);
      }
      .arrow .amt {
        font-family: var(--font-mono);
        font-weight: 700;
        font-size: 13px;
        color: var(--ink);
      }
      .arrow i {
        font-size: 18px;
      }
      .routes {
        border-top: 1px solid var(--line-soft);
        padding: 8px 12px 10px;
      }
      .routes .lbl {
        font-size: 11px;
        color: var(--ink-faint);
        margin-bottom: 6px;
      }
      .route {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 7px 9px;
        border: 1px solid var(--line-soft);
        border-radius: var(--radius);
        margin-bottom: 6px;
        cursor: pointer;
        font-size: 13px;
        background: var(--white);
      }
      .route:hover {
        border-color: var(--amber-2);
      }
      .route.sel {
        border-color: var(--amber);
        background: rgba(193, 131, 43, 0.08);
      }
      .route .r-from,
      .route .r-to {
        flex: 1;
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .route .r-arrow {
        color: var(--amber-deep);
        flex-shrink: 0;
      }
      .route .muted {
        font-size: 11.5px;
      }
      .list {
        max-height: 220px;
        overflow-y: auto;
      }
      .actions {
        display: flex;
        gap: 14px;
        flex-wrap: wrap;
        padding: 0 12px 10px;
        font-size: 12.5px;
      }
      .actions .link-btn {
        cursor: pointer;
        color: var(--amber-deep);
        font-weight: 600;
        text-decoration: underline;
      }
      /* NAYA STYLE BOX KE LIYE */
      .boxes {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      @media (max-width: 700px) {
        .boxes {
          grid-template-columns: 1fr;
        }
      }
      .newacc-box {
        border: 2px dashed var(--amber-2);
        border-radius: var(--radius);
        padding: 12px;
        background: #fffdfa;
        margin: 10px 12px;
      }
      .newacc-box h5 {
        margin: 0 0 10px;
        font-size: 13px;
        color: var(--ink);
      }
      .newacc-box .form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
      }
      .newacc-box .field {
        display: flex;
        flex-direction: column;
      }
      .newacc-box .field.full {
        grid-column: 1 / -1;
      }
      .newacc-box label {
        font-size: 11px;
        font-weight: 700;
        color: var(--ink-soft);
        margin-bottom: 3px;
      }
      .newacc-box input {
        padding: 6px 8px;
        border: 1px solid var(--line);
        border-radius: 4px;
        font-size: 12.5px;
      }
      .newacc-box .btns {
        display: flex;
        gap: 8px;
        margin-top: 12px;
      }
      .warn {
        color: var(--rust);
        font-size: 12.5px;
        padding: 0 12px 10px;
      }
      @media (max-width: 560px) {
        .flow {
          grid-template-columns: 1fr;
        }
        .arrow {
          flex-direction: row;
          gap: 8px;
        }
        .arrow i {
          transform: rotate(90deg);
        }
        .newacc-box .form-grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
  template: `
    <div class="atb" [class.idle]="!active()">
      <div class="atb-head">
        <span><i class="fa-solid fa-right-left"></i> Account Transaction</span>
        <span class="atb-state" [class.on]="active() && ready()">
          {{
            !active()
              ? 'No payment — no transaction will be recorded'
              : ready()
                ? 'Ready to record'
                : 'Enter the sender and receiver account details'
          }}
        </span>
      </div>

      <ng-container *ngIf="!supplierId">
        <div class="flow">
          <div class="side empty" style="grid-column: 1 / -1">
            Select a supplier to choose the payment accounts.
          </div>
        </div>
      </ng-container>

      <ng-container *ngIf="supplierId && !loaded">
        <div class="flow">
          <div class="side empty" style="grid-column: 1 / -1">
            Loading accounts…
          </div>
        </div>
      </ng-container>

      <ng-container *ngIf="supplierId && loaded">
        <!-- TWO ENTRY BOXES: details typed here belong to THIS invoice only -->
        <div class="boxes">
          <div class="newacc-box">
            <h5>Sender Account — Ours (Pays Out)</h5>
            <div class="form-grid">
              <div class="field full">
                <label>Account Title <span style="color:red">*</span></label>
                <input
                  type="text"
                  maxlength="120"
                  [(ngModel)]="sBox.title"
                  (ngModelChange)="onType()"
                  placeholder="e.g. Meezan Bank Main"
                />
              </div>
              <div class="field">
                <label>Bank Name <span style="color:red">*</span></label>
                <input
                  type="text"
                  maxlength="120"
                  [(ngModel)]="sBox.bankName"
                  (ngModelChange)="onType()"
                  placeholder="e.g. Meezan"
                />
              </div>
              <div class="field">
                <label>Account No. <span class="muted">(optional)</span></label>
                <input
                  type="text"
                  maxlength="60"
                  [(ngModel)]="sBox.accountNumber"
                  (ngModelChange)="onType()"
                  placeholder="e.g. 12345678"
                />
              </div>
            </div>
          </div>

          <div class="newacc-box">
            <h5>
              Receiver Account — {{ supplierName || 'Supplier' }} (Receives)
            </h5>
            <div class="form-grid">
              <div class="field full">
                <label>Account Title <span style="color:red">*</span></label>
                <input
                  type="text"
                  maxlength="120"
                  [(ngModel)]="rBox.title"
                  (ngModelChange)="onType()"
                  placeholder="e.g. Al-Madina Meezan"
                />
              </div>
              <div class="field">
                <label>Bank Name <span style="color:red">*</span></label>
                <input
                  type="text"
                  maxlength="120"
                  [(ngModel)]="rBox.bankName"
                  (ngModelChange)="onType()"
                  placeholder="e.g. Meezan"
                />
              </div>
              <div class="field">
                <label>Account No. <span class="muted">(optional)</span></label>
                <input
                  type="text"
                  maxlength="60"
                  [(ngModel)]="rBox.accountNumber"
                  (ngModelChange)="onType()"
                  placeholder="e.g. 12345678"
                />
              </div>
            </div>
          </div>
        </div>
        <p class="muted" style="font-size:12px;margin:8px 0 0">
          These details are saved only in this invoice's Remarks. They are not
          added to any account list.
        </p>

        <!-- SAVED ACCOUNT ROUTES (existing accounts, unchanged) -->
        <div class="flow" *ngIf="(typing() ? null : selected()) as r">
          <div class="side">
            <div class="tag">FROM · OUR ACCOUNT (SENDER)</div>
            <div class="t">{{ r.from.title }}</div>
            <div class="s">
              {{ r.from.bankName || 'Bank not specified' }}
              <span *ngIf="r.from.accountNumber"
                >· {{ r.from.accountNumber }}</span
              >
            </div>
            <div class="bal">
              Current Balance: <b>{{ fmtMoney(r.from.balance) }}</b>
              <ng-container *ngIf="active()">
                <br />After Payment:
                <b style="color:var(--green)">{{
                  fmtMoney(afterBalance(r.from))
                }}</b>
              </ng-container>
            </div>
          </div>

          <div class="arrow">
            <span class="amt">{{ active() ? fmtMoney(amount) : '—' }}</span>
            <i class="fa-solid fa-arrow-right-long"></i>
          </div>

          <div class="side">
            <div class="tag">
              TO · {{ supplierName || 'SUPPLIER' }} (RECEIVER)
            </div>
            <div class="t">{{ r.to.title }}</div>
            <div class="s">
              {{ r.to.bankName || 'Bank not specified' }}
              <span *ngIf="r.to.accountNumber">· {{ r.to.accountNumber }}</span>
            </div>
            <div class="bal">
              Total Received So Far: <b>{{ fmtMoney(r.to.totalReceived) }}</b>
            </div>
          </div>
        </div>

        <div class="routes" *ngIf="routes.length">
          <div class="lbl">
            {{
              routes.length === 1
                ? 'Or use the saved payment route'
                : 'Or choose a saved payment route (' + routes.length + ' available)'
            }}
          </div>
          <div class="list">
            <div
              class="route"
              *ngFor="let r of routes; trackBy: trackRoute"
              [class.sel]="isSelected(r) && !typing()"
              (click)="choose(r)"
              role="radio"
              [attr.aria-checked]="isSelected(r) && !typing()"
            >
              <i
                class="fa-regular"
                [ngClass]="
                  isSelected(r) && !typing() ? 'fa-circle-dot' : 'fa-circle'
                "
              ></i>
              <span class="r-from"
                >{{ r.from.title }}
                <span class="muted" *ngIf="r.from.bankName"
                  >· {{ r.from.bankName }}</span
                ></span
              >
              <i class="fa-solid fa-arrow-right r-arrow"></i>
              <span class="r-to"
                >{{ r.to.title }}
                <span class="muted" *ngIf="r.to.bankName"
                  >· {{ r.to.bankName }}</span
                ></span
              >
            </div>
          </div>
        </div>
      </ng-container>
    </div>
  `,
})
export class AccountTransactionBoxComponent implements OnChanges {
  @Input() companyAccounts: PurchaseAccount[] = [];
  @Input() supplierAccounts: PurchaseAccount[] = [];
  @Input() supplierId = '';
  @Input() supplierName = '';
  @Input() amount: number | null = null;
  @Input() loaded = true;
  @Input() senderAccountId = '';
  @Output() senderAccountIdChange = new EventEmitter<string>();
  @Input() receiverAccountId = '';
  @Output() receiverAccountIdChange = new EventEmitter<string>();
  /**
   * Details of an account typed in for THIS invoice only (null when a saved
   * account is selected). The parent sends them with the payment; they are
   * stored in the invoice Remarks and never saved as an account record.
   */
  @Input() senderTemp: TempAccountInput | null = null;
  @Output() senderTempChange = new EventEmitter<TempAccountInput | null>();
  @Input() receiverTemp: TempAccountInput | null = null;
  @Output() receiverTempChange = new EventEmitter<TempAccountInput | null>();
  /** false = never pick a saved route automatically (used when editing a payment whose accounts are kept as they are) */
  @Input() autoSelect = true;
  /** kept for template compatibility; the box never creates saved accounts, so it never fires */
  @Output() accountCreated = new EventEmitter<PurchaseAccount>();

  routes: Route[] = [];
  fmtMoney = fmtMoney;
  /**
   * The two entry boxes. What is typed here belongs to the current invoice
   * only: it is sent with the payment, stored in that invoice's Remarks, and
   * never saved as an account record.
   */
  sBox: TempAccountInput = this.blankBox();
  rBox: TempAccountInput = this.blankBox();

  constructor() {}

  ngOnChanges(): void {
    // the parent cleared the details (new invoice / supplier change) -> clear the boxes
    if (!this.senderTemp && !this.isEmpty(this.sBox)) this.sBox = this.blankBox();
    if (!this.receiverTemp && !this.isEmpty(this.rBox))
      this.rBox = this.blankBox();
    this.rebuild();
  }

  allCompany(): PurchaseAccount[] {
    return this.companyAccounts.filter((a) => a.isActive);
  }
  allSupplier(): PurchaseAccount[] {
    return this.supplierAccounts.filter(
      (a) => a.isActive && a.supplierId === this.supplierId,
    );
  }

  active(): boolean {
    return Number(this.amount) > 0;
  }
  /** true while anything is typed in either box */
  typing(): boolean {
    return !this.isEmpty(this.sBox) || !this.isEmpty(this.rBox);
  }
  private complete(b: TempAccountInput): boolean {
    return !!b.title.trim() && !!b.bankName.trim();
  }
  /** both sides have usable details: typed in the boxes, or a saved account chosen */
  ready(): boolean {
    const savedS = this.allCompany().some((a) => a._id === this.senderAccountId);
    const savedR = this.allSupplier().some(
      (a) => a._id === this.receiverAccountId,
    );
    return (
      (this.complete(this.sBox) || (this.isEmpty(this.sBox) && savedS)) &&
      (this.complete(this.rBox) || (this.isEmpty(this.rBox) && savedR))
    );
  }
  selected(): Route | null {
    return (
      this.routes.find(
        (r) =>
          r.from._id === this.senderAccountId &&
          r.to._id === this.receiverAccountId,
      ) || null
    );
  }
  isSelected(r: Route): boolean {
    return (
      r.from._id === this.senderAccountId && r.to._id === this.receiverAccountId
    );
  }
  trackRoute(_: number, r: Route) {
    return r.key;
  }
  afterBalance(a: PurchaseAccount): number {
    const v = (Number(a.balance) || 0) - (Number(this.amount) || 0);
    return Math.round((v + Number.EPSILON) * 100) / 100;
  }

  /** choosing a saved route replaces anything typed in the boxes */
  choose(r: Route): void {
    this.sBox = this.blankBox();
    this.rBox = this.blankBox();
    this.onType();
    this.setSelection(r.from._id, r.to._id);
  }

  /** tells the parent what is typed (null when a box is empty) */
  onType(): void {
    const pick = (b: TempAccountInput): TempAccountInput | null =>
      this.isEmpty(b)
        ? null
        : {
            title: b.title.trim(),
            bankName: b.bankName.trim(),
            accountNumber: b.accountNumber.trim(),
          };
    const s = pick(this.sBox);
    const r = pick(this.rBox);
    if (JSON.stringify(s) !== JSON.stringify(this.senderTemp)) {
      this.senderTemp = s;
      this.senderTempChange.emit(s);
    }
    if (JSON.stringify(r) !== JSON.stringify(this.receiverTemp)) {
      this.receiverTemp = r;
      this.receiverTempChange.emit(r);
    }
  }

  private rebuild(): void {
    const company = this.allCompany();
    const supplier = this.allSupplier();
    this.routes = [];
    for (const f of company)
      for (const t of supplier)
        this.routes.push({ key: f._id + '>' + t._id, from: f, to: t });

    if (!this.loaded || !this.supplierId || !this.autoSelect) return;
    const okSender = company.some((a) => a._id === this.senderAccountId);
    const okReceiver = supplier.some((a) => a._id === this.receiverAccountId);
    if (okSender && okReceiver) return;

    if (this.routes.length === 1) {
      const r = this.routes[0];
      this.defer(() => this.setSelection(r.from._id, r.to._id));
    } else {
      const s = okSender ? this.senderAccountId : '';
      const rc = okReceiver ? this.receiverAccountId : '';
      if (s !== this.senderAccountId || rc !== this.receiverAccountId)
        this.defer(() => this.setSelection(s, rc));
    }
  }

  private setSelection(sender: string, receiver: string): void {
    if (sender !== this.senderAccountId) {
      this.senderAccountId = sender;
      this.senderAccountIdChange.emit(sender);
    }
    if (receiver !== this.receiverAccountId) {
      this.receiverAccountId = receiver;
      this.receiverAccountIdChange.emit(receiver);
    }
  }

  private isEmpty(b: TempAccountInput): boolean {
    return !b.title.trim() && !b.bankName.trim() && !b.accountNumber.trim();
  }

  private defer(fn: () => void): void {
    Promise.resolve().then(fn);
  }

  private blankBox(): TempAccountInput {
    return { title: '', bankName: '', accountNumber: '' };
  }
}
