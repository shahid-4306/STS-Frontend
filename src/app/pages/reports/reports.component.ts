// // // import { Component, OnInit } from '@angular/core';
// // // import { CommonModule } from '@angular/common';
// // // import { FormsModule } from '@angular/forms';
// // // import { ReportService } from '../../services/report.service';
// // // import { CustomerService } from '../../services/customer.service';
// // // import { Bill, Customer, Payment, Advance } from '../../models';
// // // import { fmtDate, fmtMoney } from '../../shared/format.util';

// // // type TabKey = 'sales' | 'ledger' | 'outstanding' | 'products' | 'payments' | 'advances' | 'arrears';

// // // @Component({
// // //   selector: 'app-reports',
// // //   standalone: true,
// // //   imports: [CommonModule, FormsModule],
// // //   template: `
// // //     <div class="pill-tabs">
// // //       <div class="pill" *ngFor="let t of tabs" [class.active]="tab === t.key" (click)="switchTab(t.key)">{{ t.label }}</div>
// // //     </div>

// // //     <!-- SALES -->
// // //     <ng-container *ngIf="tab === 'sales'">
// // //       <div class="toolbar">
// // //         <div class="left">
// // //           <select [(ngModel)]="salesPeriod" (ngModelChange)="loadSales()">
// // //             <option value="daily">Daily</option>
// // //             <option value="weekly">Weekly</option>
// // //             <option value="monthly">Monthly</option>
// // //             <option value="yearly">Yearly</option>
// // //             <option value="all">All Time</option>
// // //           </select>
// // //         </div>
// // //         <div class="left">
// // //           <button class="btn btn-outline btn-sm" (click)="exportSalesCsv()">Export Excel (CSV)</button>
// // //           <button class="btn btn-outline btn-sm" (click)="print()">Print</button>
// // //         </div>
// // //       </div>
// // //       <div class="panel">
// // //         <div class="panel-body">
// // //           <div class="table-wrap">
// // //             <table>
// // //               <thead><tr><th>Bill #</th><th>Date</th><th>Customer</th><th class="right">Grand Total</th></tr></thead>
// // //               <tbody>
// // //                 <tr *ngFor="let b of salesBills">
// // //                   <td class="num muted">{{ b.displayId }}</td>
// // //                   <td>{{ fmtDate(b.date) }}</td>
// // //                   <td>{{ custName(b.customerId) }}</td>
// // //                   <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
// // //                 </tr>
// // //                 <tr class="empty-row" *ngIf="!salesBills.length"><td colspan="4">No sales in this period.</td></tr>
// // //                 <tr *ngIf="salesBills.length">
// // //                   <td colspan="3" style="text-align:right;font-weight:700;">Total</td>
// // //                   <td class="right num" style="font-weight:700;">{{ fmtMoney(salesTotal) }}</td>
// // //                 </tr>
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </ng-container>

// // //     <!-- LEDGER -->
// // //     <ng-container *ngIf="tab === 'ledger'">
// // //       <div class="toolbar">
// // //         <div class="left">
// // //           <select [(ngModel)]="ledgerCustomerId" (ngModelChange)="loadLedger()">
// // //             <option value="" *ngIf="!customers.length">No customers</option>
// // //             <option *ngFor="let c of customers" [value]="c._id">{{ c.fullName }}</option>
// // //           </select>
// // //         </div>
// // //       </div>
// // //       <div class="panel">
// // //         <div class="panel-body">
// // //           <div class="table-wrap">
// // //             <table>
// // //               <thead><tr><th>Date</th><th>Type</th><th>Reference</th><th class="right">Debit</th><th class="right">Credit</th></tr></thead>
// // //               <tbody>
// // //                 <tr *ngFor="let r of ledgerRows">
// // //                   <td>{{ fmtDate(r.date) }}</td>
// // //                   <td>{{ r.type }}</td>
// // //                   <td class="muted num">{{ r.ref }}</td>
// // //                   <td class="right num">{{ r.debit ? fmtMoney(r.debit) : '—' }}</td>
// // //                   <td class="right num">{{ r.credit ? fmtMoney(r.credit) : '—' }}</td>
// // //                 </tr>
// // //                 <tr class="empty-row" *ngIf="!ledgerRows.length"><td colspan="5">No ledger entries for this customer.</td></tr>
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </ng-container>

// // //     <!-- OUTSTANDING / ARREARS (same view) -->
// // //     <ng-container *ngIf="tab === 'outstanding' || tab === 'arrears'">
// // //       <div class="panel">
// // //         <div class="panel-body">
// // //           <div class="table-wrap">
// // //             <table>
// // //               <thead><tr><th>Customer</th><th>City</th><th>Phone</th><th class="right">Outstanding</th></tr></thead>
// // //               <tbody>
// // //                 <tr *ngFor="let o of outstandingRows">
// // //                   <td>{{ o.customer.fullName }}</td>
// // //                   <td>{{ o.customer.city }}</td>
// // //                   <td class="num">{{ o.customer.phone }}</td>
// // //                   <td class="right num" style="color:var(--rust)">{{ fmtMoney(o.due) }}</td>
// // //                 </tr>
// // //                 <tr class="empty-row" *ngIf="!outstandingRows.length"><td colspan="4">No outstanding balances.</td></tr>
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </ng-container>

// // //     <!-- PRODUCTS -->
// // //     <ng-container *ngIf="tab === 'products'">
// // //       <div class="panel">
// // //         <div class="panel-body">
// // //           <div class="table-wrap">
// // //             <table>
// // //               <thead><tr><th>Product</th><th class="right">Packets Sold</th><th class="right">Revenue</th></tr></thead>
// // //               <tbody>
// // //                 <tr *ngFor="let r of productRows">
// // //                   <td>{{ r.name }}</td>
// // //                   <td class="right num">{{ r.packets }}</td>
// // //                   <td class="right num">{{ fmtMoney(r.total) }}</td>
// // //                 </tr>
// // //                 <tr class="empty-row" *ngIf="!productRows.length"><td colspan="3">No product sales yet.</td></tr>
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </ng-container>

// // //     <!-- PAYMENTS -->
// // //     <ng-container *ngIf="tab === 'payments'">
// // //       <div class="panel">
// // //         <div class="panel-body">
// // //           <div class="table-wrap">
// // //             <table>
// // //               <thead><tr><th>Date</th><th>Bill</th><th>Customer</th><th>Method</th><th class="right">Amount</th></tr></thead>
// // //               <tbody>
// // //                 <tr *ngFor="let p of paymentRows">
// // //                   <td>{{ fmtDate(p.paymentDate) }}</td>
// // //                   <td class="num muted">{{ billLabel(p) }}</td>
// // //                   <td>{{ custName(p.customerId) }}</td>
// // //                   <td>{{ p.method }}</td>
// // //                   <td class="right num">{{ fmtMoney(p.receivedAmount) }}</td>
// // //                 </tr>
// // //                 <tr class="empty-row" *ngIf="!paymentRows.length"><td colspan="5">No payments recorded.</td></tr>
// // //                 <tr *ngIf="paymentRows.length">
// // //                   <td colspan="4" style="text-align:right;font-weight:700;">Total</td>
// // //                   <td class="right num" style="font-weight:700;">{{ fmtMoney(paymentsTotal) }}</td>
// // //                 </tr>
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </ng-container>

// // //     <!-- ADVANCES -->
// // //     <ng-container *ngIf="tab === 'advances'">
// // //       <div class="panel">
// // //         <div class="panel-body">
// // //           <div class="table-wrap">
// // //             <table>
// // //               <thead><tr><th>Date</th><th>Customer</th><th class="right">Deposited</th><th class="right">Remaining</th></tr></thead>
// // //               <tbody>
// // //                 <tr *ngFor="let a of advanceRows">
// // //                   <td>{{ fmtDate(a.date) }}</td>
// // //                   <td>{{ custName(a.customerId) }}</td>
// // //                   <td class="right num">{{ fmtMoney(a.amount) }}</td>
// // //                   <td class="right num">{{ fmtMoney(a.remainingAdvance) }}</td>
// // //                 </tr>
// // //                 <tr class="empty-row" *ngIf="!advanceRows.length"><td colspan="4">No advances recorded.</td></tr>
// // //               </tbody>
// // //             </table>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </ng-container>
// // //   `,
// // // })
// // // export class ReportsComponent implements OnInit {
// // //   tab: TabKey = 'sales';
// // //   tabs: { key: TabKey; label: string }[] = [
// // //     { key: 'sales', label: 'Sales' },
// // //     { key: 'ledger', label: 'Customer Ledger' },
// // //     { key: 'outstanding', label: 'Outstanding' },
// // //     { key: 'products', label: 'Product Sales' },
// // //     { key: 'payments', label: 'Payment Report' },
// // //     { key: 'advances', label: 'Advance Report' },
// // //     { key: 'arrears', label: 'Arrears Report' },
// // //   ];

// // //   customers: Customer[] = [];

// // //   salesPeriod = 'monthly';
// // //   salesBills: Bill[] = [];
// // //   salesTotal = 0;

// // //   ledgerCustomerId = '';
// // //   ledgerRows: { date: string; type: string; ref: string; debit: number; credit: number }[] = [];

// // //   outstandingRows: { customer: Customer; due: number }[] = [];
// // //   productRows: { name: string; packets: number; total: number }[] = [];

// // //   paymentRows: Payment[] = [];
// // //   paymentsTotal = 0;

// // //   advanceRows: Advance[] = [];

// // //   fmtDate = fmtDate;
// // //   fmtMoney = fmtMoney;

// // //   constructor(private reportService: ReportService, private customerService: CustomerService) {}

// // //   ngOnInit(): void {
// // //     this.customerService.list().subscribe((res) => {
// // //       this.customers = res.data;
// // //       if (this.customers.length) this.ledgerCustomerId = this.customers[0]._id;
// // //       this.loadForTab();
// // //     });
// // //   }

// // //   switchTab(key: TabKey): void {
// // //     this.tab = key;
// // //     this.loadForTab();
// // //   }

// // //   loadForTab(): void {
// // //     if (this.tab === 'sales') this.loadSales();
// // //     if (this.tab === 'ledger') this.loadLedger();
// // //     if (this.tab === 'outstanding' || this.tab === 'arrears') this.loadOutstanding();
// // //     if (this.tab === 'products') this.loadProducts();
// // //     if (this.tab === 'payments') this.loadPayments();
// // //     if (this.tab === 'advances') this.loadAdvances();
// // //   }

// // //   loadSales(): void {
// // //     this.reportService.sales(this.salesPeriod).subscribe((res) => {
// // //       this.salesBills = res.data.bills;
// // //       this.salesTotal = res.data.total;
// // //     });
// // //   }

// // //   loadLedger(): void {
// // //     if (!this.ledgerCustomerId) return;
// // //     this.reportService.ledger(this.ledgerCustomerId).subscribe((res) => (this.ledgerRows = res.data));
// // //   }

// // //   loadOutstanding(): void {
// // //     this.reportService.outstanding().subscribe((res) => (this.outstandingRows = res.data));
// // //   }

// // //   loadProducts(): void {
// // //     this.reportService.products().subscribe((res) => (this.productRows = res.data));
// // //   }

// // //   loadPayments(): void {
// // //     this.reportService.payments().subscribe((res) => {
// // //       this.paymentRows = res.data.payments;
// // //       this.paymentsTotal = res.data.total;
// // //     });
// // //   }

// // //   loadAdvances(): void {
// // //     this.reportService.advances().subscribe((res) => (this.advanceRows = res.data));
// // //   }

// // //   custName(ref: Customer | string | undefined): string {
// // //     if (!ref) return '—';
// // //     return typeof ref === 'string' ? '—' : ref.fullName || '—';
// // //   }

// // //   billLabel(p: Payment): string {
// // //     return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
// // //   }

// // //   print(): void {
// // //     window.print();
// // //   }

// // //   exportSalesCsv(): void {
// // //     const rows = [
// // //       ['Bill', 'Date', 'Customer', 'Grand Total'],
// // //       ...this.salesBills.map((b) => [b.displayId, fmtDate(b.date), this.custName(b.customerId), String(b.grandTotal)]),
// // //     ];
// // //     const csv = rows
// // //       .map((r) => r.map((cell) => (/[",\n]/.test(cell) ? '"' + cell.replace(/"/g, '""') + '"' : cell)).join(','))
// // //       .join('\n');
// // //     const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
// // //     const url = URL.createObjectURL(blob);
// // //     const a = document.createElement('a');
// // //     a.href = url;
// // //     a.download = 'sales-report.csv';
// // //     document.body.appendChild(a);
// // //     a.click();
// // //     a.remove();
// // //     URL.revokeObjectURL(url);
// // //   }
// // // }

// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { ReportService } from '../../services/report.service';
// // import { CustomerService } from '../../services/customer.service';
// // import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// // import { Bill, Customer, Payment, Advance, ProductSaleRow } from '../../models';
// // import { fmtDate, fmtMoney } from '../../shared/format.util';

// // type TabKey =
// //   | 'sales'
// //   | 'ledger'
// //   | 'outstanding'
// //   | 'products'
// //   | 'payments'
// //   | 'advances'
// //   | 'arrears';

// // @Component({
// //   selector: 'app-reports',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule, CustomerSelectComponent],
// //   template: `
// //     <div class="pill-tabs">
// //       <div
// //         class="pill"
// //         *ngFor="let t of tabs"
// //         [class.active]="tab === t.key"
// //         (click)="switchTab(t.key)"
// //       >
// //         {{ t.label }}
// //       </div>
// //     </div>

// //     <!-- SALES -->
// //     <ng-container *ngIf="tab === 'sales'">
// //       <div class="toolbar">
// //         <div class="left">
// //           <select [(ngModel)]="salesPeriod" (ngModelChange)="loadSales()">
// //             <option value="daily">Daily</option>
// //             <option value="weekly">Weekly</option>
// //             <option value="monthly">Monthly</option>
// //             <option value="yearly">Yearly</option>
// //             <option value="all">All Time</option>
// //           </select>
// //         </div>
// //         <div class="left">
// //           <button class="btn btn-outline btn-sm" (click)="exportSalesCsv()">
// //             Export Excel (CSV)
// //           </button>
// //           <button class="btn btn-outline btn-sm" (click)="print()">
// //             Print
// //           </button>
// //         </div>
// //       </div>
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead>
// //                 <tr>
// //                   <th>Bill #</th>
// //                   <th>Date</th>
// //                   <th>Customer</th>
// //                   <th>Products Sold (Type × Packets)</th>
// //                   <th class="right">Grand Total</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let b of salesBills; trackBy: trackById">
// //                   <td class="num muted">{{ b.displayId }}</td>
// //                   <td>{{ fmtDate(b.date) }}</td>
// //                   <td>{{ custName(b.customerId) }}</td>
// //                   <td>
// //                     <div
// //                       *ngFor="let i of b.items"
// //                       style="font-size:12.5px;line-height:1.4;"
// //                     >
// //                       {{ i.productName
// //                       }}<span class="muted" *ngIf="i.type">
// //                         ({{ i.type }})</span
// //                       >
// //                       × {{ i.packets }}
// //                     </div>
// //                   </td>
// //                   <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!salesBills.length">
// //                   <td colspan="5">No sales in this period.</td>
// //                 </tr>
// //                 <tr *ngIf="salesBills.length">
// //                   <td colspan="4" style="text-align:right;font-weight:700;">
// //                     Total
// //                   </td>
// //                   <td class="right num" style="font-weight:700;">
// //                     {{ fmtMoney(salesTotal) }}
// //                   </td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <!-- LEDGER -->
// //     <ng-container *ngIf="tab === 'ledger'">
// //       <div class="toolbar">
// //         <div class="left">
// //           <app-customer-select
// //             [(ngModel)]="ledgerCustomerId"
// //             (ngModelChange)="loadLedger()"
// //           ></app-customer-select>
// //         </div>
// //       </div>
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead>
// //                 <tr>
// //                   <th>Date</th>
// //                   <th>Type</th>
// //                   <th>Reference</th>
// //                   <th class="right">Debit</th>
// //                   <th class="right">Credit</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let r of ledgerRows">
// //                   <td>{{ fmtDate(r.date) }}</td>
// //                   <td>{{ r.type }}</td>
// //                   <td class="muted num">{{ r.ref }}</td>
// //                   <td class="right num">
// //                     {{ r.debit ? fmtMoney(r.debit) : '—' }}
// //                   </td>
// //                   <td class="right num">
// //                     {{ r.credit ? fmtMoney(r.credit) : '—' }}
// //                   </td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!ledgerRows.length">
// //                   <td colspan="5">No ledger entries for this customer.</td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <!-- OUTSTANDING / ARREARS (same view) -->
// //     <ng-container *ngIf="tab === 'outstanding' || tab === 'arrears'">
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead>
// //                 <tr>
// //                   <th>Customer</th>
// //                   <th>City</th>
// //                   <th>Phone</th>
// //                   <th class="right">Outstanding</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let o of outstandingRows">
// //                   <td>{{ o.customer.fullName }}</td>
// //                   <td>{{ o.customer.city }}</td>
// //                   <td class="num">{{ o.customer.phone }}</td>
// //                   <td class="right num" style="color:var(--rust)">
// //                     {{ fmtMoney(o.due) }}
// //                   </td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!outstandingRows.length">
// //                   <td colspan="4">No outstanding balances.</td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <!-- PRODUCTS -->
// //     <ng-container *ngIf="tab === 'products'">
// //       <div class="toolbar">
// //         <div class="left">
// //           <select [(ngModel)]="productPeriod" (ngModelChange)="loadProducts()">
// //             <option value="daily">Daily</option>
// //             <option value="weekly">Weekly</option>
// //             <option value="monthly">Monthly</option>
// //             <option value="yearly">Yearly</option>
// //             <option value="all">All Time</option>
// //           </select>
// //         </div>
// //         <div class="left">
// //           <button
// //             class="btn btn-outline btn-sm"
// //             (click)="exportProductsCsv()"
// //             [disabled]="!productRows.length"
// //           >
// //             Export Excel (CSV)
// //           </button>
// //           <button class="btn btn-outline btn-sm" (click)="print()">
// //             Print
// //           </button>
// //         </div>
// //       </div>
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead>
// //                 <tr>
// //                   <th>Product</th>
// //                   <th>Type</th>
// //                   <th>Qty / Packet</th>
// //                   <th class="right">Packets Sold</th>
// //                   <th class="right">Total Qty</th>
// //                   <th class="right">Bills</th>
// //                   <th class="right">Revenue</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let r of productRows; trackBy: trackByProduct">
// //                   <td>{{ r.name }}</td>
// //                   <td>{{ r.type }}</td>
// //                   <td class="num">{{ r.qtyPerPacket || '—' }}</td>
// //                   <td class="right num">{{ r.packets }}</td>
// //                   <td class="right num">{{ r.totalQty }}</td>
// //                   <td class="right num">{{ r.billCount }}</td>
// //                   <td class="right num">{{ fmtMoney(r.total) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!productRows.length">
// //                   <td colspan="7">No product sales in this period.</td>
// //                 </tr>
// //                 <tr *ngIf="productRows.length">
// //                   <td colspan="3" style="text-align:right;font-weight:700;">
// //                     Total
// //                   </td>
// //                   <td class="right num" style="font-weight:700;">
// //                     {{ productTotals.packets }}
// //                   </td>
// //                   <td class="right num" style="font-weight:700;">
// //                     {{ productTotals.totalQty }}
// //                   </td>
// //                   <td></td>
// //                   <td class="right num" style="font-weight:700;">
// //                     {{ fmtMoney(productTotals.total) }}
// //                   </td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <!-- PAYMENTS -->
// //     <ng-container *ngIf="tab === 'payments'">
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead>
// //                 <tr>
// //                   <th>Date</th>
// //                   <th>Bill</th>
// //                   <th>Customer</th>
// //                   <th>Method</th>
// //                   <th class="right">Amount</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let p of paymentRows">
// //                   <td>{{ fmtDate(p.paymentDate) }}</td>
// //                   <td class="num muted">{{ billLabel(p) }}</td>
// //                   <td>{{ custName(p.customerId) }}</td>
// //                   <td>{{ p.method }}</td>
// //                   <td class="right num">{{ fmtMoney(p.receivedAmount) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!paymentRows.length">
// //                   <td colspan="5">No payments recorded.</td>
// //                 </tr>
// //                 <tr *ngIf="paymentRows.length">
// //                   <td colspan="4" style="text-align:right;font-weight:700;">
// //                     Total
// //                   </td>
// //                   <td class="right num" style="font-weight:700;">
// //                     {{ fmtMoney(paymentsTotal) }}
// //                   </td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <!-- ADVANCES -->
// //     <ng-container *ngIf="tab === 'advances'">
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead>
// //                 <tr>
// //                   <th>Date</th>
// //                   <th>Customer</th>
// //                   <th class="right">Deposited</th>
// //                   <th class="right">Remaining</th>
// //                 </tr>
// //               </thead>
// //               <tbody>
// //                 <tr *ngFor="let a of advanceRows">
// //                   <td>{{ fmtDate(a.date) }}</td>
// //                   <td>{{ custName(a.customerId) }}</td>
// //                   <td class="right num">{{ fmtMoney(a.amount) }}</td>
// //                   <td class="right num">{{ fmtMoney(a.remainingAdvance) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!advanceRows.length">
// //                   <td colspan="4">No advances recorded.</td>
// //                 </tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>
// //   `,
// // })
// // export class ReportsComponent implements OnInit {
// //   tab: TabKey = 'sales';
// //   tabs: { key: TabKey; label: string }[] = [
// //     { key: 'sales', label: 'Sales' },
// //     { key: 'ledger', label: 'Customer Ledger' },
// //     { key: 'outstanding', label: 'Outstanding' },
// //     { key: 'products', label: 'Product Sales' },
// //     { key: 'payments', label: 'Payment Report' },
// //     { key: 'advances', label: 'Advance Report' },
// //     { key: 'arrears', label: 'Arrears Report' },
// //   ];

// //   customers: Customer[] = [];

// //   salesPeriod = 'monthly';
// //   salesBills: Bill[] = [];
// //   salesTotal = 0;

// //   ledgerCustomerId = '';
// //   ledgerRows: {
// //     date: string;
// //     type: string;
// //     ref: string;
// //     debit: number;
// //     credit: number;
// //   }[] = [];

// //   outstandingRows: { customer: Customer; due: number }[] = [];
// //   productPeriod = 'all';
// //   productRows: ProductSaleRow[] = [];
// //   productTotals = { packets: 0, totalQty: 0, total: 0 };

// //   paymentRows: Payment[] = [];
// //   paymentsTotal = 0;

// //   advanceRows: Advance[] = [];

// //   fmtDate = fmtDate;
// //   fmtMoney = fmtMoney;

// //   constructor(
// //     private reportService: ReportService,
// //     private customerService: CustomerService,
// //   ) {}

// //   ngOnInit(): void {
// //     this.customerService.all().subscribe((res) => {
// //       this.customers = res.data;
// //       if (this.customers.length) this.ledgerCustomerId = this.customers[0]._id;
// //       this.loadForTab();
// //     });
// //   }

// //   switchTab(key: TabKey): void {
// //     this.tab = key;
// //     this.loadForTab();
// //   }

// //   loadForTab(): void {
// //     if (this.tab === 'sales') this.loadSales();
// //     if (this.tab === 'ledger') this.loadLedger();
// //     if (this.tab === 'outstanding' || this.tab === 'arrears')
// //       this.loadOutstanding();
// //     if (this.tab === 'products') this.loadProducts();
// //     if (this.tab === 'payments') this.loadPayments();
// //     if (this.tab === 'advances') this.loadAdvances();
// //   }

// //   loadSales(): void {
// //     this.reportService.sales(this.salesPeriod).subscribe((res) => {
// //       this.salesBills = res.data.bills;
// //       this.salesTotal = res.data.total;
// //     });
// //   }

// //   loadLedger(): void {
// //     if (!this.ledgerCustomerId) return;
// //     this.reportService
// //       .ledger(this.ledgerCustomerId)
// //       .subscribe((res) => (this.ledgerRows = res.data));
// //   }

// //   loadOutstanding(): void {
// //     this.reportService
// //       .outstanding()
// //       .subscribe((res) => (this.outstandingRows = res.data));
// //   }

// //   loadProducts(): void {
// //     this.reportService.products(this.productPeriod).subscribe((res) => {
// //       this.productRows = res.data;
// //       this.productTotals = res.data.reduce(
// //         (t, r) => ({
// //           packets: t.packets + (Number(r.packets) || 0),
// //           totalQty: t.totalQty + (Number(r.totalQty) || 0),
// //           total: t.total + (Number(r.total) || 0),
// //         }),
// //         { packets: 0, totalQty: 0, total: 0 },
// //       );
// //     });
// //   }

// //   loadPayments(): void {
// //     this.reportService.payments().subscribe((res) => {
// //       this.paymentRows = res.data.payments;
// //       this.paymentsTotal = res.data.total;
// //     });
// //   }

// //   loadAdvances(): void {
// //     this.reportService
// //       .advances()
// //       .subscribe((res) => (this.advanceRows = res.data));
// //   }

// //   custName(ref: Customer | string | undefined): string {
// //     if (!ref) return '—';
// //     return typeof ref === 'string' ? '—' : ref.fullName || '—';
// //   }

// //   trackById(_i: number, b: Bill): string {
// //     return b._id;
// //   }

// //   trackByProduct(_i: number, r: ProductSaleRow): string {
// //     return (r.productId || r.name) + '|' + r.type;
// //   }

// //   billLabel(p: Payment): string {
// //     return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
// //   }

// //   print(): void {
// //     window.print();
// //   }

// //   exportSalesCsv(): void {
// //     const rows = [
// //       ['Bill', 'Date', 'Customer', 'Products Sold', 'Grand Total'],
// //       ...this.salesBills.map((b) => [
// //         b.displayId,
// //         fmtDate(b.date),
// //         this.custName(b.customerId),
// //         (b.items || [])
// //           .map(
// //             (i) =>
// //               `${i.productName}${i.type ? ' (' + i.type + ')' : ''} x ${i.packets}`,
// //           )
// //           .join('; '),
// //         String(b.grandTotal),
// //       ]),
// //     ];
// //     this.downloadCsv(rows, 'sales-report.csv');
// //   }

// //   exportProductsCsv(): void {
// //     const rows = [
// //       [
// //         'Product',
// //         'Type',
// //         'Qty / Packet',
// //         'Packets Sold',
// //         'Total Qty',
// //         'Bills',
// //         'Revenue',
// //       ],
// //       ...this.productRows.map((r) => [
// //         r.name,
// //         r.type,
// //         r.qtyPerPacket,
// //         String(r.packets),
// //         String(r.totalQty),
// //         String(r.billCount),
// //         String(r.total),
// //       ]),
// //     ];
// //     this.downloadCsv(rows, 'product-sales-report.csv');
// //   }

// //   private downloadCsv(rows: string[][], fileName: string): void {
// //     const csv = rows
// //       .map((r) =>
// //         r
// //           .map((cell) =>
// //             /[",\n]/.test(cell) ? '"' + cell.replace(/"/g, '""') + '"' : cell,
// //           )
// //           .join(','),
// //       )
// //       .join('\n');
// //     const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement('a');
// //     a.href = url;
// //     a.download = fileName;
// //     document.body.appendChild(a);
// //     a.click();
// //     a.remove();
// //     URL.revokeObjectURL(url);
// //   }
// // }
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ReportService } from '../../services/report.service';
// import { CustomerService } from '../../services/customer.service';
// import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// import { DateRangeFilterComponent } from '../../components/date-range-filter/date-range-filter.component';
// import {
//   DateRange,
//   describeRange,
//   presetRange,
// } from '../../shared/date-range.util';
// import { Bill, Customer, Payment, Advance, ProductSaleRow } from '../../models';
// import { fmtDate, fmtMoney } from '../../shared/format.util';

// type TabKey =
//   | 'sales'
//   | 'ledger'
//   | 'outstanding'
//   | 'products'
//   | 'payments'
//   | 'advances'
//   | 'arrears';

// @Component({
//   selector: 'app-reports',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     CustomerSelectComponent,
//     DateRangeFilterComponent,
//   ],
//   template: `
//     <div class="pill-tabs">
//       <div
//         class="pill"
//         *ngFor="let t of tabs"
//         [class.active]="tab === t.key"
//         (click)="switchTab(t.key)"
//       >
//         {{ t.label }}
//       </div>
//     </div>

//     <!-- SALES -->
//     <ng-container *ngIf="tab === 'sales'">
//       <app-date-range-filter
//         [(range)]="range"
//         (rangeChange)="onRangeChange()"
//       ></app-date-range-filter>
//       <div
//         class="kpi-grid"
//         style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
//       >
//         <div class="kpi alt">
//           <div class="lbl">Total Sales</div>
//           <div class="val">{{ fmtMoney(salesSummary.totalSales) }}</div>
//           <div class="sub">{{ rangeText }}</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Bills</div>
//           <div class="val">{{ salesSummary.billCount }}</div>
//           <div class="sub">in this range</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Total Billed</div>
//           <div class="val">{{ fmtMoney(salesSummary.total) }}</div>
//           <div class="sub">incl. balances carried forward</div>
//         </div>
//       </div>
//       <div class="toolbar">
//         <div class="left"></div>
//         <div class="left">
//           <button
//             class="btn btn-outline btn-sm"
//             (click)="exportSalesCsv()"
//             [disabled]="!salesBills.length"
//           >
//             Export Excel (CSV)
//           </button>
//           <button class="btn btn-outline btn-sm" (click)="print()">
//             Print
//           </button>
//         </div>
//       </div>
//       <div class="panel">
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Bill #</th>
//                   <th>Date</th>
//                   <th>Customer</th>
//                   <th>Products Sold (Type × Packets)</th>
//                   <th class="right">Sale Amount</th>
//                   <th class="right">Grand Total</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let b of salesBills; trackBy: trackById">
//                   <td class="num muted">{{ b.displayId }}</td>
//                   <td>{{ fmtDate(b.date) }}</td>
//                   <td>{{ custName(b.customerId) }}</td>
//                   <td>
//                     <div
//                       *ngFor="let i of b.items"
//                       style="font-size:12.5px;line-height:1.4;"
//                     >
//                       {{ i.productName
//                       }}<span class="muted" *ngIf="i.type">
//                         ({{ i.type }})</span
//                       >
//                       × {{ i.packets }}
//                     </div>
//                   </td>
//                   <td class="right num">
//                     {{ fmtMoney(b.saleAmount ?? b.grandTotal) }}
//                   </td>
//                   <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="!salesBills.length">
//                   <td colspan="6">No sales in this date range.</td>
//                 </tr>
//                 <tr *ngIf="salesBills.length">
//                   <td colspan="4" style="text-align:right;font-weight:700;">
//                     Total
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ fmtMoney(salesSummary.totalSales) }}
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ fmtMoney(salesSummary.total) }}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <!-- LEDGER -->
//     <ng-container *ngIf="tab === 'ledger'">
//       <div class="toolbar">
//         <div class="left">
//           <app-customer-select
//             [(ngModel)]="ledgerCustomerId"
//             (ngModelChange)="loadLedger()"
//           ></app-customer-select>
//         </div>
//       </div>
//       <div class="panel">
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Type</th>
//                   <th>Reference</th>
//                   <th class="right">Debit</th>
//                   <th class="right">Credit</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let r of ledgerRows">
//                   <td>{{ fmtDate(r.date) }}</td>
//                   <td>{{ r.type }}</td>
//                   <td class="muted num">{{ r.ref }}</td>
//                   <td class="right num">
//                     {{ r.debit ? fmtMoney(r.debit) : '—' }}
//                   </td>
//                   <td class="right num">
//                     {{ r.credit ? fmtMoney(r.credit) : '—' }}
//                   </td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="!ledgerRows.length">
//                   <td colspan="5">No ledger entries for this customer.</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <!-- OUTSTANDING / ARREARS (same view) -->
//     <ng-container *ngIf="tab === 'outstanding' || tab === 'arrears'">
//       <div class="panel">
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Customer</th>
//                   <th>City</th>
//                   <th>Phone</th>
//                   <th class="right">Outstanding</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let o of outstandingRows">
//                   <td>{{ o.customer.fullName }}</td>
//                   <td>{{ o.customer.city }}</td>
//                   <td class="num">{{ o.customer.phone }}</td>
//                   <td class="right num" style="color:var(--rust)">
//                     {{ fmtMoney(o.due) }}
//                   </td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="!outstandingRows.length">
//                   <td colspan="4">No outstanding balances.</td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <!-- PRODUCTS -->
//     <ng-container *ngIf="tab === 'products'">
//       <app-date-range-filter
//         [(range)]="range"
//         (rangeChange)="onRangeChange()"
//       ></app-date-range-filter>
//       <div class="toolbar">
//         <div class="left"></div>
//         <div class="left">
//           <button
//             class="btn btn-outline btn-sm"
//             (click)="exportProductsCsv()"
//             [disabled]="!productRows.length"
//           >
//             Export Excel (CSV)
//           </button>
//           <button class="btn btn-outline btn-sm" (click)="print()">
//             Print
//           </button>
//         </div>
//       </div>
//       <div class="panel">
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Product</th>
//                   <th>Type</th>
//                   <th>Qty / Packet</th>
//                   <th class="right">Packets Sold</th>
//                   <th class="right">Total Qty</th>
//                   <th class="right">Bills</th>
//                   <th class="right">Revenue</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let r of productRows; trackBy: trackByProduct">
//                   <td>{{ r.name }}</td>
//                   <td>{{ r.type }}</td>
//                   <td class="num">{{ r.qtyPerPacket || '—' }}</td>
//                   <td class="right num">{{ r.packets }}</td>
//                   <td class="right num">{{ r.totalQty }}</td>
//                   <td class="right num">{{ r.billCount }}</td>
//                   <td class="right num">{{ fmtMoney(r.total) }}</td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="!productRows.length">
//                   <td colspan="7">No product sales in this date range.</td>
//                 </tr>
//                 <tr *ngIf="productRows.length">
//                   <td colspan="3" style="text-align:right;font-weight:700;">
//                     Total
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ productTotals.packets }}
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ productTotals.totalQty }}
//                   </td>
//                   <td></td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ fmtMoney(productTotals.total) }}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <!-- PAYMENTS -->
//     <ng-container *ngIf="tab === 'payments'">
//       <app-date-range-filter
//         [(range)]="range"
//         (rangeChange)="onRangeChange()"
//       ></app-date-range-filter>
//       <div class="panel">
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Bill</th>
//                   <th>Customer</th>
//                   <th>Method</th>
//                   <th class="right">Amount</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let p of paymentRows">
//                   <td>{{ fmtDate(p.paymentDate) }}</td>
//                   <td class="num muted">{{ billLabel(p) }}</td>
//                   <td>{{ custName(p.customerId) }}</td>
//                   <td>{{ p.method }}</td>
//                   <td class="right num">{{ fmtMoney(p.receivedAmount) }}</td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="!paymentRows.length">
//                   <td colspan="5">No payments in this date range.</td>
//                 </tr>
//                 <tr *ngIf="paymentRows.length">
//                   <td colspan="4" style="text-align:right;font-weight:700;">
//                     Total
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ fmtMoney(paymentsTotal) }}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>

//     <!-- ADVANCES -->
//     <ng-container *ngIf="tab === 'advances'">
//       <app-date-range-filter
//         [(range)]="range"
//         (rangeChange)="onRangeChange()"
//       ></app-date-range-filter>
//       <div class="panel">
//         <div class="panel-body">
//           <div class="table-wrap">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Date</th>
//                   <th>Customer</th>
//                   <th class="right">Deposited</th>
//                   <th class="right">Remaining</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr *ngFor="let a of advanceRows">
//                   <td>{{ fmtDate(a.date) }}</td>
//                   <td>{{ custName(a.customerId) }}</td>
//                   <td class="right num">{{ fmtMoney(a.amount) }}</td>
//                   <td class="right num">{{ fmtMoney(a.remainingAdvance) }}</td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="!advanceRows.length">
//                   <td colspan="4">No advances in this date range.</td>
//                 </tr>
//                 <tr *ngIf="advanceRows.length">
//                   <td colspan="2" style="text-align:right;font-weight:700;">
//                     Total
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ fmtMoney(advancesDeposited) }}
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ fmtMoney(advancesRemaining) }}
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </ng-container>
//   `,
// })
// export class ReportsComponent implements OnInit {
//   tab: TabKey = 'sales';
//   tabs: { key: TabKey; label: string }[] = [
//     { key: 'sales', label: 'Sales' },
//     { key: 'ledger', label: 'Customer Ledger' },
//     { key: 'outstanding', label: 'Outstanding' },
//     { key: 'products', label: 'Product Sales' },
//     { key: 'payments', label: 'Payment Report' },
//     { key: 'advances', label: 'Advance Report' },
//     { key: 'arrears', label: 'Arrears Report' },
//   ];

//   customers: Customer[] = [];

//   /** One From / To range shared by the Sales, Product Sales, Payment and Advance reports. */
//   range: DateRange = presetRange('monthly');
//   salesBills: Bill[] = [];
//   salesSummary = { totalSales: 0, total: 0, billCount: 0 };

//   ledgerCustomerId = '';
//   ledgerRows: {
//     date: string;
//     type: string;
//     ref: string;
//     debit: number;
//     credit: number;
//   }[] = [];

//   outstandingRows: { customer: Customer; due: number }[] = [];
//   productRows: ProductSaleRow[] = [];
//   productTotals = { packets: 0, totalQty: 0, total: 0 };

//   paymentRows: Payment[] = [];
//   paymentsTotal = 0;

//   advanceRows: Advance[] = [];
//   advancesDeposited = 0;
//   advancesRemaining = 0;

//   fmtDate = fmtDate;
//   fmtMoney = fmtMoney;

//   constructor(
//     private reportService: ReportService,
//     private customerService: CustomerService,
//   ) {}

//   ngOnInit(): void {
//     this.customerService.all().subscribe((res) => {
//       this.customers = res.data;
//       if (this.customers.length) this.ledgerCustomerId = this.customers[0]._id;
//       this.loadForTab();
//     });
//   }

//   switchTab(key: TabKey): void {
//     this.tab = key;
//     this.loadForTab();
//   }

//   loadForTab(): void {
//     if (this.tab === 'sales') this.loadSales();
//     if (this.tab === 'ledger') this.loadLedger();
//     if (this.tab === 'outstanding' || this.tab === 'arrears')
//       this.loadOutstanding();
//     if (this.tab === 'products') this.loadProducts();
//     if (this.tab === 'payments') this.loadPayments();
//     if (this.tab === 'advances') this.loadAdvances();
//   }

//   get rangeText(): string {
//     return describeRange(this.range);
//   }

//   /** The date range changed: reload whichever dated report is open. */
//   onRangeChange(): void {
//     this.loadForTab();
//   }

//   loadSales(): void {
//     this.reportService.sales(this.range).subscribe((res) => {
//       this.salesBills = res.data.bills;
//       this.salesSummary = {
//         totalSales: res.data.totalSales,
//         total: res.data.total,
//         billCount: res.data.billCount,
//       };
//     });
//   }

//   loadLedger(): void {
//     if (!this.ledgerCustomerId) return;
//     this.reportService
//       .ledger(this.ledgerCustomerId)
//       .subscribe((res) => (this.ledgerRows = res.data));
//   }

//   loadOutstanding(): void {
//     this.reportService
//       .outstanding()
//       .subscribe((res) => (this.outstandingRows = res.data));
//   }

//   loadProducts(): void {
//     this.reportService.products(this.range).subscribe((res) => {
//       this.productRows = res.data;
//       this.productTotals = res.data.reduce(
//         (t, r) => ({
//           packets: t.packets + (Number(r.packets) || 0),
//           totalQty: t.totalQty + (Number(r.totalQty) || 0),
//           total: t.total + (Number(r.total) || 0),
//         }),
//         { packets: 0, totalQty: 0, total: 0 },
//       );
//     });
//   }

//   loadPayments(): void {
//     this.reportService.payments(this.range).subscribe((res) => {
//       this.paymentRows = res.data.payments;
//       this.paymentsTotal = res.data.total;
//     });
//   }

//   loadAdvances(): void {
//     this.reportService.advances(this.range).subscribe((res) => {
//       this.advanceRows = res.data;
//       this.advancesDeposited = res.data.reduce(
//         (s, a) => s + (Number(a.amount) || 0),
//         0,
//       );
//       this.advancesRemaining = res.data.reduce(
//         (s, a) => s + (Number(a.remainingAdvance) || 0),
//         0,
//       );
//     });
//   }

//   custName(ref: Customer | string | undefined): string {
//     if (!ref) return '—';
//     return typeof ref === 'string' ? '—' : ref.fullName || '—';
//   }

//   trackById(_i: number, b: Bill): string {
//     return b._id;
//   }

//   trackByProduct(_i: number, r: ProductSaleRow): string {
//     return (r.productId || r.name) + '|' + r.type;
//   }

//   billLabel(p: Payment): string {
//     return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
//   }

//   print(): void {
//     window.print();
//   }

//   exportSalesCsv(): void {
//     const rows = [
//       [
//         'Bill',
//         'Date',
//         'Customer',
//         'Products Sold',
//         'Sale Amount',
//         'Grand Total',
//       ],
//       ...this.salesBills.map((b) => [
//         b.displayId,
//         fmtDate(b.date),
//         this.custName(b.customerId),
//         (b.items || [])
//           .map(
//             (i) =>
//               `${i.productName}${i.type ? ' (' + i.type + ')' : ''} x ${i.packets}`,
//           )
//           .join('; '),
//         String(b.saleAmount ?? b.grandTotal),
//         String(b.grandTotal),
//       ]),
//     ];
//     this.downloadCsv(rows, 'sales-report.csv');
//   }

//   exportProductsCsv(): void {
//     const rows = [
//       [
//         'Product',
//         'Type',
//         'Qty / Packet',
//         'Packets Sold',
//         'Total Qty',
//         'Bills',
//         'Revenue',
//       ],
//       ...this.productRows.map((r) => [
//         r.name,
//         r.type,
//         r.qtyPerPacket,
//         String(r.packets),
//         String(r.totalQty),
//         String(r.billCount),
//         String(r.total),
//       ]),
//     ];
//     this.downloadCsv(rows, 'product-sales-report.csv');
//   }

//   private downloadCsv(rows: string[][], fileName: string): void {
//     const csv = rows
//       .map((r) =>
//         r
//           .map((cell) =>
//             /[",\n]/.test(cell) ? '"' + cell.replace(/"/g, '""') + '"' : cell,
//           )
//           .join(','),
//       )
//       .join('\n');
//     const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = fileName;
//     document.body.appendChild(a);
//     a.click();
//     a.remove();
//     URL.revokeObjectURL(url);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../services/report.service';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { DateRangeFilterComponent } from '../../components/date-range-filter/date-range-filter.component';
import {
  DateRange,
  describeRange,
  presetRange,
} from '../../shared/date-range.util';
import { Bill, Customer, Payment, Advance, ProductSaleRow } from '../../models';
import { fmtDate, fmtMoney } from '../../shared/format.util';

type TabKey =
  | 'sales'
  | 'ledger'
  | 'outstanding'
  | 'products'
  | 'payments'
  | 'advances'
  | 'arrears';

/**
 * Reports page: Sales, Customer Ledger, Outstanding / Arrears, Product Sales,
 * Payment and Advance reports.
 *
 * Colour scheme: STS logo blue as the main colour, logo orange only for money
 * that is still owed. Every element uses a single colour (no gradients, no
 * mixed-colour parts). Change the --rp-* variables on :host to match the exact
 * logo colours.
 */
@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CustomerSelectComponent,
    DateRangeFilterComponent,
  ],
  styles: [
    `
      :host {
        display: block;
        --rp-blue: #1f4e9c;
        --rp-blue-dark: #173b78;
        --rp-blue-soft: #e8eef8;
        --rp-orange-ink: #b8600a;
        --rp-text: #1b2433;
        --rp-nav: #3b4658;
        --rp-muted: #6b7686;
        --rp-line: #e3e7ee;
        --rp-surface: #f4f6f9;
      }

      @keyframes rpFade {
        from {
          opacity: 0;
          transform: translateY(6px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .kpi-grid,
      .panel {
        animation: rpFade 0.35s ease both;
      }
      app-date-range-filter {
        display: block;
        margin-bottom: 16px;
      }

      /* ---------- Report tabs ---------- */
      .pill-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 16px;
        padding: 8px;
        background: #fff;
        border: 1px solid var(--rp-line);
        border-radius: 14px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
      }
      .pill {
        padding: 8px 16px;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;
        color: var(--rp-nav);
        background: var(--rp-surface);
        border-radius: 999px;
        cursor: pointer;
        user-select: none;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          transform 0.15s ease,
          box-shadow 0.15s ease;
      }
      .pill:hover {
        color: var(--rp-blue);
        background: var(--rp-blue-soft);
        transform: translateY(-1px);
      }
      .pill.active {
        color: #fff;
        background: var(--rp-blue);
        box-shadow: 0 6px 14px rgba(23, 59, 120, 0.25);
        transform: none;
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
        border: 1px solid var(--rp-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
      }
      .toolbar .left {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
      }

      /* customer search bar (ledger) */
      .rp-search {
        position: relative;
        display: flex;
        align-items: center;
        width: 320px;
        max-width: 100%;
        background: #fff;
        border: 1px solid var(--rp-line);
        border-radius: 10px;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .rp-search:hover {
        border-color: var(--rp-blue);
      }
      .rp-search:focus-within {
        border-color: var(--rp-blue);
        box-shadow: 0 0 0 3px var(--rp-blue-soft);
      }
      .rp-search > i {
        position: absolute;
        left: 13px;
        z-index: 2;
        font-size: 13px;
        color: var(--rp-muted);
        pointer-events: none;
        transition: color 0.15s ease;
      }
      .rp-search:focus-within > i {
        color: var(--rp-blue);
      }
      .rp-search app-customer-select {
        display: block;
        flex: 1;
        width: 100%;
      }
      .rp-search ::ng-deep input {
        width: 100%;
        padding: 10px 12px 10px 36px;
        font-size: 13.5px;
        color: var(--rp-text);
        background: transparent;
        border: 0 !important;
        border-radius: 10px;
        box-shadow: none !important;
        outline: none;
      }
      .rp-search ::ng-deep input::placeholder {
        color: var(--rp-muted);
      }

      /* ---------- Buttons ---------- */
      .rp-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 8px 14px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--rp-blue);
        background: #fff;
        border: 1px solid var(--rp-blue);
        border-radius: 8px;
        cursor: pointer;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          transform 0.15s ease;
      }
      .rp-btn:hover:not([disabled]) {
        color: #fff;
        background: var(--rp-blue);
        transform: translateY(-1px);
      }
      .rp-btn[disabled] {
        opacity: 0.45;
        cursor: not-allowed;
      }

      /* ---------- KPI cards ---------- */
      .kpi-grid {
        display: grid;
        gap: 14px;
        margin-bottom: 16px;
      }
      .kpi {
        padding: 14px 16px;
        background: #fff;
        border: 1px solid var(--rp-line);
        border-top: 3px solid var(--rp-blue);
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
      .kpi .lbl {
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--rp-muted);
      }
      .kpi .val {
        margin-top: 4px;
        font-size: 22px;
        font-weight: 700;
        color: var(--rp-text);
      }
      .kpi .sub {
        margin-top: 2px;
        font-size: 12px;
        color: var(--rp-muted);
      }

      /* ---------- Panels & tables ---------- */
      .panel {
        margin-bottom: 18px;
        background: #fff;
        border: 1px solid var(--rp-line);
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(23, 59, 120, 0.06);
        overflow: hidden;
      }
      .table-wrap {
        overflow-x: auto;
      }
      table.rp {
        width: 100%;
        border-collapse: collapse;
        color: var(--rp-text);
      }
      table.rp thead th {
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
        background: var(--rp-blue);
        border: 0;
      }
      table.rp .right {
        text-align: right;
      }
      table.rp tbody td {
        padding: 11px 12px;
        font-size: 13.5px;
        vertical-align: top;
        border-bottom: 1px solid var(--rp-line);
        transition: background 0.15s ease;
      }
      table.rp tbody tr:hover td {
        background: var(--rp-blue-soft);
      }
      .num {
        font-variant-numeric: tabular-nums;
      }
      .muted {
        color: var(--rp-muted);
      }
      .due {
        font-weight: 700;
        color: var(--rp-orange-ink);
      }
      .sold-item {
        font-size: 12.5px;
        line-height: 1.5;
      }

      /* total rows */
      table.rp tbody tr.total-row td {
        font-weight: 700;
        color: var(--rp-blue-dark);
        background: var(--rp-blue-soft);
        border-top: 2px solid var(--rp-blue);
        border-bottom: 0;
      }
      table.rp tbody tr.total-row td.tl {
        text-align: right;
      }

      table.rp tbody tr.empty-row td {
        padding: 30px 12px;
        text-align: center;
        color: var(--rp-muted);
      }
      table.rp tbody tr.empty-row:hover td {
        background: transparent;
      }

      @media (max-width: 640px) {
        .toolbar > *,
        .rp-search {
          width: 100%;
        }
        .pill-tabs {
          flex-wrap: nowrap;
          overflow-x: auto;
        }
        .kpi .val {
          font-size: 19px;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .kpi-grid,
        .panel {
          animation: none;
        }
        .pill,
        .kpi,
        .rp-btn {
          transition: none;
        }
      }
      @media print {
        :host {
          -webkit-print-color-adjust: exact;
          print-color-adjust: exact;
        }
        .pill-tabs,
        app-date-range-filter,
        .rp-actions {
          display: none !important;
        }
        .panel,
        .kpi {
          box-shadow: none;
        }
      }
    `,
  ],
  template: `
    <div class="pill-tabs">
      <div
        class="pill"
        *ngFor="let t of tabs"
        [class.active]="tab === t.key"
        (click)="switchTab(t.key)"
      >
        {{ t.label }}
      </div>
    </div>

    <!-- SALES -->
    <ng-container *ngIf="tab === 'sales'">
      <app-date-range-filter
        [(range)]="range"
        (rangeChange)="onRangeChange()"
      ></app-date-range-filter>
      <div
        class="kpi-grid"
        style="grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
      >
        <div class="kpi alt">
          <div class="lbl">Total Sales</div>
          <div class="val">{{ fmtMoney(salesSummary.totalSales) }}</div>
          <div class="sub">{{ rangeText }}</div>
        </div>
        <div class="kpi">
          <div class="lbl">Bills</div>
          <div class="val">{{ salesSummary.billCount }}</div>
          <div class="sub">in this range</div>
        </div>
        <div class="kpi">
          <div class="lbl">Total Billed</div>
          <div class="val">{{ fmtMoney(salesSummary.total) }}</div>
          <div class="sub">incl. balances carried forward</div>
        </div>
      </div>
      <div class="toolbar">
        <div class="left"></div>
        <div class="left rp-actions">
          <button
            class="rp-btn"
            (click)="exportSalesCsv()"
            [disabled]="!salesBills.length"
          >
            <i class="fa-solid fa-file-csv"></i> Export Excel (CSV)
          </button>
          <button class="rp-btn" (click)="print()">
            <i class="fa-solid fa-print"></i> Print
          </button>
        </div>
      </div>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table class="rp">
              <thead>
                <tr>
                  <th>Bill #</th>
                  <th>Date</th>
                  <th>Customer</th>
                  <th>Products Sold (Type × Packets)</th>
                  <th class="right">Sale Amount</th>
                  <th class="right">Grand Total</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let b of salesBills; trackBy: trackById">
                  <td class="num muted">{{ b.displayId }}</td>
                  <td>{{ fmtDate(b.date) }}</td>
                  <td>{{ custName(b.customerId) }}</td>
                  <td>
                    <div class="sold-item" *ngFor="let i of b.items">
                      {{ i.productName
                      }}<span class="muted" *ngIf="i.type">
                        ({{ i.type }})</span
                      >
                      × {{ i.packets }}
                    </div>
                  </td>
                  <td class="right num">
                    {{ fmtMoney(b.saleAmount ?? b.grandTotal) }}
                  </td>
                  <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
                </tr>
                <tr class="empty-row" *ngIf="!salesBills.length">
                  <td colspan="6">No sales in this date range.</td>
                </tr>
                <tr class="total-row" *ngIf="salesBills.length">
                  <td class="tl" colspan="4">Total</td>
                  <td class="right num">
                    {{ fmtMoney(salesSummary.totalSales) }}
                  </td>
                  <td class="right num">
                    {{ fmtMoney(salesSummary.total) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>

    <!-- LEDGER -->
    <ng-container *ngIf="tab === 'ledger'">
      <div class="toolbar">
        <div class="left">
          <div class="rp-search">
            <i class="fa-solid fa-magnifying-glass"></i>
            <app-customer-select
              [(ngModel)]="ledgerCustomerId"
              (ngModelChange)="loadLedger()"
            ></app-customer-select>
          </div>
        </div>
      </div>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table class="rp">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Reference</th>
                  <th class="right">Debit</th>
                  <th class="right">Credit</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let r of ledgerRows">
                  <td>{{ fmtDate(r.date) }}</td>
                  <td>{{ r.type }}</td>
                  <td class="muted num">{{ r.ref }}</td>
                  <td class="right num">
                    {{ r.debit ? fmtMoney(r.debit) : '—' }}
                  </td>
                  <td class="right num">
                    {{ r.credit ? fmtMoney(r.credit) : '—' }}
                  </td>
                </tr>
                <tr class="empty-row" *ngIf="!ledgerRows.length">
                  <td colspan="5">No ledger entries for this customer.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>

    <!-- OUTSTANDING / ARREARS (same view) -->
    <ng-container *ngIf="tab === 'outstanding' || tab === 'arrears'">
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table class="rp">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>City</th>
                  <th>Phone</th>
                  <th class="right">Outstanding</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let o of outstandingRows">
                  <td>{{ o.customer.fullName }}</td>
                  <td>{{ o.customer.city }}</td>
                  <td class="num">{{ o.customer.phone }}</td>
                  <td class="right num due">
                    {{ fmtMoney(o.due) }}
                  </td>
                </tr>
                <tr class="empty-row" *ngIf="!outstandingRows.length">
                  <td colspan="4">No outstanding balances.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>

    <!-- PRODUCTS -->
    <ng-container *ngIf="tab === 'products'">
      <app-date-range-filter
        [(range)]="range"
        (rangeChange)="onRangeChange()"
      ></app-date-range-filter>
      <div class="toolbar">
        <div class="left"></div>
        <div class="left rp-actions">
          <button
            class="rp-btn"
            (click)="exportProductsCsv()"
            [disabled]="!productRows.length"
          >
            <i class="fa-solid fa-file-csv"></i> Export Excel (CSV)
          </button>
          <button class="rp-btn" (click)="print()">
            <i class="fa-solid fa-print"></i> Print
          </button>
        </div>
      </div>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table class="rp">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Type</th>
                  <th>Qty / Packet</th>
                  <th class="right">Packets Sold</th>
                  <th class="right">Total Qty</th>
                  <th class="right">Bills</th>
                  <th class="right">Revenue</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let r of productRows; trackBy: trackByProduct">
                  <td>{{ r.name }}</td>
                  <td>{{ r.type }}</td>
                  <td class="num">{{ r.qtyPerPacket || '—' }}</td>
                  <td class="right num">{{ r.packets }}</td>
                  <td class="right num">{{ r.totalQty }}</td>
                  <td class="right num">{{ r.billCount }}</td>
                  <td class="right num">{{ fmtMoney(r.total) }}</td>
                </tr>
                <tr class="empty-row" *ngIf="!productRows.length">
                  <td colspan="7">No product sales in this date range.</td>
                </tr>
                <tr class="total-row" *ngIf="productRows.length">
                  <td class="tl" colspan="3">Total</td>
                  <td class="right num">
                    {{ productTotals.packets }}
                  </td>
                  <td class="right num">
                    {{ productTotals.totalQty }}
                  </td>
                  <td></td>
                  <td class="right num">
                    {{ fmtMoney(productTotals.total) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>

    <!-- PAYMENTS -->
    <ng-container *ngIf="tab === 'payments'">
      <app-date-range-filter
        [(range)]="range"
        (rangeChange)="onRangeChange()"
      ></app-date-range-filter>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table class="rp">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Bill</th>
                  <th>Customer</th>
                  <th>Method</th>
                  <th class="right">Amount</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let p of paymentRows">
                  <td>{{ fmtDate(p.paymentDate) }}</td>
                  <td class="num muted">{{ billLabel(p) }}</td>
                  <td>{{ custName(p.customerId) }}</td>
                  <td>{{ p.method }}</td>
                  <td class="right num">{{ fmtMoney(p.receivedAmount) }}</td>
                </tr>
                <tr class="empty-row" *ngIf="!paymentRows.length">
                  <td colspan="5">No payments in this date range.</td>
                </tr>
                <tr class="total-row" *ngIf="paymentRows.length">
                  <td class="tl" colspan="4">Total</td>
                  <td class="right num">
                    {{ fmtMoney(paymentsTotal) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>

    <!-- ADVANCES -->
    <ng-container *ngIf="tab === 'advances'">
      <app-date-range-filter
        [(range)]="range"
        (rangeChange)="onRangeChange()"
      ></app-date-range-filter>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table class="rp">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Customer</th>
                  <th class="right">Deposited</th>
                  <th class="right">Remaining</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let a of advanceRows">
                  <td>{{ fmtDate(a.date) }}</td>
                  <td>{{ custName(a.customerId) }}</td>
                  <td class="right num">{{ fmtMoney(a.amount) }}</td>
                  <td class="right num">{{ fmtMoney(a.remainingAdvance) }}</td>
                </tr>
                <tr class="empty-row" *ngIf="!advanceRows.length">
                  <td colspan="4">No advances in this date range.</td>
                </tr>
                <tr class="total-row" *ngIf="advanceRows.length">
                  <td class="tl" colspan="2">Total</td>
                  <td class="right num">
                    {{ fmtMoney(advancesDeposited) }}
                  </td>
                  <td class="right num">
                    {{ fmtMoney(advancesRemaining) }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class ReportsComponent implements OnInit {
  tab: TabKey = 'sales';
  tabs: { key: TabKey; label: string }[] = [
    { key: 'sales', label: 'Sales' },
    { key: 'ledger', label: 'Customer Ledger' },
    { key: 'outstanding', label: 'Outstanding' },
    { key: 'products', label: 'Product Sales' },
    { key: 'payments', label: 'Payment Report' },
    { key: 'advances', label: 'Advance Report' },
    { key: 'arrears', label: 'Arrears Report' },
  ];

  customers: Customer[] = [];

  /** One From / To range shared by the Sales, Product Sales, Payment and Advance reports. */
  range: DateRange = presetRange('monthly');
  salesBills: Bill[] = [];
  salesSummary = { totalSales: 0, total: 0, billCount: 0 };

  ledgerCustomerId = '';
  ledgerRows: {
    date: string;
    type: string;
    ref: string;
    debit: number;
    credit: number;
  }[] = [];

  outstandingRows: { customer: Customer; due: number }[] = [];
  productRows: ProductSaleRow[] = [];
  productTotals = { packets: 0, totalQty: 0, total: 0 };

  paymentRows: Payment[] = [];
  paymentsTotal = 0;

  advanceRows: Advance[] = [];
  advancesDeposited = 0;
  advancesRemaining = 0;

  fmtDate = fmtDate;
  fmtMoney = fmtMoney;

  constructor(
    private reportService: ReportService,
    private customerService: CustomerService,
  ) {}

  ngOnInit(): void {
    this.customerService.all().subscribe((res) => {
      this.customers = res.data;
      if (this.customers.length) this.ledgerCustomerId = this.customers[0]._id;
      this.loadForTab();
    });
  }

  switchTab(key: TabKey): void {
    this.tab = key;
    this.loadForTab();
  }

  loadForTab(): void {
    if (this.tab === 'sales') this.loadSales();
    if (this.tab === 'ledger') this.loadLedger();
    if (this.tab === 'outstanding' || this.tab === 'arrears')
      this.loadOutstanding();
    if (this.tab === 'products') this.loadProducts();
    if (this.tab === 'payments') this.loadPayments();
    if (this.tab === 'advances') this.loadAdvances();
  }

  get rangeText(): string {
    return describeRange(this.range);
  }

  /** The date range changed: reload whichever dated report is open. */
  onRangeChange(): void {
    this.loadForTab();
  }

  loadSales(): void {
    this.reportService.sales(this.range).subscribe((res) => {
      this.salesBills = res.data.bills;
      this.salesSummary = {
        totalSales: res.data.totalSales,
        total: res.data.total,
        billCount: res.data.billCount,
      };
    });
  }

  loadLedger(): void {
    if (!this.ledgerCustomerId) return;
    this.reportService
      .ledger(this.ledgerCustomerId)
      .subscribe((res) => (this.ledgerRows = res.data));
  }

  loadOutstanding(): void {
    this.reportService
      .outstanding()
      .subscribe((res) => (this.outstandingRows = res.data));
  }

  loadProducts(): void {
    this.reportService.products(this.range).subscribe((res) => {
      this.productRows = res.data;
      this.productTotals = res.data.reduce(
        (t, r) => ({
          packets: t.packets + (Number(r.packets) || 0),
          totalQty: t.totalQty + (Number(r.totalQty) || 0),
          total: t.total + (Number(r.total) || 0),
        }),
        { packets: 0, totalQty: 0, total: 0 },
      );
    });
  }

  loadPayments(): void {
    this.reportService.payments(this.range).subscribe((res) => {
      this.paymentRows = res.data.payments;
      this.paymentsTotal = res.data.total;
    });
  }

  loadAdvances(): void {
    this.reportService.advances(this.range).subscribe((res) => {
      this.advanceRows = res.data;
      this.advancesDeposited = res.data.reduce(
        (s, a) => s + (Number(a.amount) || 0),
        0,
      );
      this.advancesRemaining = res.data.reduce(
        (s, a) => s + (Number(a.remainingAdvance) || 0),
        0,
      );
    });
  }

  custName(ref: Customer | string | undefined): string {
    if (!ref) return '—';
    return typeof ref === 'string' ? '—' : ref.fullName || '—';
  }

  trackById(_i: number, b: Bill): string {
    return b._id;
  }

  trackByProduct(_i: number, r: ProductSaleRow): string {
    return (r.productId || r.name) + '|' + r.type;
  }

  billLabel(p: Payment): string {
    return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
  }

  print(): void {
    window.print();
  }

  exportSalesCsv(): void {
    const rows = [
      [
        'Bill',
        'Date',
        'Customer',
        'Products Sold',
        'Sale Amount',
        'Grand Total',
      ],
      ...this.salesBills.map((b) => [
        b.displayId,
        fmtDate(b.date),
        this.custName(b.customerId),
        (b.items || [])
          .map(
            (i) =>
              `${i.productName}${i.type ? ' (' + i.type + ')' : ''} x ${i.packets}`,
          )
          .join('; '),
        String(b.saleAmount ?? b.grandTotal),
        String(b.grandTotal),
      ]),
    ];
    this.downloadCsv(rows, 'sales-report.csv');
  }

  exportProductsCsv(): void {
    const rows = [
      [
        'Product',
        'Type',
        'Qty / Packet',
        'Packets Sold',
        'Total Qty',
        'Bills',
        'Revenue',
      ],
      ...this.productRows.map((r) => [
        r.name,
        r.type,
        r.qtyPerPacket,
        String(r.packets),
        String(r.totalQty),
        String(r.billCount),
        String(r.total),
      ]),
    ];
    this.downloadCsv(rows, 'product-sales-report.csv');
  }

  private downloadCsv(rows: string[][], fileName: string): void {
    const csv = rows
      .map((r) =>
        r
          .map((cell) =>
            /[",\n]/.test(cell) ? '"' + cell.replace(/"/g, '""') + '"' : cell,
          )
          .join(','),
      )
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
}
