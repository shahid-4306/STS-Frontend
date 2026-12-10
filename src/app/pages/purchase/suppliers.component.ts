import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PurchaseService } from '../../services/purchase.service';
import { ToastService } from '../../services/toast.service';
import { Supplier, SupplierLedger } from '../../models/purchase.models';
import { fmtDate, todayIso } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';

@Component({
  selector: 'app-suppliers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      .neg {
        color: var(--green);
      }
      .pos {
        color: var(--rust);
      }
      .tag {
        font-size: 10.5px;
        color: var(--ink-faint);
      }
      tr.rev td {
        color: var(--ink-faint);
        text-decoration: line-through;
      }
    `,
  ],
  template: `
    <div class="kpi-grid">
      <div class="kpi alt">
        <div class="lbl">Suppliers</div>
        <div class="val">{{ suppliers.length }}</div>
      </div>
      <div class="kpi warn">
        <div class="lbl">Total We Owe</div>
        <div class="val">{{ fmtMoney(totalArrears()) }}</div>
        <div class="sub">from supplier ledgers</div>
      </div>
      <div class="kpi good">
        <div class="lbl">Total Advance Held</div>
        <div class="val">{{ fmtMoney(totalAdvance()) }}</div>
        <div class="sub">prepaid to suppliers</div>
      </div>
    </div>

    <div class="toolbar">
      <div class="left">
        <input
          type="text"
          [(ngModel)]="search"
          (input)="load()"
          placeholder="Search name, city, phone…"
          style="width:280px"
        />
      </div>
      <button class="btn btn-primary" (click)="openForm()">
        + Add Supplier
      </button>
    </div>

    <div class="panel">
      <div class="panel-body">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>City</th>
                <th>Phone</th>
                <th class="right">Total Purchases</th>
                <th class="right">Total Paid</th>
                <th class="right">Arrears</th>
                <th class="right">Advance</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let s of suppliers; trackBy: track">
                <td class="num muted">{{ s.displayId }}</td>
                <td>{{ s.fullName }}</td>
                <td>{{ s.city }}</td>
                <td>{{ s.phone }}</td>
                <td class="right num">{{ fmtMoney(s.totalPurchases) }}</td>
                <td class="right num">{{ fmtMoney(s.totalPaid) }}</td>
                <td class="right num" [class.pos]="s.arrears > 0">
                  {{ fmtMoney(s.arrears) }}
                </td>
                <td class="right num" [class.neg]="s.advance > 0">
                  {{ fmtMoney(s.advance) }}
                </td>
                <td>
                  <div class="row-actions">
                    <button
                      class="icon-btn"
                      title="Ledger"
                      (click)="openLedger(s)"
                    >
                      <i class="fa-solid fa-book"></i>
                    </button>
                    <button class="icon-btn" title="Edit" (click)="openForm(s)">
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      class="icon-btn danger"
                      title="Delete"
                      (click)="remove(s)"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
              <tr class="empty-row" *ngIf="!suppliers.length">
                <td colspan="9">No suppliers yet. Add your first supplier.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- add / edit -->
    <div
      class="modal-backdrop"
      *ngIf="showForm"
      (click)="backdrop($event, 'form')"
    >
      <div class="modal">
        <div class="modal-head">
          <h3>{{ editing ? 'Edit Supplier' : 'Add Supplier' }}</h3>
          <button class="modal-close" (click)="showForm = false">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-grid">
            <div class="field full">
              <label>Name</label
              ><input type="text" maxlength="120" [(ngModel)]="form.fullName" />
            </div>
            <div class="field">
              <label>City</label
              ><input type="text" maxlength="80" [(ngModel)]="form.city" />
            </div>
            <div class="field">
              <label>Phone Number</label
              ><input type="text" maxlength="20" [(ngModel)]="form.phone" />
            </div>
          </div>
          <ng-container *ngIf="!editing">
            <div class="section-title" style="margin-top:18px">
              Opening balance (optional)
            </div>
            <p class="muted" style="font-size:12px;margin-bottom:8px">
              Enter what you already owed this supplier (arrears) or what you
              had prepaid (advance) before using this system. It becomes the
              first ledger entry.
            </p>
            <div class="form-grid">
              <div class="field">
                <label>Type</label>
                <select [(ngModel)]="form.openKind">
                  <option value="arrears">Arrears (we owe supplier)</option>
                  <option value="advance">Advance (supplier holds ours)</option>
                </select>
              </div>
              <div class="field">
                <label>Amount</label
                ><input type="number" min="0" [(ngModel)]="form.openAmount" />
              </div>
              <div class="field">
                <label>As of date</label
                ><input type="date" [(ngModel)]="form.openDate" />
              </div>
            </div>
          </ng-container>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" (click)="showForm = false">
            Cancel
          </button>
          <button class="btn btn-primary" [disabled]="saving" (click)="save()">
            {{ editing ? 'Save Changes' : 'Add Supplier' }}
          </button>
        </div>
      </div>
    </div>

    <!-- ledger -->
    <div
      class="modal-backdrop"
      *ngIf="ledgerFor"
      (click)="backdrop($event, 'ledger')"
    >
      <div class="modal wide" style="max-width:980px;width:96vw">
        <div class="modal-head">
          <h3>
            Supplier Ledger — {{ ledgerFor.fullName }}
            <span class="tag"
              >{{ ledgerFor.city }} · {{ ledgerFor.phone }}</span
            >
          </h3>
          <button class="modal-close" (click)="ledgerFor = null">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="kpi-grid" *ngIf="ledger">
            <div class="kpi warn">
              <div class="lbl">Arrears</div>
              <div class="val">{{ fmtMoney(ledger.supplier.arrears) }}</div>
            </div>
            <div class="kpi good">
              <div class="lbl">Advance</div>
              <div class="val">{{ fmtMoney(ledger.supplier.advance) }}</div>
            </div>
            <div class="kpi alt">
              <div class="lbl">Total Purchases</div>
              <div class="val">
                {{ fmtMoney(ledger.supplier.totalPurchases) }}
              </div>
            </div>
            <div class="kpi alt">
              <div class="lbl">Total Paid</div>
              <div class="val">{{ fmtMoney(ledger.supplier.totalPaid) }}</div>
            </div>
          </div>
          <div class="toolbar">
            <div class="left">
              <input
                type="date"
                [(ngModel)]="lFrom"
                (change)="reloadLedger()"
                title="From"
              />
              <input
                type="date"
                [(ngModel)]="lTo"
                (change)="reloadLedger()"
                title="To"
              />
              <label style="font-size:12.5px"
                ><input
                  type="checkbox"
                  [(ngModel)]="lRev"
                  (change)="reloadLedger()"
                />
                show reversed entries</label
              >
            </div>
          </div>
          <div class="table-wrap" *ngIf="ledger">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Ref</th>
                  <th>Description</th>
                  <th class="right">Debit (paid)</th>
                  <th class="right">Credit (owed)</th>
                  <th class="right">Balance</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr *ngIf="lFrom">
                  <td colspan="6" class="muted">Brought forward</td>
                  <td class="right num">
                    {{ fmtMoney(ledger.openingBalance) }}
                  </td>
                  <td></td>
                </tr>
                <tr
                  *ngFor="let e of ledger.entries"
                  [class.rev]="e.status === 'reversed'"
                >
                  <td>{{ fmtDate(e.dayKey) }}</td>
                  <td>{{ e.type }}</td>
                  <td class="num">{{ e.refDisplayId }}</td>
                  <td>
                    {{ e.description
                    }}<span class="tag" *ngIf="e.status === 'reversed'">
                      (reversed: {{ e.reversalReason }})</span
                    >
                  </td>
                  <td class="right num">
                    {{ e.debit ? fmtMoney(e.debit) : '' }}
                  </td>
                  <td class="right num">
                    {{ e.credit ? fmtMoney(e.credit) : '' }}
                  </td>
                  <td class="right num">
                    {{
                      e.runningBalance === null
                        ? ''
                        : fmtMoney(e.runningBalance)
                    }}
                  </td>
                  <td>
                    <button
                      class="icon-btn danger"
                      *ngIf="
                        e.status === 'active' &&
                        (e.type === 'adjustment' || e.type === 'opening')
                      "
                      title="Reverse"
                      (click)="reverseAdj(e._id)"
                    >
                      <i class="fa-solid fa-rotate-left"></i>
                    </button>
                  </td>
                </tr>
                <tr class="empty-row" *ngIf="!ledger.entries.length">
                  <td colspan="8">No ledger entries in this range.</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="4">
                    <strong>Closing balance</strong>
                    <span class="tag"
                      >(positive = we owe supplier, negative = advance)</span
                    >
                  </td>
                  <td class="right num">{{ fmtMoney(ledger.totals.debit) }}</td>
                  <td class="right num">
                    {{ fmtMoney(ledger.totals.credit) }}
                  </td>
                  <td class="right num">
                    <strong>{{ fmtMoney(ledger.closingBalance) }}</strong>
                  </td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div class="section-title" style="margin-top:18px">
            Add manual adjustment
          </div>
          <div class="form-grid" style="grid-template-columns:repeat(4,1fr)">
            <div class="field">
              <label>Type</label
              ><select [(ngModel)]="adj.kind">
                <option value="arrears">Arrears (+owed)</option>
                <option value="advance">Advance (−owed)</option>
              </select>
            </div>
            <div class="field">
              <label>Amount</label
              ><input type="number" min="0" [(ngModel)]="adj.amount" />
            </div>
            <div class="field">
              <label>Date</label><input type="date" [(ngModel)]="adj.date" />
            </div>
            <div class="field">
              <label>Remarks</label
              ><input type="text" maxlength="300" [(ngModel)]="adj.remarks" />
            </div>
          </div>
          <button
            class="btn btn-dark btn-sm"
            style="margin-top:10px"
            [disabled]="saving"
            (click)="addAdj()"
          >
            Post adjustment
          </button>
        </div>
      </div>
    </div>
  `,
})
export class SuppliersComponent implements OnInit {
  suppliers: Supplier[] = [];
  search = '';
  showForm = false;
  editing: Supplier | null = null;
  saving = false;
  form: any = {};
  ledgerFor: Supplier | null = null;
  ledger: SupplierLedger | null = null;
  lFrom = '';
  lTo = '';
  lRev = false;
  adj = {
    kind: 'arrears',
    amount: null as number | null,
    date: todayIso(),
    remarks: '',
  };
  fmtMoney = fmtMoney;
  fmtDate = fmtDate;

  constructor(
    private svc: PurchaseService,
    private toast: ToastService,
  ) {}
  ngOnInit(): void {
    this.load();
  }
  track(_: number, s: Supplier) {
    return s._id;
  }
  load(): void {
    this.svc
      .suppliers(this.search.trim())
      .subscribe((r) => (this.suppliers = r.data));
  }
  totalArrears() {
    return this.suppliers.reduce((t, s) => t + s.arrears, 0);
  }
  totalAdvance() {
    return this.suppliers.reduce((t, s) => t + s.advance, 0);
  }

  openForm(s?: Supplier): void {
    this.editing = s || null;
    this.form = s
      ? { fullName: s.fullName, city: s.city, phone: s.phone }
      : {
          fullName: '',
          city: '',
          phone: '',
          openKind: 'arrears',
          openAmount: null,
          openDate: todayIso(),
        };
    this.showForm = true;
  }
  save(): void {
    if (this.saving) return;
    const f = this.form;
    if (!f.fullName?.trim() || !f.city?.trim() || !f.phone?.trim())
      return this.toast.error('Name, city and phone number are required.');
    const body: any = { fullName: f.fullName, city: f.city, phone: f.phone };
    if (!this.editing && f.openAmount > 0)
      body.openingBalance = {
        kind: f.openKind,
        amount: Number(f.openAmount),
        date: f.openDate,
      };
    this.saving = true;
    const req = this.editing
      ? this.svc.updateSupplier(this.editing._id, body)
      : this.svc.createSupplier(body);
    req.subscribe({
      next: () => {
        this.saving = false;
        this.showForm = false;
        this.toast.success(
          this.editing ? 'Supplier updated.' : 'Supplier added.',
        );
        this.load();
      },
      error: () => (this.saving = false),
    });
  }
  remove(s: Supplier): void {
    if (
      !confirm(
        `Delete supplier ${s.fullName}? Only suppliers with no purchases, ledger entries or accounts can be deleted.`,
      )
    )
      return;
    this.svc.deleteSupplier(s._id).subscribe(() => {
      this.toast.success('Supplier deleted.');
      this.load();
    });
  }

  openLedger(s: Supplier): void {
    this.ledgerFor = s;
    this.lFrom = '';
    this.lTo = '';
    this.lRev = false;
    this.adj = { kind: 'arrears', amount: null, date: todayIso(), remarks: '' };
    this.reloadLedger();
  }
  reloadLedger(): void {
    if (!this.ledgerFor) return;
    this.svc
      .ledger(this.ledgerFor._id, {
        from: this.lFrom,
        to: this.lTo,
        includeReversed: this.lRev ? '1' : '',
      })
      .subscribe((r) => (this.ledger = r.data));
  }
  addAdj(): void {
    if (!this.ledgerFor || this.saving) return;
    if (!this.adj.amount || this.adj.amount <= 0)
      return this.toast.error('Enter a valid amount.');
    this.saving = true;
    this.svc
      .addAdjustment(this.ledgerFor._id, {
        kind: this.adj.kind,
        amount: Number(this.adj.amount),
        date: this.adj.date,
        remarks: this.adj.remarks,
      })
      .subscribe({
        next: () => {
          this.saving = false;
          this.adj.amount = null;
          this.adj.remarks = '';
          this.toast.success('Adjustment posted.');
          this.reloadLedger();
          this.load();
        },
        error: () => (this.saving = false),
      });
  }
  reverseAdj(entryId: string): void {
    if (
      !this.ledgerFor ||
      !confirm(
        'Reverse this ledger entry? It stays visible as reversed for the audit trail.',
      )
    )
      return;
    this.svc.deleteAdjustment(this.ledgerFor._id, entryId).subscribe(() => {
      this.toast.success('Entry reversed.');
      this.reloadLedger();
      this.load();
    });
  }
  backdrop(e: MouseEvent, which: 'form' | 'ledger'): void {
    if (!(e.target as HTMLElement).classList.contains('modal-backdrop')) return;
    if (which === 'form') this.showForm = false;
    else this.ledgerFor = null;
  }
}
