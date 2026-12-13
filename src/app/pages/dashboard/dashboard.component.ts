// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router } from '@angular/router';
// import { DashboardService } from '../../services/dashboard.service';
// import {
//   MonthlyRecordService,
//   currentMonthKey,
//   monthLabel,
// } from '../../services/monthly-record.service';
// import { DashboardSummary, MonthlyTotals } from '../../models';
// import { fmtDate, fmtMoney } from '../../shared/format.util';

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule],
//   template: `
//     <div *ngIf="loading" class="empty-state">
//       <div class="ic"><i class="fa-solid fa-gauge-high"></i></div>
//       Loading dashboard…
//     </div>

//     <ng-container *ngIf="!loading && summary as s">
//       <div class="kpi-grid">
//         <div class="kpi">
//           <div class="lbl">Total Customers</div>
//           <div class="val">{{ s.totalCustomers }}</div>
//           <div class="sub">registered accounts</div>
//         </div>
//         <div class="kpi alt">
//           <div class="lbl">Total Products</div>
//           <div class="val">{{ s.totalProducts }}</div>
//           <div class="sub">active catalogue items</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Total Bills</div>
//           <div class="val">{{ s.totalBills }}</div>
//           <div class="sub">invoices generated</div>
//         </div>
//         <div class="kpi good">
//           <div class="lbl">Total Sales</div>
//           <div class="val">{{ fmtMoney(s.totalSales) }}</div>
//           <div class="sub">lifetime grand totals</div>
//         </div>
//         <div class="kpi warn">
//           <div class="lbl">Outstanding Balance</div>
//           <div class="val">{{ fmtMoney(s.totalOutstanding) }}</div>
//           <div class="sub">unpaid across all bills</div>
//         </div>
//         <div class="kpi">
//           <div class="lbl">Today's Sales</div>
//           <div class="val">{{ fmtMoney(s.todaySales) }}</div>
//           <div class="sub">{{ todayLabel }}</div>
//         </div>
//         <div class="kpi alt">
//           <div class="lbl">Monthly Sales</div>
//           <div class="val">{{ fmtMoney(s.monthlySales) }}</div>
//           <div class="sub">{{ monthLabel }}</div>
//         </div>
//       </div>

//       <div class="panel" *ngIf="monthly">
//         <div class="panel-head">
//           <h3>Monthly Customer Records — {{ monthlyLabel }}</h3>
//           <span class="link-btn" (click)="router.navigate(['/monthly'])"
//             >Open <i class="fa-solid fa-arrow-right"></i
//           ></span>
//         </div>
//         <div class="panel-body pad">
//           <div
//             class="kpi-grid"
//             style="margin-bottom:0;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));"
//           >
//             <div class="kpi">
//               <div class="lbl">Customers</div>
//               <div class="val">{{ monthly.customers }}</div>
//               <div class="sub">records this month</div>
//             </div>
//             <div class="kpi alt">
//               <div class="lbl">Purchases</div>
//               <div class="val">{{ fmtMoney(monthly.purchases) }}</div>
//               <div class="sub">goods bought</div>
//             </div>
//             <div class="kpi good">
//               <div class="lbl">Payments Received</div>
//               <div class="val">{{ fmtMoney(monthly.paymentsReceived) }}</div>
//               <div class="sub">sent by customers</div>
//             </div>
//             <div class="kpi warn">
//               <div class="lbl">Remaining Balance</div>
//               <div class="val">{{ fmtMoney(monthly.remainingBalance) }}</div>
//               <div class="sub">incl. carried forward</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div class="grid-2">
//         <div class="panel">
//           <div class="panel-head">
//             <h3>Recent Bills</h3>
//             <span
//               class="link-btn"
//               (click)="router.navigate(['/billinghistory'])"
//               >View all <i class="fa-solid fa-arrow-right"></i
//             ></span>
//           </div>
//           <div class="panel-body">
//             <div class="table-wrap">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Bill #</th>
//                     <th>Customer</th>
//                     <th>Date</th>
//                     <th class="right">Grand Total</th>
//                     <th>Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr *ngFor="let b of s.recentBills">
//                     <td class="num">{{ b.displayId }}</td>
//                     <td>{{ customerName(b) }}</td>
//                     <td>{{ fmtDate(b.date) }}</td>
//                     <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
//                     <td>
//                       <span
//                         class="badge badge-paid"
//                         *ngIf="b.remainingBalance <= 0"
//                         >Paid</span
//                       >
//                       <span
//                         class="badge badge-partial"
//                         *ngIf="b.remainingBalance > 0 && b.receivedAmount > 0"
//                         >Partial</span
//                       >
//                       <span
//                         class="badge badge-due"
//                         *ngIf="b.remainingBalance > 0 && b.receivedAmount <= 0"
//                         >Due</span
//                       >
//                     </td>
//                   </tr>
//                   <tr class="empty-row" *ngIf="!s.recentBills.length">
//                     <td colspan="5">
//                       No bills yet — create your first invoice.
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>

//         <div class="panel">
//           <div class="panel-head">
//             <h3>Recent Customers</h3>
//             <span class="link-btn" (click)="router.navigate(['/customers'])"
//               >View all <i class="fa-solid fa-arrow-right"></i
//             ></span>
//           </div>
//           <div class="panel-body">
//             <div class="table-wrap">
//               <table>
//                 <thead>
//                   <tr>
//                     <th>Name</th>
//                     <th>City</th>
//                     <th>Added</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr *ngFor="let c of s.recentCustomers">
//                     <td>{{ c.fullName }}</td>
//                     <td>{{ c.city }}</td>
//                     <td>{{ fmtDate(c.createdAt) }}</td>
//                   </tr>
//                   <tr class="empty-row" *ngIf="!s.recentCustomers.length">
//                     <td colspan="3">No customers yet.</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       </div>
//     </ng-container>
//   `,
// })
// export class DashboardComponent implements OnInit {
//   summary: DashboardSummary | null = null;
//   monthly: MonthlyTotals | null = null;
//   loading = true;
//   fmtMoney = fmtMoney;
//   fmtDate = fmtDate;
//   todayLabel = new Date().toLocaleDateString('en-GB', { weekday: 'long' });
//   monthLabel = new Date().toLocaleDateString('en-GB', {
//     month: 'long',
//     year: 'numeric',
//   });
//   monthlyLabel = monthLabel(currentMonthKey());

//   constructor(
//     private dashboardService: DashboardService,
//     private monthlyService: MonthlyRecordService,
//     public router: Router,
//   ) {}

//   ngOnInit(): void {
//     this.monthlyService.list(currentMonthKey()).subscribe({
//       next: (res) => (this.monthly = res.data?.totals || null),
//       error: () => (this.monthly = null),
//     });
//     this.dashboardService.getSummary().subscribe({
//       next: (res) => {
//         this.summary = res.data;
//         this.loading = false;
//       },
//       error: () => {
//         this.loading = false;
//       },
//     });
//   }

//   customerName(bill: any): string {
//     return bill.customerId?.fullName || '—';
//   }
// }
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { DashboardService } from '../../services/dashboard.service';
import {
  MonthlyRecordService,
  currentMonthKey,
  monthLabel,
} from '../../services/monthly-record.service';
import { DashboardSummary, MonthlyTotals } from '../../models';
import { fmtDate, fmtMoney } from '../../shared/format.util';

type BillFilter = 'all' | 'paid' | 'partial' | 'due';
type Tone = 'navy' | 'amber' | 'green' | 'rust';

/** one clickable summary card at the top of the dashboard */
interface Kpi {
  label: string;
  value: string;
  sub: string;
  icon: string;
  tone: Tone;
  route: string;
  hint: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      :host {
        display: block;
      }

      /* ---------- hero ---------- */
      .hero {
        display: flex;
        align-items: center;
        gap: 20px;
        flex-wrap: wrap;
        padding: 22px 26px;
        margin-bottom: 20px;
        border-radius: 12px;
        color: #fff;
        background:
          radial-gradient(
            circle at 92% 0%,
            rgba(221, 165, 63, 0.35),
            transparent 45%
          ),
          linear-gradient(135deg, var(--navy), var(--navy-3));
        box-shadow: var(--shadow);
      }
      .hero .eyebrow {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: var(--amber-2);
      }
      .hero h2 {
        margin: 4px 0 2px;
        font-size: 26px;
        color: #fff;
      }
      .hero p {
        margin: 0;
        font-size: 13.5px;
        color: rgba(255, 255, 255, 0.72);
      }
      .hero-actions {
        margin-left: auto;
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .hbtn {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 9px 14px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        color: #fff;
        background: rgba(255, 255, 255, 0.1);
        border: 1px solid rgba(255, 255, 255, 0.28);
        transition:
          background 0.15s,
          transform 0.15s;
      }
      .hbtn:hover {
        background: rgba(255, 255, 255, 0.2);
        transform: translateY(-1px);
      }
      .hbtn:focus-visible {
        outline: 2px solid var(--amber-2);
        outline-offset: 2px;
      }
      .hbtn.primary {
        background: var(--amber);
        border-color: var(--amber);
      }
      .hbtn.primary:hover {
        background: var(--amber-deep);
        border-color: var(--amber-deep);
      }
      .hbtn.icon {
        padding: 9px 11px;
      }
      .hbtn[disabled] {
        opacity: 0.6;
        cursor: progress;
      }
      .updated {
        width: 100%;
        font-size: 11.5px;
        color: rgba(255, 255, 255, 0.55);
        text-align: right;
        margin-top: -6px;
      }

      /* ---------- KPI cards ---------- */
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
        gap: 14px;
        margin-bottom: 20px;
      }
      .stat {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 16px 18px 14px;
        background: var(--white);
        border: 1px solid var(--line);
        border-radius: 10px;
        box-shadow: var(--shadow);
        overflow: hidden;
        transition:
          transform 0.18s,
          box-shadow 0.18s,
          border-color 0.18s;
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
      .stat:hover {
        transform: translateY(-3px);
        border-color: var(--tone);
        box-shadow: 0 10px 24px rgba(27, 33, 48, 0.12);
      }
      .stat:focus-visible {
        outline: 2px solid var(--amber);
        outline-offset: 2px;
      }
      .stat.navy {
        --tone: var(--navy-3);
        --tone-bg: rgba(49, 59, 87, 0.1);
      }
      .stat.amber {
        --tone: var(--amber);
        --tone-bg: rgba(193, 131, 43, 0.14);
      }
      .stat.green {
        --tone: var(--green);
        --tone-bg: rgba(46, 122, 86, 0.12);
      }
      .stat.rust {
        --tone: var(--rust);
        --tone-bg: rgba(168, 67, 42, 0.12);
      }
      .stat .top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .stat .lbl {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        color: var(--ink-soft);
      }
      .stat .ico {
        width: 34px;
        height: 34px;
        border-radius: 9px;
        display: grid;
        place-items: center;
        background: var(--tone-bg);
        color: var(--tone);
        font-size: 15px;
      }
      .stat .val {
        font-family: var(--font-mono);
        font-size: 25px;
        font-weight: 700;
        color: var(--ink);
        line-height: 1.2;
        margin-top: 6px;
      }
      .stat .sub {
        font-size: 12px;
        color: var(--ink-faint);
      }
      .stat .go {
        position: absolute;
        right: 14px;
        bottom: 12px;
        font-size: 11px;
        font-weight: 700;
        color: var(--tone);
        opacity: 0;
        transform: translateX(-4px);
        transition: all 0.18s;
      }
      .stat:hover .go,
      .stat:focus-visible .go {
        opacity: 1;
        transform: none;
      }

      /* ---------- cards ---------- */
      .card {
        background: var(--white);
        border: 1px solid var(--line);
        border-radius: 10px;
        box-shadow: var(--shadow);
        overflow: hidden;
        margin-bottom: 20px;
      }
      .card-head {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 20px;
        border-bottom: 1px solid var(--line-soft);
        background: var(--paper);
        flex-wrap: wrap;
      }
      .card-head h3 {
        margin: 0;
        font-size: 16px;
        display: flex;
        align-items: center;
        gap: 9px;
      }
      .card-head h3 i {
        color: var(--amber);
      }
      .card-head .push {
        margin-left: auto;
      }
      .open {
        all: unset;
        cursor: pointer;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--amber-deep);
      }
      .open:hover {
        text-decoration: underline;
      }
      .open:focus-visible {
        outline: 2px solid var(--amber);
        outline-offset: 3px;
        border-radius: 3px;
      }
      .card-body {
        padding: 18px 20px;
      }

      /* ---------- monthly ---------- */
      .tiles {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 12px;
      }
      .tile {
        padding: 12px 14px;
        border-radius: 8px;
        border: 1px solid var(--line-soft);
        background: var(--paper);
        border-left: 4px solid var(--tone);
      }
      .tile.navy {
        --tone: var(--navy-3);
      }
      .tile.amber {
        --tone: var(--amber);
      }
      .tile.green {
        --tone: var(--green);
      }
      .tile.rust {
        --tone: var(--rust);
      }
      .tile small {
        display: block;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--ink-soft);
      }
      .tile b {
        display: block;
        font-family: var(--font-mono);
        font-size: 20px;
        margin: 2px 0;
      }
      .tile span {
        font-size: 11.5px;
        color: var(--ink-faint);
      }
      .cmp {
        margin-top: 16px;
      }
      .cmp .row {
        display: flex;
        justify-content: space-between;
        font-size: 12.5px;
        margin-bottom: 6px;
        color: var(--ink-soft);
      }
      .cmp .row b {
        font-family: var(--font-mono);
        color: var(--ink);
      }
      .bar {
        height: 10px;
        border-radius: 99px;
        background: var(--paper-2);
        overflow: hidden;
      }
      .bar > i {
        display: block;
        height: 100%;
        border-radius: 99px;
        background: linear-gradient(90deg, var(--green), #46a07a);
        transition: width 0.6s ease;
      }

      /* ---------- filters ---------- */
      .chips {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
      }
      .chip {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        padding: 6px 12px;
        border-radius: 99px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink-soft);
        background: var(--white);
        border: 1px solid var(--line);
        transition: all 0.15s;
      }
      .chip:hover {
        border-color: var(--navy-3);
        color: var(--ink);
      }
      .chip:focus-visible {
        outline: 2px solid var(--amber);
        outline-offset: 2px;
      }
      .chip.on {
        background: var(--navy);
        color: #fff;
        border-color: var(--navy);
      }
      .chip em {
        font-style: normal;
        margin-left: 5px;
        padding: 1px 7px;
        border-radius: 99px;
        font-size: 11px;
        background: rgba(127, 127, 127, 0.18);
      }
      .search {
        position: relative;
        min-width: 190px;
      }
      .search i {
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 12px;
        color: var(--ink-faint);
      }
      .search input {
        width: 100%;
        box-sizing: border-box;
        padding: 7px 10px 7px 30px;
        border: 1.5px solid var(--line);
        border-radius: 8px;
        background: var(--white);
      }
      .search input:focus {
        outline: none;
        border-color: var(--amber);
        box-shadow: 0 0 0 3px rgba(193, 131, 43, 0.18);
      }

      /* ---------- tables / lists ---------- */
      tbody tr.clickable {
        cursor: pointer;
        transition: background 0.12s;
      }
      tbody tr.clickable:hover {
        background: var(--paper);
      }
      tbody tr.clickable:focus-visible {
        outline: 2px solid var(--amber);
        outline-offset: -2px;
      }
      .foot {
        padding: 10px 20px;
        font-size: 12px;
        color: var(--ink-faint);
        border-top: 1px solid var(--line-soft);
        background: var(--paper);
      }
      .cust {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        padding: 11px 20px;
        border-bottom: 1px solid var(--line-soft);
        transition: background 0.12s;
      }
      .cust:hover {
        background: var(--paper);
      }
      .cust:focus-visible {
        outline: 2px solid var(--amber);
        outline-offset: -2px;
      }
      .cust:last-child {
        border-bottom: none;
      }
      .avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        font-size: 12.5px;
        font-weight: 700;
        color: #fff;
        background: linear-gradient(135deg, var(--navy-3), var(--amber-deep));
      }
      .cust .nm {
        font-weight: 600;
        font-size: 14px;
      }
      .cust .ct {
        font-size: 12px;
        color: var(--ink-faint);
      }
      .cust .dt {
        margin-left: auto;
        font-size: 12px;
        color: var(--ink-soft);
        white-space: nowrap;
      }
      .none {
        padding: 28px 20px;
        text-align: center;
        color: var(--ink-faint);
        font-size: 13.5px;
      }
      .none i {
        display: block;
        font-size: 26px;
        margin-bottom: 8px;
        opacity: 0.6;
      }
      .none button {
        all: unset;
        cursor: pointer;
        margin-top: 8px;
        font-weight: 700;
        color: var(--amber-deep);
        text-decoration: underline;
      }

      /* ---------- loading / error ---------- */
      .skel {
        border-radius: 10px;
        background: linear-gradient(
          90deg,
          var(--paper-2) 25%,
          var(--paper) 50%,
          var(--paper-2) 75%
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
      .err {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 18px 20px;
        border-radius: 10px;
        border: 1px solid rgba(168, 67, 42, 0.35);
        background: rgba(168, 67, 42, 0.07);
        color: var(--rust);
        margin-bottom: 20px;
      }
      .err i {
        font-size: 22px;
      }
      .err button {
        margin-left: auto;
        cursor: pointer;
        padding: 8px 16px;
        border-radius: 8px;
        border: 1px solid var(--rust);
        background: var(--white);
        color: var(--rust);
        font-weight: 700;
      }

      @media (max-width: 700px) {
        .hero {
          padding: 18px;
        }
        .hero h2 {
          font-size: 22px;
        }
        .hero-actions {
          margin-left: 0;
          width: 100%;
        }
        .updated {
          text-align: left;
        }
        .search {
          width: 100%;
        }
        .card-head .push {
          margin-left: 0;
        }
      }
    `,
  ],
  template: `
    <!-- ============ HERO ============ -->
    <section class="hero">
      <div>
        <span class="eyebrow">{{ todayFull }}</span>
        <h2>{{ greeting }}</h2>
        <p>Here is a quick look at your business. Click any card to open it.</p>
      </div>
      <div class="hero-actions">
        <button type="button" class="hbtn primary" (click)="go('/newbill')">
          <i class="fa-solid fa-plus"></i> New Bill
        </button>
        <button type="button" class="hbtn" (click)="go('/customers')">
          <i class="fa-solid fa-users"></i> Customers
        </button>
        <button type="button" class="hbtn" (click)="go('/payments')">
          <i class="fa-solid fa-money-bill-wave"></i> Payments
        </button>
        <button type="button" class="hbtn" (click)="go('/reports')">
          <i class="fa-solid fa-chart-line"></i> Reports
        </button>
        <button
          type="button"
          class="hbtn icon"
          title="Refresh dashboard"
          aria-label="Refresh dashboard"
          [disabled]="loading || refreshing"
          (click)="reload()"
        >
          <i class="fa-solid fa-rotate" [class.fa-spin]="refreshing"></i>
        </button>
      </div>
      <div class="updated" *ngIf="lastUpdated">
        Updated {{ lastUpdated | date: 'shortTime' }}
      </div>
    </section>

    <!-- ============ LOADING ============ -->
    <ng-container *ngIf="loading">
      <div class="stats">
        <div
          class="skel"
          style="height:112px"
          *ngFor="let _ of [1, 2, 3, 4, 5, 6, 7]"
        ></div>
      </div>
      <div class="skel" style="height:170px;margin-bottom:20px"></div>
      <div class="grid-2">
        <div class="skel" style="height:280px"></div>
        <div class="skel" style="height:280px"></div>
      </div>
    </ng-container>

    <!-- ============ ERROR ============ -->
    <div class="err" *ngIf="!loading && error && !summary" role="alert">
      <i class="fa-solid fa-triangle-exclamation"></i>
      <div>
        <strong>Could not load the dashboard.</strong><br />
        Please check your connection and try again.
      </div>
      <button type="button" (click)="reload()">Retry</button>
    </div>

    <ng-container *ngIf="!loading && summary as s">
      <!-- ============ KPI CARDS ============ -->
      <div class="stats">
        <button
          type="button"
          class="stat"
          *ngFor="let k of kpis; trackBy: trackKpi"
          [ngClass]="k.tone"
          [title]="k.hint"
          (click)="go(k.route)"
        >
          <span class="top">
            <span class="lbl">{{ k.label }}</span>
            <span class="ico"><i [class]="'fa-solid fa-' + k.icon"></i></span>
          </span>
          <span class="val">{{ k.value }}</span>
          <span class="sub">{{ k.sub }}</span>
          <span class="go">Open <i class="fa-solid fa-arrow-right"></i></span>
        </button>
      </div>

      <!-- ============ MONTHLY RECORDS ============ -->
      <div class="card" *ngIf="monthly as m">
        <div class="card-head">
          <h3>
            <i class="fa-solid fa-calendar-days"></i> Monthly Customer Records —
            {{ monthlyLabel }}
          </h3>
          <button type="button" class="open push" (click)="go('/monthly')">
            Open <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
        <div class="card-body">
          <div class="tiles">
            <div class="tile navy">
              <small>Customers</small><b>{{ m.customers }}</b
              ><span>records this month</span>
            </div>
            <div class="tile amber">
              <small>Purchases</small><b>{{ fmtMoney(m.purchases) }}</b
              ><span>goods bought</span>
            </div>
            <div class="tile green">
              <small>Payments Received</small
              ><b>{{ fmtMoney(m.paymentsReceived) }}</b
              ><span>sent by customers</span>
            </div>
            <div class="tile rust">
              <small>Remaining Balance</small
              ><b>{{ fmtMoney(m.remainingBalance) }}</b
              ><span>incl. carried forward</span>
            </div>
          </div>
          <div class="cmp" *ngIf="m.purchases > 0">
            <div class="row">
              <span>Payments received vs purchases this month</span>
              <b>{{ payPct }}%</b>
            </div>
            <div
              class="bar"
              role="progressbar"
              [attr.aria-valuenow]="payPct"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <i [style.width.%]="payPct"></i>
            </div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <!-- ============ RECENT BILLS ============ -->
        <div class="card">
          <div class="card-head">
            <h3><i class="fa-solid fa-file-invoice"></i> Recent Bills</h3>
            <button
              type="button"
              class="open push"
              (click)="go('/billinghistory')"
            >
              View all <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
          <div
            class="card-head"
            style="background:var(--white)"
            *ngIf="s.recentBills.length"
          >
            <div
              class="chips"
              role="tablist"
              aria-label="Filter bills by status"
            >
              <button
                type="button"
                class="chip"
                *ngFor="let f of filters"
                [class.on]="filter === f.key"
                (click)="setFilter(f.key)"
              >
                {{ f.label }}<em>{{ counts[f.key] }}</em>
              </button>
            </div>
            <label class="search push">
              <i class="fa-solid fa-magnifying-glass"></i>
              <input
                type="search"
                placeholder="Search bill # or customer"
                aria-label="Search recent bills"
                [(ngModel)]="query"
              />
            </label>
          </div>
          <div class="table-wrap" *ngIf="visibleBills().length">
            <table>
              <thead>
                <tr>
                  <th>Bill #</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th class="right">Grand Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  class="clickable"
                  *ngFor="let b of visibleBills()"
                  tabindex="0"
                  (click)="go('/billinghistory')"
                  (keydown.enter)="go('/billinghistory')"
                >
                  <td class="num">{{ b.displayId }}</td>
                  <td>{{ customerName(b) }}</td>
                  <td>{{ fmtDate(b.date) }}</td>
                  <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
                  <td>
                    <span
                      class="badge badge-paid"
                      *ngIf="statusOf(b) === 'paid'"
                      >Paid</span
                    >
                    <span
                      class="badge badge-partial"
                      *ngIf="statusOf(b) === 'partial'"
                      >Partial</span
                    >
                    <span class="badge badge-due" *ngIf="statusOf(b) === 'due'"
                      >Due</span
                    >
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="none" *ngIf="!s.recentBills.length">
            <i class="fa-solid fa-file-circle-plus"></i>
            No bills yet — create your first invoice.<br />
            <button type="button" (click)="go('/newbill')">+ New Bill</button>
          </div>
          <div
            class="none"
            *ngIf="s.recentBills.length && !visibleBills().length"
          >
            <i class="fa-solid fa-filter-circle-xmark"></i>
            No recent bills match this filter.<br />
            <button type="button" (click)="clearFilters()">
              Clear filters
            </button>
          </div>
          <div class="foot" *ngIf="s.recentBills.length">
            Showing {{ visibleBills().length }} of
            {{ s.recentBills.length }} recent bills
          </div>
        </div>

        <!-- ============ RECENT CUSTOMERS ============ -->
        <div class="card">
          <div class="card-head">
            <h3><i class="fa-solid fa-user-plus"></i> Recent Customers</h3>
            <button type="button" class="open push" (click)="go('/customers')">
              View all <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
          <div>
            <button
              type="button"
              class="cust"
              *ngFor="let c of s.recentCustomers"
              (click)="go('/customers')"
            >
              <span class="avatar">{{ initials(c.fullName) }}</span>
              <span>
                <span class="nm">{{ c.fullName }}</span
                ><br /><span class="ct"
                  ><i class="fa-solid fa-location-dot"></i>
                  {{ c.city || '—' }}</span
                >
              </span>
              <span class="dt">{{ fmtDate(c.createdAt) }}</span>
            </button>
          </div>
          <div class="none" *ngIf="!s.recentCustomers.length">
            <i class="fa-solid fa-users"></i>
            No customers yet.<br />
            <button type="button" (click)="go('/customers')">
              + Add customer
            </button>
          </div>
        </div>
      </div>
    </ng-container>
  `,
})
export class DashboardComponent implements OnInit, OnDestroy {
  summary: DashboardSummary | null = null;
  monthly: MonthlyTotals | null = null;
  loading = true;
  refreshing = false;
  error = false;
  lastUpdated: Date | null = null;
  fmtMoney = fmtMoney;
  fmtDate = fmtDate;
  todayLabel = new Date().toLocaleDateString('en-GB', { weekday: 'long' });
  todayFull = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  monthLabel = new Date().toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  });
  monthlyLabel = monthLabel(currentMonthKey());

  kpis: Kpi[] = [];
  /** share of this month's purchases that was paid (display only, capped at 100) */
  payPct = 0;

  filter: BillFilter = 'all';
  query = '';
  counts: Record<BillFilter, number> = { all: 0, paid: 0, partial: 0, due: 0 };
  readonly filters: { key: BillFilter; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'paid', label: 'Paid' },
    { key: 'partial', label: 'Partial' },
    { key: 'due', label: 'Due' },
  ];

  private subs: Subscription[] = [];

  constructor(
    private dashboardService: DashboardService,
    private monthlyService: MonthlyRecordService,
    public router: Router,
  ) {}

  ngOnInit(): void {
    this.load(false);
  }

  ngOnDestroy(): void {
    this.subs.forEach((s) => s.unsubscribe());
  }

  get greeting(): string {
    const h = new Date().getHours();
    return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  }

  /** (re)loads both data sets; a refresh keeps the current numbers on screen until the new ones arrive */
  private load(isRefresh: boolean): void {
    this.subs.forEach((s) => s.unsubscribe());
    this.subs = [];
    this.error = false;
    if (isRefresh) this.refreshing = true;
    else this.loading = true;

    this.subs.push(
      this.monthlyService.list(currentMonthKey()).subscribe({
        next: (res) => {
          this.monthly = res.data?.totals || null;
          this.updatePayPct();
        },
        error: () => {
          this.monthly = null;
          this.updatePayPct();
        },
      }),
    );
    this.subs.push(
      this.dashboardService.getSummary().subscribe({
        next: (res) => {
          this.summary = res.data;
          this.buildKpis(res.data);
          this.countBills();
          this.lastUpdated = new Date();
          this.loading = false;
          this.refreshing = false;
        },
        error: () => {
          this.loading = false;
          this.refreshing = false;
          this.error = true;
        },
      }),
    );
  }

  reload(): void {
    if (this.loading || this.refreshing) return;
    this.load(this.summary !== null);
  }

  go(path: string): void {
    this.router.navigate([path]);
  }

  trackKpi(_: number, k: Kpi): string {
    return k.label;
  }

  private buildKpis(s: DashboardSummary): void {
    this.kpis = [
      {
        label: 'Total Customers',
        value: String(s.totalCustomers),
        sub: 'registered accounts',
        icon: 'users',
        tone: 'navy',
        route: '/customers',
        hint: 'Open customers',
      },
      {
        label: 'Total Products',
        value: String(s.totalProducts),
        sub: 'active catalogue items',
        icon: 'boxes-stacked',
        tone: 'amber',
        route: '/products',
        hint: 'Open products & price',
      },
      {
        label: 'Total Bills',
        value: String(s.totalBills),
        sub: 'invoices generated',
        icon: 'file-invoice',
        tone: 'navy',
        route: '/billinghistory',
        hint: 'Open billing history',
      },
      {
        label: 'Total Sales',
        value: fmtMoney(s.totalSales),
        sub: 'lifetime grand totals',
        icon: 'sack-dollar',
        tone: 'green',
        route: '/reports',
        hint: 'Open reports',
      },
      {
        label: 'Outstanding Balance',
        value: fmtMoney(s.totalOutstanding),
        sub: 'unpaid across all bills',
        icon: 'hourglass-half',
        tone: 'rust',
        route: '/arrears',
        hint: 'Open arrears',
      },
      {
        label: "Today's Sales",
        value: fmtMoney(s.todaySales),
        sub: this.todayLabel,
        icon: 'sun',
        tone: 'navy',
        route: '/daily-history',
        hint: 'Open daily history',
      },
      {
        label: 'Monthly Sales',
        value: fmtMoney(s.monthlySales),
        sub: this.monthLabel,
        icon: 'calendar-check',
        tone: 'amber',
        route: '/monthly',
        hint: 'Open monthly records',
      },
    ];
  }

  private updatePayPct(): void {
    const m = this.monthly;
    this.payPct =
      m && m.purchases > 0
        ? Math.max(
            0,
            Math.min(100, Math.round((m.paymentsReceived / m.purchases) * 100)),
          )
        : 0;
  }

  /* ---------------------------- recent bills ---------------------------- */
  customerName(bill: any): string {
    return bill.customerId?.fullName || '—';
  }

  /** same rule the dashboard always used: paid / partial / due */
  statusOf(b: any): Exclude<BillFilter, 'all'> {
    if (b.remainingBalance <= 0) return 'paid';
    return b.receivedAmount > 0 ? 'partial' : 'due';
  }

  private countBills(): void {
    const bills: any[] = this.summary?.recentBills || [];
    const c: Record<BillFilter, number> = {
      all: bills.length,
      paid: 0,
      partial: 0,
      due: 0,
    };
    for (const b of bills) c[this.statusOf(b)]++;
    this.counts = c;
  }

  setFilter(f: BillFilter): void {
    this.filter = f;
  }

  clearFilters(): void {
    this.filter = 'all';
    this.query = '';
  }

  visibleBills(): any[] {
    const q = this.query.trim().toLowerCase();
    return ((this.summary?.recentBills as any[]) || []).filter(
      (b) =>
        (this.filter === 'all' || this.statusOf(b) === this.filter) &&
        (!q ||
          String(b.displayId || '')
            .toLowerCase()
            .includes(q) ||
          this.customerName(b).toLowerCase().includes(q)),
    );
  }

  initials(name: string): string {
    const parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || '?';
  }
}
