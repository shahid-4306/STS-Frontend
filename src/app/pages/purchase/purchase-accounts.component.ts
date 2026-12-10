import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseService } from '../../services/purchase.service';
import { ToastService } from '../../services/toast.service';
import { PurchaseAccount, Supplier } from '../../models/purchase.models';
import { fmtMoney } from '../../shared/purchase-format.util';

@Component({
  selector: 'app-purchase-accounts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      .off {
        opacity: 0.55;
      }
    `,
  ],
  template: `
    <div class="toolbar">
      <div class="left pill-tabs" style="margin:0">
        <span
          class="pill"
          [class.active]="tab === 'company'"
          (click)="tab = 'company'"
          >Our accounts (sender)</span
        >
        <span
          class="pill"
          [class.active]="tab === 'supplier'"
          (click)="tab = 'supplier'"
          >Supplier accounts (receiver)</span
        >
        <label style="font-size:12.5px;margin-left:10px"
          ><input
            type="checkbox"
            [(ngModel)]="showInactive"
            (change)="load()"
          />
          show inactive</label
        >
      </div>
      <button class="btn btn-primary" (click)="openForm()">
        + Add Account
      </button>
    </div>

    <div class="panel">
      <div class="panel-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th *ngIf="tab === 'supplier'">Supplier</th>
                <th>Bank</th>
                <th>Account No.</th>
                <th class="right" *ngIf="tab === 'company'">Opening</th>
                <th class="right" *ngIf="tab === 'company'">Paid Out</th>
                <th class="right" *ngIf="tab === 'company'">Balance</th>
                <th class="right" *ngIf="tab === 'supplier'">Total Received</th>
                <th>Payments</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let a of visible()" [class.off]="!a.isActive">
                <td class="num muted">{{ a.displayId }}</td>
                <td>
                  {{ a.title }}
                  <span class="badge badge-neutral" *ngIf="!a.isActive"
                    >inactive</span
                  >
                </td>
                <td *ngIf="tab === 'supplier'">{{ a.supplierName }}</td>
                <td>{{ a.bankName || '—' }}</td>
                <td class="num">{{ a.accountNumber || '—' }}</td>
                <td class="right num" *ngIf="tab === 'company'">
                  {{ fmtMoney(a.openingBalance) }}
                </td>
                <td class="right num" *ngIf="tab === 'company'">
                  {{ fmtMoney(a.totalSent) }}
                </td>
                <td class="right num" *ngIf="tab === 'company'">
                  <strong>{{ fmtMoney(a.balance) }}</strong>
                </td>
                <td class="right num" *ngIf="tab === 'supplier'">
                  {{ fmtMoney(a.totalReceived) }}
                </td>
                <td class="num">{{ a.paymentCount }}</td>
                <td>
                  <div class="row-actions">
                    <button class="icon-btn" title="Edit" (click)="openForm(a)">
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      class="icon-btn"
                      [title]="a.isActive ? 'Deactivate' : 'Activate'"
                      (click)="toggle(a)"
                    >
                      <i
                        class="fa-solid"
                        [ngClass]="a.isActive ? 'fa-eye-slash' : 'fa-eye'"
                      ></i>
                    </button>
                    <button
                      class="icon-btn danger"
                      title="Delete"
                      (click)="remove(a)"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
              <tr class="empty-row" *ngIf="!visible().length">
                <td colspan="9">No accounts yet.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="modal-backdrop" *ngIf="showForm" (click)="backdrop($event)">
      <div class="modal">
        <div class="modal-head">
          <h3>
            {{
              editing
                ? 'Edit Account'
                : tab === 'company'
                  ? 'Add Our Account'
                  : 'Add Supplier Account'
            }}
          </h3>
          <button class="modal-close" (click)="showForm = false">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="field full" *ngIf="!editing && tab === 'supplier'">
              <label>Supplier</label>
              <select [(ngModel)]="form.supplierId">
                <option value="">— select supplier —</option>
                <option *ngFor="let s of suppliers" [value]="s._id">
                  {{ s.fullName }} · {{ s.city }}
                </option>
              </select>
            </div>
            <div class="field full">
              <label>Account Title</label
              ><input type="text" maxlength="120" [(ngModel)]="form.title" />
            </div>
            <div class="field">
              <label>Bank Name</label
              ><input type="text" maxlength="120" [(ngModel)]="form.bankName" />
            </div>
            <div class="field">
              <label>Account Number</label
              ><input
                type="text"
                maxlength="60"
                [(ngModel)]="form.accountNumber"
              />
            </div>
            <div class="field" *ngIf="tab === 'company'">
              <label>Opening Balance</label
              ><input type="number" [(ngModel)]="form.openingBalance" />
            </div>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" (click)="showForm = false">
            Cancel
          </button>
          <button class="btn btn-primary" [disabled]="saving" (click)="save()">
            Save
          </button>
        </div>
      </div>
    </div>
  `,
})
export class PurchaseAccountsComponent implements OnInit {
  all: PurchaseAccount[] = [];
  suppliers: Supplier[] = [];
  tab: 'company' | 'supplier' = 'company';
  showInactive = false;
  showForm = false;
  saving = false;
  editing: PurchaseAccount | null = null;
  form: any = {};
  fmtMoney = fmtMoney;
  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
  ) {}
  ngOnInit(): void {
    this.load();
    this.svc.suppliers().subscribe((r) => (this.suppliers = r.data));
  }
  load(): void {
    this.svc
      .accounts({ includeInactive: this.showInactive ? '1' : '' })
      .subscribe((r) => (this.all = r.data));
  }
  visible() {
    return this.all.filter((a) => a.ownerType === this.tab);
  }
  openForm(a?: PurchaseAccount): void {
    this.editing = a || null;
    this.form = a
      ? {
          title: a.title,
          bankName: a.bankName,
          accountNumber: a.accountNumber,
          openingBalance: a.openingBalance,
        }
      : {
          supplierId: '',
          title: '',
          bankName: '',
          accountNumber: '',
          openingBalance: 0,
        };
    this.showForm = true;
  }
  save(): void {
    if (this.saving) return;
    if (!this.form.title?.trim())
      return this.toast.error('Account title is required.');
    if (!this.editing && this.tab === 'supplier' && !this.form.supplierId)
      return this.toast.error('Select the supplier.');
    this.saving = true;
    const body: any = { ...this.form, ownerType: this.tab };
    const req = this.editing
      ? this.svc.updateAccount(this.editing._id, body)
      : this.svc.createAccount(body);
    req.subscribe({
      next: () => {
        this.saving = false;
        this.showForm = false;
        this.toast.success('Account saved.');
        this.load();
      },
      error: () => (this.saving = false),
    });
  }
  toggle(a: PurchaseAccount): void {
    this.svc
      .updateAccount(a._id, {
        title: a.title,
        bankName: a.bankName,
        accountNumber: a.accountNumber,
        openingBalance: a.openingBalance,
        isActive: !a.isActive,
      })
      .subscribe(() => this.load());
  }
  remove(a: PurchaseAccount): void {
    if (
      !confirm(
        `Delete account ${a.title}? Accounts with payment history cannot be deleted - deactivate them instead.`,
      )
    )
      return;
    this.svc.deleteAccount(a._id).subscribe(() => {
      this.toast.success('Account deleted.');
      this.load();
    });
  }
  backdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
      this.showForm = false;
  }
}
