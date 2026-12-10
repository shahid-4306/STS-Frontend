// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { PurchaseService } from '../../services/purchase.service';
// import { ToastService } from '../../services/toast.service';
// import { PurchaseAccount, Supplier } from '../../models/purchase.models';
// import { fmtMoney } from '../../shared/purchase-format.util';

// @Component({
//   selector: 'app-purchase-accounts',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   styles: [
//     `
//       .off {
//         // opacity: 0.55;
//       }
//     `,
//   ],
//   template: `
//     <div class="toolbar">
//       <div class="left pill-tabs" style="margin:0">
//         <span
//           class="pill"
//           [class.active]="tab === 'company'"
//           (click)="tab = 'company'"
//           >Our accounts (sender)</span
//         >
//         <span
//           class="pill"
//           [class.active]="tab === 'supplier'"
//           (click)="tab = 'supplier'"
//           >Supplier accounts (receiver)</span
//         >
//         <label style="font-size:12.5px;margin-left:10px"
//           ><input
//             type="checkbox"
//             [(ngModel)]="showInactive"
//             (change)="load()"
//           />
//           show inactive</label
//         >
//       </div>
//       <button class="btn btn-primary" (click)="openForm()">
//         + Add Account
//       </button>
//     </div>

//     <div class="panel">
//       <div class="panel-body">
//         <div class="table-wrap">
//           <table>
//             <thead>
//               <tr>
//                 <th>ID</th>
//                 <th>Title</th>
//                 <th *ngIf="tab === 'supplier'">Supplier</th>
//                 <th>Bank</th>
//                 <th>Account No.</th>
//                 <th class="right" *ngIf="tab === 'company'">Opening</th>
//                 <th class="right" *ngIf="tab === 'company'">Paid Out</th>
//                 <th class="right" *ngIf="tab === 'company'">Balance</th>
//                 <th class="right" *ngIf="tab === 'supplier'">Total Received</th>
//                 <th>Payments</th>
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr *ngFor="let a of visible()" [class.off]="!a.isActive">
//                 <td class="num muted">{{ a.displayId }}</td>
//                 <td>
//                   {{ a.title }}
//                   <span class="badge badge-neutral" *ngIf="!a.isActive"
//                     >inactive</span
//                   >
//                 </td>
//                 <td *ngIf="tab === 'supplier'">{{ a.supplierName }}</td>
//                 <td>{{ a.bankName || '—' }}</td>
//                 <td class="num">{{ a.accountNumber || '—' }}</td>
//                 <td class="right num" *ngIf="tab === 'company'">
//                   {{ fmtMoney(a.openingBalance) }}
//                 </td>
//                 <td class="right num" *ngIf="tab === 'company'">
//                   {{ fmtMoney(a.totalSent) }}
//                 </td>
//                 <td class="right num" *ngIf="tab === 'company'">
//                   <strong>{{ fmtMoney(a.balance) }}</strong>
//                 </td>
//                 <td class="right num" *ngIf="tab === 'supplier'">
//                   {{ fmtMoney(a.totalReceived) }}
//                 </td>
//                 <td class="num">{{ a.paymentCount }}</td>
//                 <td>
//                   <div class="row-actions">
//                     <button class="icon-btn" title="Edit" (click)="openForm(a)">
//                       <i class="fa-solid fa-pen"></i>
//                     </button>
//                     <button
//                       class="icon-btn"
//                       [title]="a.isActive ? 'Deactivate' : 'Activate'"
//                       (click)="toggle(a)"
//                     >
//                       <i
//                         class="fa-solid"
//                         [ngClass]="a.isActive ? 'fa-eye-slash' : 'fa-eye'"
//                       ></i>
//                     </button>
//                     <button
//                       class="icon-btn danger"
//                       title="Delete"
//                       (click)="remove(a)"
//                     >
//                       <i class="fa-solid fa-trash"></i>
//                     </button>
//                   </div>
//                 </td>
//               </tr>
//               <tr class="empty-row" *ngIf="!visible().length">
//                 <td colspan="9">No accounts yet.</td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>

//     <div class="modal-backdrop" *ngIf="showForm" (click)="backdrop($event)">
//       <div class="modal">
//         <div class="modal-head">
//           <h3>
//             {{
//               editing
//                 ? 'Edit Account'
//                 : tab === 'company'
//                   ? 'Add Our Account'
//                   : 'Add Supplier Account'
//             }}
//           </h3>
//           <button class="modal-close" (click)="showForm = false">
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="modal-body">
//           <div class="form-grid">
//             <div class="field full" *ngIf="!editing && tab === 'supplier'">
//               <label>Supplier</label>
//               <select [(ngModel)]="form.supplierId">
//                 <option value="">— select supplier —</option>
//                 <option *ngFor="let s of suppliers" [value]="s._id">
//                   {{ s.fullName }} · {{ s.city }}
//                 </option>
//               </select>
//             </div>
//             <div class="field full">
//               <label>Account Title</label
//               ><input type="text" maxlength="120" [(ngModel)]="form.title" />
//             </div>
//             <div class="field">
//               <label>Bank Name</label
//               ><input type="text" maxlength="120" [(ngModel)]="form.bankName" />
//             </div>
//             <div class="field">
//               <label>Account Number</label
//               ><input
//                 type="text"
//                 maxlength="60"
//                 [(ngModel)]="form.accountNumber"
//               />
//             </div>
//             <div class="field" *ngIf="tab === 'company'">
//               <label>Opening Balance</label
//               ><input type="number" [(ngModel)]="form.openingBalance" />
//             </div>
//           </div>
//         </div>
//         <div class="modal-foot">
//           <button class="btn btn-outline" (click)="showForm = false">
//             Cancel
//           </button>
//           <button class="btn btn-primary" [disabled]="saving" (click)="save()">
//             Save
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class PurchaseAccountsComponent implements OnInit {
//   all: PurchaseAccount[] = [];
//   suppliers: Supplier[] = [];
//   tab: 'company' | 'supplier' = 'company';
//   showInactive = false;
//   showForm = false;
//   saving = false;
//   editing: PurchaseAccount | null = null;
//   form: any = {};
//   fmtMoney = fmtMoney;
//   constructor(
//     private svc: PurchaseService,
//     private toast: ToastService,
//   ) {}
//   ngOnInit(): void {
//     this.load();
//     this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
//   }
//   load(): void {
//     this.svc
//       .accounts({ includeInactive: this.showInactive ? '1' : '' })
//       .subscribe((r) => (this.all = r.data));
//   }
//   visible() {
//     return this.all.filter((a) => a.ownerType === this.tab);
//   }
//   openForm(a?: PurchaseAccount): void {
//     this.editing = a || null;
//     this.form = a
//       ? {
//           title: a.title,
//           bankName: a.bankName,
//           accountNumber: a.accountNumber,
//           openingBalance: a.openingBalance,
//         }
//       : {
//           supplierId: '',
//           title: '',
//           bankName: '',
//           accountNumber: '',
//           openingBalance: 0,
//         };
//     this.showForm = true;
//   }
//   save(): void {
//     if (this.saving) return;
//     if (!this.form.title?.trim())
//       return this.toast.error('Account title is required.');
//     if (!this.editing && this.tab === 'supplier' && !this.form.supplierId)
//       return this.toast.error('Select the supplier.');
//     this.saving = true;
//     const body: any = { ...this.form, ownerType: this.tab };
//     const req = this.editing
//       ? this.svc.updateAccount(this.editing._id, body)
//       : this.svc.createAccount(body);
//     req.subscribe({
//       next: () => {
//         this.saving = false;
//         this.showForm = false;
//         this.toast.success('Account saved.');
//         this.load();
//       },
//       error: () => (this.saving = false),
//     });
//   }
//   toggle(a: PurchaseAccount): void {
//     this.svc
//       .updateAccount(a._id, {
//         title: a.title,
//         bankName: a.bankName,
//         accountNumber: a.accountNumber,
//         openingBalance: a.openingBalance,
//         isActive: !a.isActive,
//       })
//       .subscribe(() => this.load());
//   }
//   remove(a: PurchaseAccount): void {
//     if (
//       !confirm(
//         `Delete account ${a.title}? Accounts with payment history cannot be deleted - deactivate them instead.`,
//       )
//     )
//       return;
//     this.svc.deleteAccount(a._id).subscribe(() => {
//       this.toast.success('Account deleted.');
//       this.load();
//     });
//   }
//   backdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
//       this.showForm = false;
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseService } from '../../services/purchase.service';
import {
  PurchaseAccount,
  PurchasePaymentRec,
  Supplier,
} from '../../models/purchase.models';
import { fmtDate } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';

/**
 * Account Transactions: one consolidated list of every account-to-account
 * payment record (From = our account that paid, To = the supplier account that
 * received). Rows, totals and account balances all come from the database via
 * the purchase-payments and purchase-accounts APIs; nothing is stored here.
 */
@Component({
  selector: 'app-purchase-accounts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      .off {
        opacity: 0.55;
      }
      .off .amt {
        text-decoration: line-through;
      }
      .acc .t {
        font-weight: 600;
      }
      .acc .s {
        font-size: 11.5px;
        color: var(--ink-faint);
      }
      .dir {
        color: var(--amber-deep);
        text-align: center;
        width: 24px;
      }
      .acc-card {
        margin-bottom: 16px;
      }
    `,
  ],
  template: `
    <div class="kpi-grid">
      <div class="kpi alt">
        <div class="lbl">Transactions</div>
        <div class="val">{{ activeCount }}</div>
        <div class="sub" *ngIf="showVoid && count !== activeCount">
          + {{ count - activeCount }} deleted shown
        </div>
      </div>
      <div class="kpi good">
        <div class="lbl">Total Transferred</div>
        <div class="val">{{ fmtMoney(total) }}</div>
        <div class="sub">active records for the filters below</div>
      </div>
      <ng-container *ngIf="account">
        <div class="kpi" *ngIf="account.ownerType === 'company'">
          <div class="lbl">{{ account.title }} · Balance</div>
          <div class="val">{{ fmtMoney(account.balance) }}</div>
          <div class="sub">
            Opening {{ fmtMoney(account.openingBalance) }} − Paid out
            {{ fmtMoney(account.totalSent) }}
          </div>
        </div>
        <div class="kpi" *ngIf="account.ownerType === 'supplier'">
          <div class="lbl">{{ account.title }} · Received</div>
          <div class="val">{{ fmtMoney(account.totalReceived) }}</div>
          <div class="sub">{{ account.supplierName }}'s account</div>
        </div>
      </ng-container>
    </div>

    <div class="toolbar">
      <div class="left">
        <input
          type="text"
          [(ngModel)]="q"
          (keyup.enter)="load()"
          placeholder="Search txn, account, invoice, supplier, reference…"
          style="width:270px"
        />
        <select [(ngModel)]="accountId" (change)="load()">
          <option value="">All accounts</option>
          <optgroup label="Our accounts (pay out)">
            <option *ngFor="let a of company" [value]="a._id">
              {{ a.title }}{{ a.bankName ? ' · ' + a.bankName : ''
              }}{{ a.isActive ? '' : ' (inactive)' }}
            </option>
          </optgroup>
          <optgroup label="Supplier accounts (receive)">
            <option *ngFor="let a of supplierAccts" [value]="a._id">
              {{ a.title }} — {{ a.supplierName
              }}{{ a.isActive ? '' : ' (inactive)' }}
            </option>
          </optgroup>
        </select>
        <select [(ngModel)]="supplierId" (change)="load()">
          <option value="">All suppliers</option>
          <option *ngFor="let s of suppliers" [value]="s._id">
            {{ s.fullName }}
          </option>
        </select>
        <input type="date" [(ngModel)]="from" (change)="load()" title="From" />
        <input type="date" [(ngModel)]="to" (change)="load()" title="To" />
        <label style="font-size:12.5px"
          ><input type="checkbox" [(ngModel)]="showVoid" (change)="load()" />
          show deleted</label
        >
        <button class="btn btn-outline btn-sm" (click)="clear()">Clear</button>
        <button
          class="btn btn-outline btn-sm"
          (click)="load()"
          title="Reload from the database"
        >
          <i class="fa-solid fa-rotate"></i>
        </button>
      </div>
    </div>

    <div class="panel">
      <div class="panel-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Txn</th>
                <th>From Account (sender)</th>
                <th></th>
                <th>To Account (receiver)</th>
                <th class="right">Amount</th>
                <th>Method</th>
                <th>Reference</th>
                <th>Purchase · Supplier</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr
                *ngFor="let p of payments; trackBy: trackTx"
                [class.off]="p.status === 'void'"
              >
                <td>{{ fmtDate(p.dayKey) }}</td>
                <td class="num">
                  {{ p.displayId }}
                  <span class="badge badge-neutral" *ngIf="p.status === 'void'"
                    >deleted</span
                  >
                </td>
                <td class="acc">
                  <div class="t">{{ p.senderAccount?.title || '—' }}</div>
                  <div class="s">{{ accLine(p.senderAccount) }}</div>
                </td>
                <td class="dir">
                  <i class="fa-solid fa-arrow-right-long"></i>
                </td>
                <td class="acc">
                  <div class="t">{{ p.receiverAccount?.title || '—' }}</div>
                  <div class="s">{{ accLine(p.receiverAccount) }}</div>
                </td>
                <td class="right num amt">
                  <strong>{{ fmtMoney(p.amount) }}</strong>
                </td>
                <td>{{ p.method }}</td>
                <td>{{ p.reference || '—' }}</td>
                <td>
                  <span class="num">{{ p.purchaseDisplayId || '—' }}</span>
                  <div class="muted" style="font-size:12px">
                    {{ p.supplier?.fullName }}
                  </div>
                </td>
                <td style="font-size:12.5px">
                  {{ p.remarks || '' }}
                  <span class="muted" *ngIf="p.status === 'void'">{{
                    p.voidReason
                  }}</span>
                  <span class="muted" *ngIf="!p.remarks && p.status !== 'void'"
                    >—</span
                  >
                </td>
              </tr>
              <tr class="empty-row" *ngIf="!loading && !payments.length">
                <td colspan="10">No account transactions found.</td>
              </tr>
              <tr class="empty-row" *ngIf="loading && !payments.length">
                <td colspan="10">Loading…</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p
          class="muted"
          style="font-size:12px;padding:8px 12px"
          *ngIf="truncated"
        >
          Showing the newest records only — narrow the dates to see older ones.
        </p>
      </div>
    </div>
  `,
})
export class PurchaseAccountsComponent implements OnInit {
  payments: PurchasePaymentRec[] = [];
  total = 0;
  count = 0;
  activeCount = 0;
  truncated = false;
  loading = false;
  account: PurchaseAccount | null = null;
  suppliers: Supplier[] = [];
  company: PurchaseAccount[] = [];
  supplierAccts: PurchaseAccount[] = [];
  q = '';
  accountId = '';
  supplierId = '';
  from = '';
  to = '';
  showVoid = false;
  fmtDate = fmtDate;
  fmtMoney = fmtMoney;
  private seq = 0;

  constructor(private svc: PurchaseService) {}

  ngOnInit(): void {
    this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
    this.svc.accounts({ includeInactive: '1' }).subscribe((r) => {
      this.company = r.data.filter((a) => a.ownerType === 'company');
      this.supplierAccts = r.data.filter((a) => a.ownerType === 'supplier');
    });
    this.load();
  }

  load(): void {
    const mine = ++this.seq; // ignore responses of older, superseded requests
    this.loading = true;
    this.svc
      .payments({
        q: this.q.trim(),
        accountId: this.accountId,
        supplierId: this.supplierId,
        from: this.from,
        to: this.to,
        includeVoid: this.showVoid ? '1' : '',
      })
      .subscribe({
        next: (r) => {
          if (mine !== this.seq) return;
          this.loading = false;
          this.payments = r.data.payments;
          this.total = r.data.total;
          this.count = r.data.count;
          this.activeCount =
            r.data.activeCount ??
            r.data.payments.filter((p) => p.status === 'active').length;
          this.truncated = r.data.truncated;
          this.account = r.data.account || null;
        },
        error: () => {
          if (mine === this.seq) this.loading = false;
        },
      });
  }

  clear(): void {
    this.q = this.accountId = this.supplierId = this.from = this.to = '';
    this.showVoid = false;
    this.load();
  }

  accLine(a: PurchaseAccount | null | undefined): string {
    if (!a) return '';
    const owner =
      a.ownerType === 'company' ? 'Our account' : a.supplierName || 'Supplier';
    return [owner, a.bankName, a.accountNumber].filter(Boolean).join(' · ');
  }

  trackTx(_: number, p: PurchasePaymentRec) {
    return p._id;
  }
}
