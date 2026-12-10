import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PurchaseInvoice } from '../../models/purchase.models';
import { fmtDate } from '../../shared/format.util';
import { fmtMoney } from '../../shared/purchase-format.util';

/**
 * Read-only purchase invoice. Every figure shown (previous balance, advance
 * adjusted, paid, final outstanding) is what the server derived from the
 * supplier ledger; nothing is calculated or typed in here.
 */
@Component({
  selector: 'app-purchase-invoice-view',
  standalone: true,
  imports: [CommonModule],
  styles: [
    `
      .num {
        font-family: var(--font-mono);
      }
      .tot td {
        font-weight: 700;
      }
      .pay-title {
        font-size: 10.5px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        color: var(--ink-faint);
        margin: 4px 0 6px;
      }
      .final {
        margin-top: 6px;
        padding: 10px 12px;
        border: 2px solid var(--ink);
        display: flex;
        justify-content: space-between;
        font-weight: 700;
        font-size: 15px;
      }
      .final.adv {
        border-color: var(--green);
        color: var(--green);
      }
      .final.due {
        border-color: var(--rust);
        color: var(--rust);
      }
      .sum {
        max-width: 360px;
        margin-left: auto;
      }
      .void {
        color: var(--rust);
        font-weight: 700;
        margin-bottom: 8px;
      }
      .scroll {
        overflow-x: auto;
      }
    `,
  ],
  template: `
    <div class="invoice" #sheet *ngIf="invoice">
      <div class="invoice-head">
        <div class="invoice-brand">
          <div class="mark">STS</div>
          <div>
            <h2>Purchase Invoice</h2>
            <p>Tanveer · Factory Ledger</p>
          </div>
        </div>
        <div class="invoice-meta">
          <div class="big">{{ invoice.displayId }}</div>
          <div>Date: {{ fmtDate(invoice.dayKey) }}</div>
        </div>
      </div>
      <div class="void" *ngIf="invoice.status === 'void'">
        This purchase was deleted and has no financial effect.
      </div>
      <div class="invoice-grid">
        <div class="invoice-box">
          <h4>Supplier</h4>
          <p>
            <strong>{{ invoice.supplier?.fullName || '—' }}</strong
            ><br />
            {{ invoice.supplier?.city }}<br />
            {{ invoice.supplier?.phone }}
          </p>
        </div>
        <div class="invoice-box" *ngIf="invoice.remarks">
          <h4>Remarks</h4>
          <p>{{ invoice.remarks }}</p>
        </div>
      </div>

      <div class="scroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Bag Name</th>
              <th class="right">Rate</th>
              <th class="right">Quantity</th>
              <th class="right">Total</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let it of invoice.items; let i = index">
              <td>{{ i + 1 }}</td>
              <td>{{ it.bagName }}</td>
              <td class="right num">{{ fmtMoney(it.rate) }}</td>
              <td class="right num">{{ it.quantity }}</td>
              <td class="right num">{{ fmtMoney(it.total) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="sum">
        <div class="summary-line">
          <span>Subtotal</span
          ><span class="v">{{ fmtMoney(invoice.subtotal) }}</span>
        </div>
        <div class="summary-line" *ngIf="invoice.previousArrears > 0">
          <span>Previous Balance (arrears)</span
          ><span class="v">{{ fmtMoney(invoice.previousArrears) }}</span>
        </div>
        <div class="summary-line" *ngIf="invoice.previousAdvance > 0">
          <span>Previous Advance</span
          ><span class="v">{{ fmtMoney(invoice.previousAdvance) }}</span>
        </div>
        <div class="summary-line" *ngIf="invoice.advanceAdjusted > 0">
          <span>Advance Adjusted</span
          ><span class="v">− {{ fmtMoney(invoice.advanceAdjusted) }}</span>
        </div>
        <div class="summary-line total">
          <span>Grand Total</span
          ><span class="v">{{ fmtMoney(invoice.grandTotal) }}</span>
        </div>
        <div class="summary-line">
          <span>Paid</span
          ><span class="v">{{ fmtMoney(invoice.paidAmount) }}</span>
        </div>
      </div>

      <div class="pay-title" *ngIf="invoice.payments.length">Payments</div>
      <div class="scroll" *ngIf="invoice.payments.length">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Payment</th>
              <th>Method</th>
              <th>Sender Account</th>
              <th>Receiver Account</th>
              <th>Reference</th>
              <th class="right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of invoice.payments">
              <td>{{ fmtDate(p.dayKey) }}</td>
              <td class="num">{{ p.displayId }}</td>
              <td>{{ p.method }}</td>
              <td>
                {{ p.senderAccount?.title
                }}<span class="muted" *ngIf="p.senderAccount?.bankName">
                  · {{ p.senderAccount?.bankName }}</span
                >
              </td>
              <td>
                {{ p.receiverAccount?.title
                }}<span class="muted" *ngIf="p.receiverAccount?.bankName">
                  · {{ p.receiverAccount?.bankName }}</span
                >
              </td>
              <td>{{ p.reference || '—' }}</td>
              <td class="right num">{{ fmtMoney(p.amount) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div
        class="final"
        [class.due]="invoice.closingArrears > 0"
        [class.adv]="invoice.closingAdvance > 0"
      >
        <span *ngIf="invoice.closingAdvance > 0"
          >Final Balance — Advance with supplier</span
        >
        <span *ngIf="invoice.closingAdvance === 0"
          >Final Outstanding Balance</span
        >
        <span class="num">{{
          fmtMoney(
            invoice.closingAdvance > 0
              ? invoice.closingAdvance
              : invoice.closingArrears
          )
        }}</span>
      </div>
    </div>
  `,
})
export class PurchaseInvoiceViewComponent {
  @Input() invoice: PurchaseInvoice | null = null;
  @ViewChild('sheet') sheet?: ElementRef<HTMLElement>;
  fmtDate = fmtDate;
  fmtMoney = fmtMoney;

  /** Opens the invoice alone in a print window (uses the app's own styles). */
  print(): void {
    const el = this.sheet?.nativeElement;
    if (!el || !this.invoice) return;
    const w = window.open('', '_blank', 'width=900,height=1000');
    if (!w) return;
    const styles = Array.from(
      document.querySelectorAll('link[rel="stylesheet"], style'),
    )
      .map((n) => n.outerHTML)
      .join('');
    w.document.write(
      `<html><head><title>${this.invoice.displayId}</title>${styles}</head><body style="background:#fff;padding:16px">${el.outerHTML}</body></html>`,
    );
    w.document.close();
    setTimeout(() => w.print(), 450);
  }
}
