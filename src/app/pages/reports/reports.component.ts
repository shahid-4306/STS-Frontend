// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { ReportService } from '../../services/report.service';
// // import { CustomerService } from '../../services/customer.service';
// // import { Bill, Customer, Payment, Advance } from '../../models';
// // import { fmtDate, fmtMoney } from '../../shared/format.util';

// // type TabKey = 'sales' | 'ledger' | 'outstanding' | 'products' | 'payments' | 'advances' | 'arrears';

// // @Component({
// //   selector: 'app-reports',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule],
// //   template: `
// //     <div class="pill-tabs">
// //       <div class="pill" *ngFor="let t of tabs" [class.active]="tab === t.key" (click)="switchTab(t.key)">{{ t.label }}</div>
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
// //           <button class="btn btn-outline btn-sm" (click)="exportSalesCsv()">Export Excel (CSV)</button>
// //           <button class="btn btn-outline btn-sm" (click)="print()">Print</button>
// //         </div>
// //       </div>
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead><tr><th>Bill #</th><th>Date</th><th>Customer</th><th class="right">Grand Total</th></tr></thead>
// //               <tbody>
// //                 <tr *ngFor="let b of salesBills">
// //                   <td class="num muted">{{ b.displayId }}</td>
// //                   <td>{{ fmtDate(b.date) }}</td>
// //                   <td>{{ custName(b.customerId) }}</td>
// //                   <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!salesBills.length"><td colspan="4">No sales in this period.</td></tr>
// //                 <tr *ngIf="salesBills.length">
// //                   <td colspan="3" style="text-align:right;font-weight:700;">Total</td>
// //                   <td class="right num" style="font-weight:700;">{{ fmtMoney(salesTotal) }}</td>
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
// //           <select [(ngModel)]="ledgerCustomerId" (ngModelChange)="loadLedger()">
// //             <option value="" *ngIf="!customers.length">No customers</option>
// //             <option *ngFor="let c of customers" [value]="c._id">{{ c.fullName }}</option>
// //           </select>
// //         </div>
// //       </div>
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead><tr><th>Date</th><th>Type</th><th>Reference</th><th class="right">Debit</th><th class="right">Credit</th></tr></thead>
// //               <tbody>
// //                 <tr *ngFor="let r of ledgerRows">
// //                   <td>{{ fmtDate(r.date) }}</td>
// //                   <td>{{ r.type }}</td>
// //                   <td class="muted num">{{ r.ref }}</td>
// //                   <td class="right num">{{ r.debit ? fmtMoney(r.debit) : '—' }}</td>
// //                   <td class="right num">{{ r.credit ? fmtMoney(r.credit) : '—' }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!ledgerRows.length"><td colspan="5">No ledger entries for this customer.</td></tr>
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
// //               <thead><tr><th>Customer</th><th>City</th><th>Phone</th><th class="right">Outstanding</th></tr></thead>
// //               <tbody>
// //                 <tr *ngFor="let o of outstandingRows">
// //                   <td>{{ o.customer.fullName }}</td>
// //                   <td>{{ o.customer.city }}</td>
// //                   <td class="num">{{ o.customer.phone }}</td>
// //                   <td class="right num" style="color:var(--rust)">{{ fmtMoney(o.due) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!outstandingRows.length"><td colspan="4">No outstanding balances.</td></tr>
// //               </tbody>
// //             </table>
// //           </div>
// //         </div>
// //       </div>
// //     </ng-container>

// //     <!-- PRODUCTS -->
// //     <ng-container *ngIf="tab === 'products'">
// //       <div class="panel">
// //         <div class="panel-body">
// //           <div class="table-wrap">
// //             <table>
// //               <thead><tr><th>Product</th><th class="right">Packets Sold</th><th class="right">Revenue</th></tr></thead>
// //               <tbody>
// //                 <tr *ngFor="let r of productRows">
// //                   <td>{{ r.name }}</td>
// //                   <td class="right num">{{ r.packets }}</td>
// //                   <td class="right num">{{ fmtMoney(r.total) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!productRows.length"><td colspan="3">No product sales yet.</td></tr>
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
// //               <thead><tr><th>Date</th><th>Bill</th><th>Customer</th><th>Method</th><th class="right">Amount</th></tr></thead>
// //               <tbody>
// //                 <tr *ngFor="let p of paymentRows">
// //                   <td>{{ fmtDate(p.paymentDate) }}</td>
// //                   <td class="num muted">{{ billLabel(p) }}</td>
// //                   <td>{{ custName(p.customerId) }}</td>
// //                   <td>{{ p.method }}</td>
// //                   <td class="right num">{{ fmtMoney(p.receivedAmount) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!paymentRows.length"><td colspan="5">No payments recorded.</td></tr>
// //                 <tr *ngIf="paymentRows.length">
// //                   <td colspan="4" style="text-align:right;font-weight:700;">Total</td>
// //                   <td class="right num" style="font-weight:700;">{{ fmtMoney(paymentsTotal) }}</td>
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
// //               <thead><tr><th>Date</th><th>Customer</th><th class="right">Deposited</th><th class="right">Remaining</th></tr></thead>
// //               <tbody>
// //                 <tr *ngFor="let a of advanceRows">
// //                   <td>{{ fmtDate(a.date) }}</td>
// //                   <td>{{ custName(a.customerId) }}</td>
// //                   <td class="right num">{{ fmtMoney(a.amount) }}</td>
// //                   <td class="right num">{{ fmtMoney(a.remainingAdvance) }}</td>
// //                 </tr>
// //                 <tr class="empty-row" *ngIf="!advanceRows.length"><td colspan="4">No advances recorded.</td></tr>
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
// //   ledgerRows: { date: string; type: string; ref: string; debit: number; credit: number }[] = [];

// //   outstandingRows: { customer: Customer; due: number }[] = [];
// //   productRows: { name: string; packets: number; total: number }[] = [];

// //   paymentRows: Payment[] = [];
// //   paymentsTotal = 0;

// //   advanceRows: Advance[] = [];

// //   fmtDate = fmtDate;
// //   fmtMoney = fmtMoney;

// //   constructor(private reportService: ReportService, private customerService: CustomerService) {}

// //   ngOnInit(): void {
// //     this.customerService.list().subscribe((res) => {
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
// //     if (this.tab === 'outstanding' || this.tab === 'arrears') this.loadOutstanding();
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
// //     this.reportService.ledger(this.ledgerCustomerId).subscribe((res) => (this.ledgerRows = res.data));
// //   }

// //   loadOutstanding(): void {
// //     this.reportService.outstanding().subscribe((res) => (this.outstandingRows = res.data));
// //   }

// //   loadProducts(): void {
// //     this.reportService.products().subscribe((res) => (this.productRows = res.data));
// //   }

// //   loadPayments(): void {
// //     this.reportService.payments().subscribe((res) => {
// //       this.paymentRows = res.data.payments;
// //       this.paymentsTotal = res.data.total;
// //     });
// //   }

// //   loadAdvances(): void {
// //     this.reportService.advances().subscribe((res) => (this.advanceRows = res.data));
// //   }

// //   custName(ref: Customer | string | undefined): string {
// //     if (!ref) return '—';
// //     return typeof ref === 'string' ? '—' : ref.fullName || '—';
// //   }

// //   billLabel(p: Payment): string {
// //     return typeof p.billId === 'string' ? p.billId : p.billId?.displayId || '—';
// //   }

// //   print(): void {
// //     window.print();
// //   }

// //   exportSalesCsv(): void {
// //     const rows = [
// //       ['Bill', 'Date', 'Customer', 'Grand Total'],
// //       ...this.salesBills.map((b) => [b.displayId, fmtDate(b.date), this.custName(b.customerId), String(b.grandTotal)]),
// //     ];
// //     const csv = rows
// //       .map((r) => r.map((cell) => (/[",\n]/.test(cell) ? '"' + cell.replace(/"/g, '""') + '"' : cell)).join(','))
// //       .join('\n');
// //     const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement('a');
// //     a.href = url;
// //     a.download = 'sales-report.csv';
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
//   imports: [CommonModule, FormsModule, CustomerSelectComponent],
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
//       <div class="toolbar">
//         <div class="left">
//           <select [(ngModel)]="salesPeriod" (ngModelChange)="loadSales()">
//             <option value="daily">Daily</option>
//             <option value="weekly">Weekly</option>
//             <option value="monthly">Monthly</option>
//             <option value="yearly">Yearly</option>
//             <option value="all">All Time</option>
//           </select>
//         </div>
//         <div class="left">
//           <button class="btn btn-outline btn-sm" (click)="exportSalesCsv()">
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
//                   <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
//                 </tr>
//                 <tr class="empty-row" *ngIf="!salesBills.length">
//                   <td colspan="5">No sales in this period.</td>
//                 </tr>
//                 <tr *ngIf="salesBills.length">
//                   <td colspan="4" style="text-align:right;font-weight:700;">
//                     Total
//                   </td>
//                   <td class="right num" style="font-weight:700;">
//                     {{ fmtMoney(salesTotal) }}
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
//       <div class="toolbar">
//         <div class="left">
//           <select [(ngModel)]="productPeriod" (ngModelChange)="loadProducts()">
//             <option value="daily">Daily</option>
//             <option value="weekly">Weekly</option>
//             <option value="monthly">Monthly</option>
//             <option value="yearly">Yearly</option>
//             <option value="all">All Time</option>
//           </select>
//         </div>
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
//                   <td colspan="7">No product sales in this period.</td>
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
//                   <td colspan="5">No payments recorded.</td>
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
//                   <td colspan="4">No advances recorded.</td>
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

//   salesPeriod = 'monthly';
//   salesBills: Bill[] = [];
//   salesTotal = 0;

//   ledgerCustomerId = '';
//   ledgerRows: {
//     date: string;
//     type: string;
//     ref: string;
//     debit: number;
//     credit: number;
//   }[] = [];

//   outstandingRows: { customer: Customer; due: number }[] = [];
//   productPeriod = 'all';
//   productRows: ProductSaleRow[] = [];
//   productTotals = { packets: 0, totalQty: 0, total: 0 };

//   paymentRows: Payment[] = [];
//   paymentsTotal = 0;

//   advanceRows: Advance[] = [];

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

//   loadSales(): void {
//     this.reportService.sales(this.salesPeriod).subscribe((res) => {
//       this.salesBills = res.data.bills;
//       this.salesTotal = res.data.total;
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
//     this.reportService.products(this.productPeriod).subscribe((res) => {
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
//     this.reportService.payments().subscribe((res) => {
//       this.paymentRows = res.data.payments;
//       this.paymentsTotal = res.data.total;
//     });
//   }

//   loadAdvances(): void {
//     this.reportService
//       .advances()
//       .subscribe((res) => (this.advanceRows = res.data));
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
//       ['Bill', 'Date', 'Customer', 'Products Sold', 'Grand Total'],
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

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CustomerSelectComponent,
    DateRangeFilterComponent,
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
        <div class="left">
          <button
            class="btn btn-outline btn-sm"
            (click)="exportSalesCsv()"
            [disabled]="!salesBills.length"
          >
            Export Excel (CSV)
          </button>
          <button class="btn btn-outline btn-sm" (click)="print()">
            Print
          </button>
        </div>
      </div>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table>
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
                    <div
                      *ngFor="let i of b.items"
                      style="font-size:12.5px;line-height:1.4;"
                    >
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
                <tr *ngIf="salesBills.length">
                  <td colspan="4" style="text-align:right;font-weight:700;">
                    Total
                  </td>
                  <td class="right num" style="font-weight:700;">
                    {{ fmtMoney(salesSummary.totalSales) }}
                  </td>
                  <td class="right num" style="font-weight:700;">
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
          <app-customer-select
            [(ngModel)]="ledgerCustomerId"
            (ngModelChange)="loadLedger()"
          ></app-customer-select>
        </div>
      </div>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table>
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
            <table>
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
                  <td class="right num" style="color:var(--rust)">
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
        <div class="left">
          <button
            class="btn btn-outline btn-sm"
            (click)="exportProductsCsv()"
            [disabled]="!productRows.length"
          >
            Export Excel (CSV)
          </button>
          <button class="btn btn-outline btn-sm" (click)="print()">
            Print
          </button>
        </div>
      </div>
      <div class="panel">
        <div class="panel-body">
          <div class="table-wrap">
            <table>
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
                <tr *ngIf="productRows.length">
                  <td colspan="3" style="text-align:right;font-weight:700;">
                    Total
                  </td>
                  <td class="right num" style="font-weight:700;">
                    {{ productTotals.packets }}
                  </td>
                  <td class="right num" style="font-weight:700;">
                    {{ productTotals.totalQty }}
                  </td>
                  <td></td>
                  <td class="right num" style="font-weight:700;">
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
            <table>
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
                <tr *ngIf="paymentRows.length">
                  <td colspan="4" style="text-align:right;font-weight:700;">
                    Total
                  </td>
                  <td class="right num" style="font-weight:700;">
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
            <table>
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
                <tr *ngIf="advanceRows.length">
                  <td colspan="2" style="text-align:right;font-weight:700;">
                    Total
                  </td>
                  <td class="right num" style="font-weight:700;">
                    {{ fmtMoney(advancesDeposited) }}
                  </td>
                  <td class="right num" style="font-weight:700;">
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
