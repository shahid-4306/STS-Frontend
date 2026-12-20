// import { Component, OnDestroy, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';
// import { Subscription } from 'rxjs';
// import { DashboardService } from '../../services/dashboard.service';
// import {
//   MonthlyRecordService,
//   currentMonthKey,
//   monthLabel,
// } from '../../services/monthly-record.service';
// import { DashboardSummary, MonthlyTotals } from '../../models';
// import { fmtDate, fmtMoney } from '../../shared/format.util';

// type BillFilter = 'all' | 'paid' | 'partial' | 'due';
// type Tone = 'blue' | 'orange' | 'green' | 'deep';

// /** one clickable summary card at the top of the dashboard */
// interface Kpi {
//   label: string;
//   value: string;
//   sub: string;
//   icon: string;
//   tone: Tone;
//   route: string;
//   hint: string;
// }

// @Component({
//   selector: 'app-dashboard',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   styles: [
//     `
//       :host {
//         display: block;
//         /* STS logo colour scheme: blue + orange (+ green for "paid", the one extra colour) */
//         --brand-blue: #0b63c9;
//         --brand-blue-deep: #0a4fa3;
//         --brand-blue-dark: #0b2a55;
//         --brand-orange: #ff6a00;
//         --brand-orange-deep: #e05a00;
//         --brand-orange-light: #ff9a4d;
//         --brand-cream: #f3e4d2;
//         --ok: #1f9d6b;
//         --t-ink: #12253f;
//         --t-soft: #4d5f78;
//         --t-faint: #7b8aa0;
//         --t-line: #d8e2f0;
//         --t-line-soft: #e8eef7;
//         --t-paper: #f5f8fd;
//         --t-paper2: #e9f0fa;
//         --t-shadow:
//           0 1px 3px rgba(11, 42, 85, 0.08), 0 8px 20px rgba(11, 42, 85, 0.06);
//       }

//       /* ---------- hero ---------- */
//       .hero {
//         display: flex;
//         align-items: center;
//         gap: 20px;
//         flex-wrap: wrap;
//         padding: 22px 26px;
//         margin-bottom: 20px;
//         border-radius: 12px;
//         color: #fff;
//         background: var(--brand-blue-deep);
//         box-shadow: var(--t-shadow);
//       }
//       .hero .eyebrow {
//         font-size: 12px;
//         font-weight: 700;
//         letter-spacing: 0.8px;
//         text-transform: uppercase;
//         color: rgba(255, 255, 255, 0.8);
//       }
//       .hero h2 {
//         margin: 4px 0 2px;
//         font-size: 26px;
//         color: #fff;
//       }
//       .hero p {
//         margin: 0;
//         font-size: 13.5px;
//         color: rgba(255, 255, 255, 0.72);
//       }
//       .hero-actions {
//         margin-left: auto;
//         display: flex;
//         align-items: center;
//         gap: 8px;
//         flex-wrap: wrap;
//       }
//       .hbtn {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         display: inline-flex;
//         align-items: center;
//         gap: 7px;
//         padding: 9px 14px;
//         border-radius: 8px;
//         font-size: 13px;
//         font-weight: 600;
//         color: #fff;
//         background: rgba(255, 255, 255, 0.1);
//         border: 1px solid rgba(255, 255, 255, 0.28);
//         transition:
//           background 0.15s,
//           transform 0.15s;
//       }
//       .hbtn:hover {
//         background: rgba(255, 255, 255, 0.2);
//         transform: translateY(-1px);
//       }
//       .hbtn:focus-visible {
//         outline: 2px solid #fff;
//         outline-offset: 2px;
//       }
//       .hbtn.primary {
//         background: var(--brand-orange);
//         border-color: var(--brand-orange);
//       }
//       .hbtn.primary:hover {
//         background: var(--brand-orange-deep);
//         border-color: var(--brand-orange-deep);
//       }
//       .hbtn.icon {
//         padding: 9px 11px;
//       }
//       .hbtn[disabled] {
//         opacity: 0.6;
//         cursor: progress;
//       }
//       .updated {
//         width: 100%;
//         font-size: 11.5px;
//         color: rgba(255, 255, 255, 0.55);
//         text-align: right;
//         margin-top: -6px;
//       }

//       /* ---------- KPI cards ---------- */
//       .stats {
//         display: grid;
//         grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
//         gap: 14px;
//         margin-bottom: 20px;
//       }
//       .stat {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         position: relative;
//         display: flex;
//         flex-direction: column;
//         gap: 4px;
//         padding: 16px 18px 14px;
//         background: var(--white);
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//         overflow: hidden;
//         transition:
//           transform 0.18s,
//           box-shadow 0.18s,
//           border-color 0.18s;
//       }
//       .stat::before {
//         content: '';
//         position: absolute;
//         left: 0;
//         top: 0;
//         bottom: 0;
//         width: 4px;
//         background: var(--tone);
//       }
//       .stat:hover {
//         transform: translateY(-3px);
//         border-color: var(--tone);
//         box-shadow: 0 10px 24px rgba(11, 42, 85, 0.16);
//       }
//       .stat:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: 2px;
//       }
//       .stat.blue {
//         --tone: var(--brand-blue);
//         --tone-bg: rgba(11, 99, 201, 0.1);
//       }
//       .stat.orange {
//         --tone: var(--brand-orange);
//         --tone-bg: rgba(255, 106, 0, 0.14);
//       }
//       .stat.green {
//         --tone: var(--ok);
//         --tone-bg: rgba(31, 157, 107, 0.12);
//       }
//       .stat.deep {
//         --tone: var(--brand-orange-deep);
//         --tone-bg: rgba(224, 90, 0, 0.12);
//       }
//       .stat .top {
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//       }
//       .stat .lbl {
//         font-size: 11.5px;
//         font-weight: 700;
//         letter-spacing: 0.6px;
//         text-transform: uppercase;
//         color: var(--t-soft);
//       }
//       .stat .ico {
//         width: 34px;
//         height: 34px;
//         border-radius: 9px;
//         display: grid;
//         place-items: center;
//         background: var(--tone-bg);
//         color: var(--tone);
//         font-size: 15px;
//       }
//       .stat .val {
//         font-family: var(--font-mono);
//         font-size: 25px;
//         font-weight: 700;
//         color: var(--t-ink);
//         line-height: 1.2;
//         margin-top: 6px;
//       }
//       .stat .sub {
//         font-size: 12px;
//         color: var(--t-faint);
//       }
//       .stat .go {
//         position: absolute;
//         right: 14px;
//         bottom: 12px;
//         font-size: 11px;
//         font-weight: 700;
//         color: var(--tone);
//         opacity: 0;
//         transform: translateX(-4px);
//         transition: all 0.18s;
//       }
//       .stat:hover .go,
//       .stat:focus-visible .go {
//         opacity: 1;
//         transform: none;
//       }

//       /* ---------- cards ---------- */
//       .card {
//         background: var(--white);
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//         overflow: hidden;
//         margin-bottom: 20px;
//       }
//       .card-head {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         padding: 14px 20px;
//         border-bottom: 1px solid var(--t-line-soft);
//         background: var(--t-paper);
//         flex-wrap: wrap;
//       }
//       .card-head h3 {
//         margin: 0;
//         font-size: 16px;
//         display: flex;
//         align-items: center;
//         gap: 9px;
//       }
//       .card-head h3 i {
//         color: var(--brand-orange);
//       }
//       .card-head .push {
//         margin-left: auto;
//       }
//       .open {
//         all: unset;
//         cursor: pointer;
//         font-size: 12.5px;
//         font-weight: 700;
//         color: var(--brand-orange-deep);
//       }
//       .open:hover {
//         text-decoration: underline;
//       }
//       .open:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: 3px;
//         border-radius: 3px;
//       }
//       .card-body {
//         padding: 18px 20px;
//       }

//       /* ---------- monthly ---------- */
//       .tiles {
//         display: grid;
//         grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
//         gap: 12px;
//       }
//       .tile {
//         padding: 12px 14px;
//         border-radius: 8px;
//         border: 1px solid var(--t-line-soft);
//         background: var(--t-paper);
//         border-left: 4px solid var(--tone);
//       }
//       .tile.blue {
//         --tone: var(--brand-blue);
//       }
//       .tile.orange {
//         --tone: var(--brand-orange);
//       }
//       .tile.green {
//         --tone: var(--ok);
//       }
//       .tile.deep {
//         --tone: var(--brand-orange-deep);
//       }
//       .tile small {
//         display: block;
//         font-size: 11px;
//         font-weight: 700;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         color: var(--t-soft);
//       }
//       .tile b {
//         display: block;
//         font-family: var(--font-mono);
//         font-size: 20px;
//         margin: 2px 0;
//       }
//       .tile span {
//         font-size: 11.5px;
//         color: var(--t-faint);
//       }
//       .cmp {
//         margin-top: 16px;
//       }
//       .cmp .row {
//         display: flex;
//         justify-content: space-between;
//         font-size: 12.5px;
//         margin-bottom: 6px;
//         color: var(--t-soft);
//       }
//       .cmp .row b {
//         font-family: var(--font-mono);
//         color: var(--t-ink);
//       }
//       .bar {
//         height: 10px;
//         border-radius: 99px;
//         background: var(--t-paper2);
//         overflow: hidden;
//       }
//       .bar > i {
//         display: block;
//         height: 100%;
//         border-radius: 99px;
//         background: var(--brand-blue);
//         transition: width 0.6s ease;
//       }

//       /* ---------- filters ---------- */
//       .chips {
//         display: flex;
//         gap: 6px;
//         flex-wrap: wrap;
//       }
//       .chip {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         padding: 6px 12px;
//         border-radius: 99px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: var(--t-soft);
//         background: var(--white);
//         border: 1px solid var(--t-line);
//         transition: all 0.15s;
//       }
//       .chip:hover {
//         border-color: var(--brand-blue);
//         color: var(--t-ink);
//       }
//       .chip:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: 2px;
//       }
//       .chip.on {
//         background: var(--brand-blue-dark);
//         color: #fff;
//         border-color: var(--brand-blue-dark);
//       }
//       .chip em {
//         font-style: normal;
//         margin-left: 5px;
//         padding: 1px 7px;
//         border-radius: 99px;
//         font-size: 11px;
//         background: rgba(127, 127, 127, 0.18);
//       }
//       .search {
//         position: relative;
//         min-width: 190px;
//       }
//       .search i {
//         position: absolute;
//         left: 10px;
//         top: 50%;
//         transform: translateY(-50%);
//         font-size: 12px;
//         color: var(--t-faint);
//       }
//       .search input {
//         width: 100%;
//         box-sizing: border-box;
//         padding: 7px 10px 7px 30px;
//         border: 1.5px solid var(--t-line);
//         border-radius: 8px;
//         background: var(--white);
//       }
//       .search input:focus {
//         outline: none;
//         border-color: var(--brand-orange);
//         box-shadow: 0 0 0 3px rgba(255, 106, 0, 0.18);
//       }

//       /* ---------- tables / lists ---------- */
//       tbody tr.clickable {
//         cursor: pointer;
//         transition: background 0.12s;
//       }
//       tbody tr.clickable:hover {
//         background: var(--t-paper);
//       }
//       tbody tr.clickable:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: -2px;
//       }
//       .foot {
//         padding: 10px 20px;
//         font-size: 12px;
//         color: var(--t-faint);
//         border-top: 1px solid var(--t-line-soft);
//         background: var(--t-paper);
//       }
//       .cust {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         width: 100%;
//         padding: 11px 20px;
//         border-bottom: 1px solid var(--t-line-soft);
//         transition: background 0.12s;
//       }
//       .cust:hover {
//         background: var(--t-paper);
//       }
//       .cust:focus-visible {
//         outline: 2px solid var(--brand-orange);
//         outline-offset: -2px;
//       }
//       .cust:last-child {
//         border-bottom: none;
//       }
//       .avatar {
//         width: 36px;
//         height: 36px;
//         border-radius: 50%;
//         display: grid;
//         place-items: center;
//         flex: none;
//         font-size: 12.5px;
//         font-weight: 700;
//         color: #fff;
//         background: var(--brand-blue);
//       }
//       .cust .nm {
//         font-weight: 600;
//         font-size: 14px;
//       }
//       .cust .ct {
//         font-size: 12px;
//         color: var(--t-faint);
//       }
//       .cust .dt {
//         margin-left: auto;
//         font-size: 12px;
//         color: var(--t-soft);
//         white-space: nowrap;
//       }
//       .none {
//         padding: 28px 20px;
//         text-align: center;
//         color: var(--t-faint);
//         font-size: 13.5px;
//       }
//       .none i {
//         display: block;
//         font-size: 26px;
//         margin-bottom: 8px;
//         opacity: 0.6;
//       }
//       .none button {
//         all: unset;
//         cursor: pointer;
//         margin-top: 8px;
//         font-weight: 700;
//         color: var(--brand-orange-deep);
//         text-decoration: underline;
//       }

//       /* ---------- loading / error ---------- */
//       .skel {
//         border-radius: 10px;
//         background: linear-gradient(
//           90deg,
//           var(--t-paper2) 25%,
//           var(--t-paper) 50%,
//           var(--t-paper2) 75%
//         );
//         background-size: 200% 100%;
//         animation: shimmer 1.3s infinite linear;
//       }
//       @keyframes shimmer {
//         from {
//           background-position: 200% 0;
//         }
//         to {
//           background-position: -200% 0;
//         }
//       }
//       .err {
//         display: flex;
//         align-items: center;
//         gap: 14px;
//         padding: 18px 20px;
//         border-radius: 10px;
//         border: 1px solid rgba(224, 90, 0, 0.35);
//         background: rgba(224, 90, 0, 0.07);
//         color: var(--brand-orange-deep);
//         margin-bottom: 20px;
//       }
//       .err i {
//         font-size: 22px;
//       }
//       .err button {
//         margin-left: auto;
//         cursor: pointer;
//         padding: 8px 16px;
//         border-radius: 8px;
//         border: 1px solid var(--brand-orange-deep);
//         background: var(--white);
//         color: var(--brand-orange-deep);
//         font-weight: 700;
//       }

//       /* status badges in the logo palette */
//       .badge {
//         display: inline-block;
//         padding: 3px 10px;
//         border-radius: 99px;
//         font-size: 11.5px;
//         font-weight: 700;
//       }
//       .badge-paid {
//         background: rgba(31, 157, 107, 0.14);
//         color: #157a52;
//       }
//       .badge-partial {
//         background: rgba(11, 99, 201, 0.13);
//         color: var(--brand-blue-deep);
//       }
//       .badge-due {
//         background: rgba(255, 106, 0, 0.16);
//         color: var(--brand-orange-deep);
//       }
//       thead th {
//         background: var(--t-paper);
//         color: var(--t-soft);
//       }
//       .hero .logo-dot {
//         display: inline-block;
//         width: 8px;
//         height: 8px;
//         border-radius: 50%;
//         background: #fff;
//         margin-right: 7px;
//         vertical-align: middle;
//       }

//       @media (max-width: 700px) {
//         .hero {
//           padding: 18px;
//         }
//         .hero h2 {
//           font-size: 22px;
//         }
//         .hero-actions {
//           margin-left: 0;
//           width: 100%;
//         }
//         .updated {
//           text-align: left;
//         }
//         .search {
//           width: 100%;
//         }
//         .card-head .push {
//           margin-left: 0;
//         }
//       }
//     `,
//   ],
//   template: `
//     <!-- ============ HERO ============ -->
//     <section class="hero">
//       <div>
//         <span class="eyebrow"
//           ><span class="logo-dot"></span>{{ todayFull }}</span
//         >
//         <h2>{{ greeting }}</h2>
//         <p>Here is a quick look at your business. Click any card to open it.</p>
//       </div>
//       <div class="hero-actions">
//         <button type="button" class="hbtn primary" (click)="go('/newbill')">
//           <i class="fa-solid fa-plus"></i> New Bill
//         </button>
//         <button type="button" class="hbtn" (click)="go('/customers')">
//           <i class="fa-solid fa-users"></i> Customers
//         </button>
//         <button type="button" class="hbtn" (click)="go('/payments')">
//           <i class="fa-solid fa-money-bill-wave"></i> Payments
//         </button>
//         <button type="button" class="hbtn" (click)="go('/reports')">
//           <i class="fa-solid fa-chart-line"></i> Reports
//         </button>
//         <button
//           type="button"
//           class="hbtn icon"
//           title="Refresh dashboard"
//           aria-label="Refresh dashboard"
//           [disabled]="loading || refreshing"
//           (click)="reload()"
//         >
//           <i class="fa-solid fa-rotate" [class.fa-spin]="refreshing"></i>
//         </button>
//       </div>
//       <div class="updated" *ngIf="lastUpdated">
//         Updated {{ lastUpdated | date: 'shortTime' }}
//       </div>
//     </section>

//     <!-- ============ LOADING ============ -->
//     <ng-container *ngIf="loading">
//       <div class="stats">
//         <div
//           class="skel"
//           style="height:112px"
//           *ngFor="let _ of [1, 2, 3, 4, 5, 6, 7]"
//         ></div>
//       </div>
//       <div class="skel" style="height:170px;margin-bottom:20px"></div>
//       <div class="grid-2">
//         <div class="skel" style="height:280px"></div>
//         <div class="skel" style="height:280px"></div>
//       </div>
//     </ng-container>

//     <!-- ============ ERROR ============ -->
//     <div class="err" *ngIf="!loading && error && !summary" role="alert">
//       <i class="fa-solid fa-triangle-exclamation"></i>
//       <div>
//         <strong>Could not load the dashboard.</strong><br />
//         Please check your connection and try again.
//       </div>
//       <button type="button" (click)="reload()">Retry</button>
//     </div>

//     <ng-container *ngIf="!loading && summary as s">
//       <!-- ============ KPI CARDS ============ -->
//       <div class="stats">
//         <button
//           type="button"
//           class="stat"
//           *ngFor="let k of kpis; trackBy: trackKpi"
//           [ngClass]="k.tone"
//           [title]="k.hint"
//           (click)="go(k.route)"
//         >
//           <span class="top">
//             <span class="lbl">{{ k.label }}</span>
//             <span class="ico"><i [class]="'fa-solid fa-' + k.icon"></i></span>
//           </span>
//           <span class="val">{{ k.value }}</span>
//           <span class="sub">{{ k.sub }}</span>
//           <span class="go">Open <i class="fa-solid fa-arrow-right"></i></span>
//         </button>
//       </div>

//       <!-- ============ MONTHLY RECORDS ============ -->
//       <div class="card" *ngIf="monthly as m">
//         <div class="card-head">
//           <h3>
//             <i class="fa-solid fa-calendar-days"></i> Monthly Customer Records —
//             {{ monthlyLabel }}
//           </h3>
//           <button type="button" class="open push" (click)="go('/monthly')">
//             Open <i class="fa-solid fa-arrow-right"></i>
//           </button>
//         </div>
//         <div class="card-body">
//           <div class="tiles">
//             <div class="tile blue">
//               <small>Customers</small><b>{{ m.customers }}</b
//               ><span>records this month</span>
//             </div>
//             <div class="tile orange">
//               <small>Purchases</small><b>{{ fmtMoney(m.purchases) }}</b
//               ><span>goods bought</span>
//             </div>
//             <div class="tile green">
//               <small>Payments Received</small
//               ><b>{{ fmtMoney(m.paymentsReceived) }}</b
//               ><span>sent by customers</span>
//             </div>
//             <div class="tile deep">
//               <small>Remaining Balance</small
//               ><b>{{ fmtMoney(m.remainingBalance) }}</b
//               ><span>incl. carried forward</span>
//             </div>
//           </div>
//           <div class="cmp" *ngIf="m.purchases > 0">
//             <div class="row">
//               <span>Payments received vs purchases this month</span>
//               <b>{{ payPct }}%</b>
//             </div>
//             <div
//               class="bar"
//               role="progressbar"
//               [attr.aria-valuenow]="payPct"
//               aria-valuemin="0"
//               aria-valuemax="100"
//             >
//               <i [style.width.%]="payPct"></i>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div class="grid-2">
//         <!-- ============ RECENT BILLS ============ -->
//         <div class="card">
//           <div class="card-head">
//             <h3><i class="fa-solid fa-file-invoice"></i> Recent Bills</h3>
//             <button
//               type="button"
//               class="open push"
//               (click)="go('/billinghistory')"
//             >
//               View all <i class="fa-solid fa-arrow-right"></i>
//             </button>
//           </div>
//           <div
//             class="card-head"
//             style="background:var(--white)"
//             *ngIf="s.recentBills.length"
//           >
//             <div
//               class="chips"
//               role="tablist"
//               aria-label="Filter bills by status"
//             >
//               <button
//                 type="button"
//                 class="chip"
//                 *ngFor="let f of filters"
//                 [class.on]="filter === f.key"
//                 (click)="setFilter(f.key)"
//               >
//                 {{ f.label }}<em>{{ counts[f.key] }}</em>
//               </button>
//             </div>
//             <label class="search push">
//               <i class="fa-solid fa-magnifying-glass"></i>
//               <input
//                 type="search"
//                 placeholder="Search bill # or customer"
//                 aria-label="Search recent bills"
//                 [(ngModel)]="query"
//               />
//             </label>
//           </div>
//           <div class="table-wrap" *ngIf="visibleBills().length">
//             <table>
//               <thead>
//                 <tr>
//                   <th>Bill #</th>
//                   <th>Customer</th>
//                   <th>Date</th>
//                   <th class="right">Grand Total</th>
//                   <th>Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 <tr
//                   class="clickable"
//                   *ngFor="let b of visibleBills()"
//                   tabindex="0"
//                   (click)="go('/billinghistory')"
//                   (keydown.enter)="go('/billinghistory')"
//                 >
//                   <td class="num">{{ b.displayId }}</td>
//                   <td>{{ customerName(b) }}</td>
//                   <td>{{ fmtDate(b.date) }}</td>
//                   <td class="right num">{{ fmtMoney(b.grandTotal) }}</td>
//                   <td>
//                     <span
//                       class="badge badge-paid"
//                       *ngIf="statusOf(b) === 'paid'"
//                       >Paid</span
//                     >
//                     <span
//                       class="badge badge-partial"
//                       *ngIf="statusOf(b) === 'partial'"
//                       >Partial</span
//                     >
//                     <span class="badge badge-due" *ngIf="statusOf(b) === 'due'"
//                       >Due</span
//                     >
//                   </td>
//                 </tr>
//               </tbody>
//             </table>
//           </div>
//           <div class="none" *ngIf="!s.recentBills.length">
//             <i class="fa-solid fa-file-circle-plus"></i>
//             No bills yet — create your first invoice.<br />
//             <button type="button" (click)="go('/newbill')">+ New Bill</button>
//           </div>
//           <div
//             class="none"
//             *ngIf="s.recentBills.length && !visibleBills().length"
//           >
//             <i class="fa-solid fa-filter-circle-xmark"></i>
//             No recent bills match this filter.<br />
//             <button type="button" (click)="clearFilters()">
//               Clear filters
//             </button>
//           </div>
//           <div class="foot" *ngIf="s.recentBills.length">
//             Showing {{ visibleBills().length }} of
//             {{ s.recentBills.length }} recent bills
//           </div>
//         </div>

//         <!-- ============ RECENT CUSTOMERS ============ -->
//         <div class="card">
//           <div class="card-head">
//             <h3><i class="fa-solid fa-user-plus"></i> Recent Customers</h3>
//             <button type="button" class="open push" (click)="go('/customers')">
//               View all <i class="fa-solid fa-arrow-right"></i>
//             </button>
//           </div>
//           <div>
//             <button
//               type="button"
//               class="cust"
//               *ngFor="let c of s.recentCustomers"
//               (click)="go('/customers')"
//             >
//               <span class="avatar">{{ initials(c.fullName) }}</span>
//               <span>
//                 <span class="nm">{{ c.fullName }}</span
//                 ><br /><span class="ct"
//                   ><i class="fa-solid fa-location-dot"></i>
//                   {{ c.city || '—' }}</span
//                 >
//               </span>
//               <span class="dt">{{ fmtDate(c.createdAt) }}</span>
//             </button>
//           </div>
//           <div class="none" *ngIf="!s.recentCustomers.length">
//             <i class="fa-solid fa-users"></i>
//             No customers yet.<br />
//             <button type="button" (click)="go('/customers')">
//               + Add customer
//             </button>
//           </div>
//         </div>
//       </div>
//     </ng-container>
//   `,
// })
// export class DashboardComponent implements OnInit, OnDestroy {
//   summary: DashboardSummary | null = null;
//   monthly: MonthlyTotals | null = null;
//   loading = true;
//   refreshing = false;
//   error = false;
//   lastUpdated: Date | null = null;
//   fmtMoney = fmtMoney;
//   fmtDate = fmtDate;
//   todayLabel = new Date().toLocaleDateString('en-GB', { weekday: 'long' });
//   todayFull = new Date().toLocaleDateString('en-GB', {
//     weekday: 'long',
//     day: 'numeric',
//     month: 'long',
//     year: 'numeric',
//   });
//   monthLabel = new Date().toLocaleDateString('en-GB', {
//     month: 'long',
//     year: 'numeric',
//   });
//   monthlyLabel = monthLabel(currentMonthKey());

//   kpis: Kpi[] = [];
//   /** share of this month's purchases that was paid (display only, capped at 100) */
//   payPct = 0;

//   filter: BillFilter = 'all';
//   query = '';
//   counts: Record<BillFilter, number> = { all: 0, paid: 0, partial: 0, due: 0 };
//   readonly filters: { key: BillFilter; label: string }[] = [
//     { key: 'all', label: 'All' },
//     { key: 'paid', label: 'Paid' },
//     { key: 'partial', label: 'Partial' },
//     { key: 'due', label: 'Due' },
//   ];

//   private subs: Subscription[] = [];

//   constructor(
//     private dashboardService: DashboardService,
//     private monthlyService: MonthlyRecordService,
//     public router: Router,
//   ) {}

//   ngOnInit(): void {
//     this.load(false);
//   }

//   ngOnDestroy(): void {
//     this.subs.forEach((s) => s.unsubscribe());
//   }

//   get greeting(): string {
//     const h = new Date().getHours();
//     return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
//   }

//   /** (re)loads both data sets; a refresh keeps the current numbers on screen until the new ones arrive */
//   private load(isRefresh: boolean): void {
//     this.subs.forEach((s) => s.unsubscribe());
//     this.subs = [];
//     this.error = false;
//     if (isRefresh) this.refreshing = true;
//     else this.loading = true;

//     this.subs.push(
//       this.monthlyService.list(currentMonthKey()).subscribe({
//         next: (res) => {
//           this.monthly = res.data?.totals || null;
//           this.updatePayPct();
//         },
//         error: () => {
//           this.monthly = null;
//           this.updatePayPct();
//         },
//       }),
//     );
//     this.subs.push(
//       this.dashboardService.getSummary().subscribe({
//         next: (res) => {
//           this.summary = res.data;
//           this.buildKpis(res.data);
//           this.countBills();
//           this.lastUpdated = new Date();
//           this.loading = false;
//           this.refreshing = false;
//         },
//         error: () => {
//           this.loading = false;
//           this.refreshing = false;
//           this.error = true;
//         },
//       }),
//     );
//   }

//   reload(): void {
//     if (this.loading || this.refreshing) return;
//     this.load(this.summary !== null);
//   }

//   go(path: string): void {
//     this.router.navigate([path]);
//   }

//   trackKpi(_: number, k: Kpi): string {
//     return k.label;
//   }

//   private buildKpis(s: DashboardSummary): void {
//     this.kpis = [
//       {
//         label: 'Total Customers',
//         value: String(s.totalCustomers),
//         sub: 'registered accounts',
//         icon: 'users',
//         tone: 'blue',
//         route: '/customers',
//         hint: 'Open customers',
//       },
//       {
//         label: 'Total Products',
//         value: String(s.totalProducts),
//         sub: 'active catalogue items',
//         icon: 'boxes-stacked',
//         tone: 'orange',
//         route: '/products',
//         hint: 'Open products & price',
//       },
//       {
//         label: 'Total Bills',
//         value: String(s.totalBills),
//         sub: 'invoices generated',
//         icon: 'file-invoice',
//         tone: 'blue',
//         route: '/billinghistory',
//         hint: 'Open billing history',
//       },
//       {
//         label: 'Total Sales',
//         value: fmtMoney(s.totalSales),
//         sub: 'lifetime grand totals',
//         icon: 'sack-dollar',
//         tone: 'green',
//         route: '/reports',
//         hint: 'Open reports',
//       },
//       {
//         label: 'Outstanding Balance',
//         value: fmtMoney(s.totalOutstanding),
//         sub: 'unpaid across all bills',
//         icon: 'hourglass-half',
//         tone: 'deep',
//         route: '/arrears',
//         hint: 'Open arrears',
//       },
//       {
//         label: "Today's Sales",
//         value: fmtMoney(s.todaySales),
//         sub: this.todayLabel,
//         icon: 'sun',
//         tone: 'blue',
//         route: '/daily-history',
//         hint: 'Open daily history',
//       },
//       {
//         label: 'Monthly Sales',
//         value: fmtMoney(s.monthlySales),
//         sub: this.monthLabel,
//         icon: 'calendar-check',
//         tone: 'orange',
//         route: '/monthly',
//         hint: 'Open monthly records',
//       },
//     ];
//   }

//   private updatePayPct(): void {
//     const m = this.monthly;
//     this.payPct =
//       m && m.purchases > 0
//         ? Math.max(
//             0,
//             Math.min(100, Math.round((m.paymentsReceived / m.purchases) * 100)),
//           )
//         : 0;
//   }

//   /* ---------------------------- recent bills ---------------------------- */
//   customerName(bill: any): string {
//     return bill.customerId?.fullName || '—';
//   }

//   /** same rule the dashboard always used: paid / partial / due */
//   statusOf(b: any): Exclude<BillFilter, 'all'> {
//     if (b.remainingBalance <= 0) return 'paid';
//     return b.receivedAmount > 0 ? 'partial' : 'due';
//   }

//   private countBills(): void {
//     const bills: any[] = this.summary?.recentBills || [];
//     const c: Record<BillFilter, number> = {
//       all: bills.length,
//       paid: 0,
//       partial: 0,
//       due: 0,
//     };
//     for (const b of bills) c[this.statusOf(b)]++;
//     this.counts = c;
//   }

//   setFilter(f: BillFilter): void {
//     this.filter = f;
//   }

//   clearFilters(): void {
//     this.filter = 'all';
//     this.query = '';
//   }

//   visibleBills(): any[] {
//     const q = this.query.trim().toLowerCase();
//     return ((this.summary?.recentBills as any[]) || []).filter(
//       (b) =>
//         (this.filter === 'all' || this.statusOf(b) === this.filter) &&
//         (!q ||
//           String(b.displayId || '')
//             .toLowerCase()
//             .includes(q) ||
//           this.customerName(b).toLowerCase().includes(q)),
//     );
//   }

//   initials(name: string): string {
//     const parts = String(name || '')
//       .trim()
//       .split(/\s+/)
//       .filter(Boolean);
//     return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || '?';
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
type Tone = 'blue' | 'orange' | 'green' | 'deep';
type SortKey = 'id' | 'customer' | 'date' | 'total';

/** one clickable summary card at the top of the dashboard */
interface Kpi {
  label: string;
  /** raw number (used for the count-up animation) */
  num: number;
  /** true = shown as money, false = shown as a plain count */
  money: boolean;
  sub: string;
  icon: string;
  tone: Tone;
  route: string;
  hint: string;
}

/**
 * Dashboard.
 *
 * Colour scheme: STS logo blue (#176acd) as the main colour, logo orange
 * (#fe6b0c) for actions and warnings, green only for "paid" (the one extra
 * colour). Every element uses a single colour: no gradients, no mixed-colour
 * parts. To retune, change the --brand-* variables on :host.
 */
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      :host {
        display: block;
        --brand-blue: #176acd;
        --brand-orange: #fe6b0c;
        --brand-orange-deep: #d95a00; /* orange text on white only (readability) */
        --ok: #1f9d6b;
        --ok-deep: #157a52;
        --t-ink: #12253f;
        --t-soft: #4d5f78;
        --t-faint: #7b8aa0;
        --t-line: #d8e2f0;
        --t-line-soft: #e8eef7;
        --t-paper: #f5f8fd;
        --t-paper2: #e9f0fa;
        --t-shadow:
          0 1px 3px rgba(11, 42, 85, 0.08), 0 8px 20px rgba(11, 42, 85, 0.06);
        --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
      }

      @keyframes rise {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      @keyframes pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.45;
        }
      }

      /* ---------- hero ---------- */
      .hero {
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        gap: 20px;
        flex-wrap: wrap;
        padding: 24px 28px;
        margin-bottom: 20px;
        border-radius: 14px;
        color: #fff;
        background: var(--brand-blue);
        box-shadow: 0 10px 28px rgba(23, 106, 205, 0.28);
        animation: rise 0.4s var(--ease) both;
      }
      .hero::before,
      .hero::after {
        content: '';
        position: absolute;
        border-radius: 50%;
        background: #fff;
        opacity: 0.07;
        pointer-events: none;
      }
      .hero::before {
        width: 220px;
        height: 220px;
        right: -50px;
        top: -90px;
      }
      .hero::after {
        width: 140px;
        height: 140px;
        right: 120px;
        bottom: -80px;
      }
      .hero > * {
        position: relative;
        z-index: 1;
      }
      .hero .eyebrow {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.85);
      }
      .hero h2 {
        margin: 4px 0 2px;
        font-size: 27px;
        color: #fff;
      }
      .hero p {
        margin: 0;
        font-size: 13.5px;
        color: rgba(255, 255, 255, 0.8);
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
        padding: 9px 15px;
        border-radius: 9px;
        font-size: 13px;
        font-weight: 600;
        color: #fff;
        background: rgba(255, 255, 255, 0.14);
        border: 1px solid rgba(255, 255, 255, 0.32);
        transition:
          background 0.15s ease,
          transform 0.15s ease,
          box-shadow 0.15s ease;
      }
      .hbtn:hover {
        background: rgba(255, 255, 255, 0.26);
        transform: translateY(-2px);
        box-shadow: 0 6px 14px rgba(0, 0, 0, 0.18);
      }
      .hbtn:active {
        transform: translateY(0);
      }
      .hbtn:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 2px;
      }
      .hbtn.primary {
        background: var(--brand-orange);
        border-color: var(--brand-orange);
      }
      .hbtn.primary:hover {
        filter: brightness(0.93);
      }
      .hbtn.icon {
        padding: 9px 11px;
      }
      .hbtn[disabled] {
        opacity: 0.6;
        cursor: progress;
        transform: none;
      }
      .updated {
        width: 100%;
        font-size: 11.5px;
        color: rgba(255, 255, 255, 0.7);
        text-align: right;
        margin-top: -6px;
      }
      .logo-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--brand-orange);
        margin-right: 7px;
        vertical-align: middle;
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
        padding: 16px 18px 14px 22px;
        background: var(--white);
        border: 1px solid var(--t-line);
        border-radius: 12px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
        animation: rise 0.45s var(--ease) both;
        transition:
          transform 0.2s var(--ease),
          box-shadow 0.2s ease,
          border-color 0.2s ease;
      }
      .stat:nth-child(2) {
        animation-delay: 0.04s;
      }
      .stat:nth-child(3) {
        animation-delay: 0.08s;
      }
      .stat:nth-child(4) {
        animation-delay: 0.12s;
      }
      .stat:nth-child(5) {
        animation-delay: 0.16s;
      }
      .stat:nth-child(6) {
        animation-delay: 0.2s;
      }
      .stat:nth-child(7) {
        animation-delay: 0.24s;
      }
      .stat::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 5px;
        background: var(--tone);
        transition: width 0.2s ease;
      }
      .stat:hover {
        transform: translateY(-4px);
        border-color: var(--tone);
        box-shadow: 0 14px 28px rgba(11, 42, 85, 0.16);
      }
      .stat:hover::before {
        width: 8px;
      }
      .stat:active {
        transform: translateY(-1px);
      }
      .stat:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
      }
      .stat.blue {
        --tone: var(--brand-blue);
        --tone-bg: rgba(23, 106, 205, 0.1);
      }
      .stat.orange {
        --tone: var(--brand-orange);
        --tone-bg: rgba(254, 107, 12, 0.12);
      }
      .stat.green {
        --tone: var(--ok);
        --tone-bg: rgba(31, 157, 107, 0.12);
      }
      .stat.deep {
        --tone: var(--brand-orange);
        --tone-bg: rgba(254, 107, 12, 0.12);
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
        color: var(--t-soft);
      }
      .stat .ico {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        display: grid;
        place-items: center;
        background: var(--tone-bg);
        color: var(--tone);
        font-size: 15px;
        transition:
          background 0.2s ease,
          color 0.2s ease,
          transform 0.25s var(--ease);
      }
      .stat:hover .ico {
        background: var(--tone);
        color: #fff;
        transform: rotate(-8deg) scale(1.08);
      }
      .stat .val {
        font-family: var(--font-mono);
        font-size: 25px;
        font-weight: 700;
        color: var(--t-ink);
        line-height: 1.2;
        margin-top: 6px;
        font-variant-numeric: tabular-nums;
      }
      .stat .sub {
        font-size: 12px;
        color: var(--t-faint);
      }
      .stat .go {
        position: absolute;
        right: 14px;
        bottom: 12px;
        font-size: 11px;
        font-weight: 700;
        color: var(--tone);
        opacity: 0;
        transform: translateX(-6px);
        transition: all 0.2s ease;
      }
      .stat:hover .go,
      .stat:focus-visible .go {
        opacity: 1;
        transform: none;
      }

      /* ---------- cards ---------- */
      .card {
        background: var(--white);
        border: 1px solid var(--t-line);
        border-radius: 12px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
        margin-bottom: 20px;
        animation: rise 0.5s var(--ease) both;
      }
      .card-head {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 20px;
        border-bottom: 1px solid var(--t-line-soft);
        background: var(--t-paper);
        flex-wrap: wrap;
      }
      .card-head h3 {
        margin: 0;
        font-size: 16px;
        display: flex;
        align-items: center;
        gap: 9px;
        color: var(--t-ink);
      }
      .card-head h3 i {
        color: var(--brand-blue);
      }
      .card-head .push {
        margin-left: auto;
      }
      .open {
        all: unset;
        cursor: pointer;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--brand-blue);
        transition: color 0.15s ease;
      }
      .open i {
        transition: transform 0.18s ease;
      }
      .open:hover {
        color: var(--brand-orange-deep);
      }
      .open:hover i.fa-arrow-right {
        transform: translateX(3px);
      }
      .open:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 3px;
        border-radius: 3px;
      }
      .toggle {
        all: unset;
        cursor: pointer;
        width: 30px;
        height: 30px;
        display: grid;
        place-items: center;
        border-radius: 8px;
        color: var(--brand-blue);
        font-size: 13px;
        transition:
          background 0.15s ease,
          color 0.15s ease;
      }
      .toggle:hover {
        background: var(--brand-blue);
        color: #fff;
      }
      .toggle:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
      }
      .toggle i {
        transition: transform 0.25s var(--ease);
      }
      .toggle.closed i {
        transform: rotate(-90deg);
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
        border-radius: 10px;
        border: 1px solid var(--t-line-soft);
        background: var(--t-paper);
        border-left: 4px solid var(--tone);
        transition:
          transform 0.18s ease,
          box-shadow 0.18s ease,
          background 0.18s ease;
      }
      .tile:hover {
        transform: translateY(-2px);
        background: var(--white);
        box-shadow: 0 8px 18px rgba(11, 42, 85, 0.1);
      }
      .tile.blue {
        --tone: var(--brand-blue);
      }
      .tile.orange {
        --tone: var(--brand-orange);
      }
      .tile.green {
        --tone: var(--ok);
      }
      .tile.deep {
        --tone: var(--brand-orange);
      }
      .tile small {
        display: block;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--t-soft);
      }
      .tile b {
        display: block;
        font-family: var(--font-mono);
        font-size: 20px;
        margin: 2px 0;
        color: var(--t-ink);
      }
      .tile span {
        font-size: 11.5px;
        color: var(--t-faint);
      }
      .cmp {
        margin-top: 18px;
      }
      .cmp .row {
        display: flex;
        justify-content: space-between;
        font-size: 12.5px;
        margin-bottom: 6px;
        color: var(--t-soft);
      }
      .cmp .row b {
        font-family: var(--font-mono);
        color: var(--brand-blue);
      }
      .bar {
        height: 10px;
        border-radius: 99px;
        background: var(--t-paper2);
        overflow: hidden;
      }
      .bar > i {
        display: block;
        height: 100%;
        border-radius: 99px;
        background: var(--brand-blue);
        transition: width 0.8s var(--ease);
      }

      /* ---------- bill status mix ---------- */
      .mix {
        padding: 14px 20px 6px;
      }
      .mix-bar {
        display: flex;
        gap: 3px;
        height: 12px;
      }
      .mix-seg {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        height: 100%;
        min-width: 8px;
        border-radius: 99px;
        transition:
          transform 0.15s ease,
          filter 0.15s ease,
          opacity 0.15s ease;
      }
      .mix-seg.paid {
        background: var(--ok);
      }
      .mix-seg.partial {
        background: var(--brand-blue);
      }
      .mix-seg.due {
        background: var(--brand-orange);
      }
      .mix-seg:hover {
        transform: scaleY(1.45);
        filter: brightness(0.92);
      }
      .mix-seg:focus-visible {
        outline: 2px solid var(--t-ink);
        outline-offset: 2px;
      }
      .mix.dim .mix-seg:not(.on) {
        opacity: 0.35;
      }
      .legend {
        display: flex;
        gap: 16px;
        flex-wrap: wrap;
        margin-top: 8px;
        font-size: 11.5px;
        color: var(--t-soft);
      }
      .legend span::before {
        content: '';
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        margin-right: 6px;
        background: var(--c);
      }
      .legend .l-paid {
        --c: var(--ok);
      }
      .legend .l-partial {
        --c: var(--brand-blue);
      }
      .legend .l-due {
        --c: var(--brand-orange);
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
        color: var(--t-soft);
        background: var(--white);
        border: 1px solid var(--t-line);
        transition: all 0.15s ease;
      }
      .chip:hover {
        border-color: var(--brand-blue);
        color: var(--brand-blue);
        transform: translateY(-1px);
      }
      .chip:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
      }
      .chip.on {
        background: var(--brand-blue);
        color: #fff;
        border-color: var(--brand-blue);
        transform: none;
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
        color: var(--t-faint);
      }
      .search input {
        width: 100%;
        box-sizing: border-box;
        padding: 7px 10px 7px 30px;
        border: 1.5px solid var(--t-line);
        border-radius: 8px;
        background: var(--white);
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .search input:hover {
        border-color: var(--brand-blue);
      }
      .search input:focus {
        outline: none;
        border-color: var(--brand-blue);
        box-shadow: 0 0 0 3px rgba(23, 106, 205, 0.16);
      }

      /* ---------- tables / lists ---------- */
      thead th {
        background: var(--brand-blue);
        color: #fff;
        border-bottom: 0;
      }
      .th-btn {
        all: unset;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: inherit;
        font: inherit;
        letter-spacing: inherit;
        text-transform: inherit;
        transition: opacity 0.15s ease;
      }
      .th-btn:hover {
        opacity: 0.8;
      }
      .th-btn:focus-visible {
        outline: 2px solid #fff;
        outline-offset: 3px;
        border-radius: 3px;
      }
      .th-btn i {
        font-size: 10px;
        opacity: 0.6;
      }
      .th-btn i.on {
        opacity: 1;
      }
      tbody tr.clickable {
        cursor: pointer;
        transition: background 0.12s ease;
      }
      tbody tr.clickable td:first-child {
        transition: box-shadow 0.12s ease;
      }
      tbody tr.clickable:hover {
        background: var(--t-paper2);
      }
      tbody tr.clickable:hover td:first-child {
        box-shadow: inset 3px 0 0 var(--brand-orange);
      }
      tbody tr.clickable:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: -2px;
      }
      .foot {
        padding: 10px 20px;
        font-size: 12px;
        color: var(--t-faint);
        border-top: 1px solid var(--t-line-soft);
        background: var(--t-paper);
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
        border-bottom: 1px solid var(--t-line-soft);
        transition:
          background 0.12s ease,
          padding-left 0.18s ease;
      }
      .cust:hover {
        background: var(--t-paper2);
        padding-left: 26px;
      }
      .cust:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: -2px;
      }
      .cust:last-child {
        border-bottom: none;
      }
      .avatar {
        width: 38px;
        height: 38px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        font-size: 12.5px;
        font-weight: 700;
        color: #fff;
        background: var(--brand-blue);
        transition: transform 0.2s var(--ease);
      }
      .cust:hover .avatar {
        transform: scale(1.1);
      }
      .cust .nm {
        font-weight: 600;
        font-size: 14px;
        color: var(--t-ink);
      }
      .cust .ct {
        font-size: 12px;
        color: var(--t-faint);
      }
      .cust .dt {
        margin-left: auto;
        font-size: 12px;
        color: var(--t-soft);
        white-space: nowrap;
      }
      .none {
        padding: 28px 20px;
        text-align: center;
        color: var(--t-faint);
        font-size: 13.5px;
      }
      .none i {
        display: block;
        font-size: 26px;
        margin-bottom: 8px;
        color: var(--brand-blue);
        opacity: 0.55;
      }
      .none button {
        all: unset;
        cursor: pointer;
        margin-top: 8px;
        font-weight: 700;
        color: var(--brand-orange-deep);
        text-decoration: underline;
      }

      /* ---------- loading / error (no gradients) ---------- */
      .skel {
        border-radius: 12px;
        background: var(--t-paper2);
        animation: pulse 1.3s ease-in-out infinite;
      }
      .err {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 18px 20px;
        border-radius: 12px;
        border: 1px solid rgba(254, 107, 12, 0.4);
        background: rgba(254, 107, 12, 0.07);
        color: var(--brand-orange-deep);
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
        border: 1px solid var(--brand-orange);
        background: var(--white);
        color: var(--brand-orange-deep);
        font-weight: 700;
        transition:
          background 0.15s ease,
          color 0.15s ease;
      }
      .err button:hover {
        background: var(--brand-orange);
        color: #fff;
      }

      /* status badges in the logo palette */
      .badge {
        display: inline-block;
        padding: 3px 10px;
        border-radius: 99px;
        font-size: 11.5px;
        font-weight: 700;
      }
      .badge-paid {
        background: rgba(31, 157, 107, 0.14);
        color: var(--ok-deep);
      }
      .badge-partial {
        background: rgba(23, 106, 205, 0.13);
        color: var(--brand-blue);
      }
      .badge-due {
        background: rgba(254, 107, 12, 0.16);
        color: var(--brand-orange-deep);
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
      @media (prefers-reduced-motion: reduce) {
        .hero,
        .stat,
        .card,
        .skel,
        .bar > i {
          animation: none !important;
          transition: none !important;
        }
        .stat:hover,
        .tile:hover,
        .hbtn:hover,
        .mix-seg:hover {
          transform: none;
        }
      }
    `,
  ],
  template: `
    <!-- ============ HERO ============ -->
    <section class="hero">
      <div>
        <span class="eyebrow"
          ><span class="logo-dot"></span>{{ todayFull }}</span
        >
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
          *ngFor="let k of kpis; let i = index; trackBy: trackKpi"
          [ngClass]="k.tone"
          [title]="k.hint"
          (click)="go(k.route)"
        >
          <span class="top">
            <span class="lbl">{{ k.label }}</span>
            <span class="ico"><i [class]="'fa-solid fa-' + k.icon"></i></span>
          </span>
          <span class="val">{{ kpiShown[i] }}</span>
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
          <button
            type="button"
            class="toggle"
            [class.closed]="!monthlyOpen"
            [attr.aria-expanded]="monthlyOpen"
            [title]="monthlyOpen ? 'Collapse' : 'Expand'"
            aria-label="Collapse or expand monthly records"
            (click)="monthlyOpen = !monthlyOpen"
          >
            <i class="fa-solid fa-chevron-down"></i>
          </button>
        </div>
        <div class="card-body" *ngIf="monthlyOpen">
          <div class="tiles">
            <div class="tile blue">
              <small>Customers</small><b>{{ m.customers }}</b
              ><span>records this month</span>
            </div>
            <div class="tile orange">
              <small>Purchases</small><b>{{ fmtMoney(m.purchases) }}</b
              ><span>goods bought</span>
            </div>
            <div class="tile green">
              <small>Payments Received</small
              ><b>{{ fmtMoney(m.paymentsReceived) }}</b
              ><span>sent by customers</span>
            </div>
            <div class="tile deep">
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

          <!-- status mix: click a segment to filter -->
          <div
            class="mix"
            *ngIf="s.recentBills.length"
            [class.dim]="filter !== 'all'"
          >
            <div class="mix-bar">
              <button
                type="button"
                class="mix-seg paid"
                *ngIf="counts.paid"
                [class.on]="filter === 'paid'"
                [style.flex]="counts.paid"
                [title]="'Paid: ' + counts.paid"
                aria-label="Show paid bills"
                (click)="toggleFilter('paid')"
              ></button>
              <button
                type="button"
                class="mix-seg partial"
                *ngIf="counts.partial"
                [class.on]="filter === 'partial'"
                [style.flex]="counts.partial"
                [title]="'Partial: ' + counts.partial"
                aria-label="Show partially paid bills"
                (click)="toggleFilter('partial')"
              ></button>
              <button
                type="button"
                class="mix-seg due"
                *ngIf="counts.due"
                [class.on]="filter === 'due'"
                [style.flex]="counts.due"
                [title]="'Due: ' + counts.due"
                aria-label="Show unpaid bills"
                (click)="toggleFilter('due')"
              ></button>
            </div>
            <div class="legend">
              <span class="l-paid">Paid {{ counts.paid }}</span>
              <span class="l-partial">Partial {{ counts.partial }}</span>
              <span class="l-due">Due {{ counts.due }}</span>
            </div>
          </div>

          <div
            class="card-head"
            style="background:var(--white)"
            *ngIf="s.recentBills.length"
          >
            <div class="chips" role="group" aria-label="Filter bills by status">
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
                  <th>
                    <button type="button" class="th-btn" (click)="sortBy('id')">
                      Bill #
                      <i
                        class="fa-solid"
                        [ngClass]="sortIcon('id')"
                        [class.on]="sortKey === 'id'"
                      ></i>
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      class="th-btn"
                      (click)="sortBy('customer')"
                    >
                      Customer
                      <i
                        class="fa-solid"
                        [ngClass]="sortIcon('customer')"
                        [class.on]="sortKey === 'customer'"
                      ></i>
                    </button>
                  </th>
                  <th>
                    <button
                      type="button"
                      class="th-btn"
                      (click)="sortBy('date')"
                    >
                      Date
                      <i
                        class="fa-solid"
                        [ngClass]="sortIcon('date')"
                        [class.on]="sortKey === 'date'"
                      ></i>
                    </button>
                  </th>
                  <th class="right">
                    <button
                      type="button"
                      class="th-btn"
                      (click)="sortBy('total')"
                    >
                      Grand Total
                      <i
                        class="fa-solid"
                        [ngClass]="sortIcon('total')"
                        [class.on]="sortKey === 'total'"
                      ></i>
                    </button>
                  </th>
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
  /** the numbers currently shown on the KPI cards (they count up on load) */
  kpiShown: string[] = [];
  private raf = 0;
  /** share of this month's purchases that was paid (display only, capped at 100) */
  payPct = 0;
  monthlyOpen = true;

  filter: BillFilter = 'all';
  query = '';
  sortKey: SortKey | null = null;
  sortDir: 'asc' | 'desc' = 'asc';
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
    cancelAnimationFrame(this.raf);
  }

  get greeting(): string {
    const h = new Date().getHours();

    if (h < 12) {
      return 'Good Morning';
    }

    if (h < 17) {
      return 'Good Afternoon';
    }

    return 'Good Evening';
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
        num: Number(s.totalCustomers) || 0,
        money: false,
        sub: 'registered accounts',
        icon: 'users',
        tone: 'blue',
        route: '/customers',
        hint: 'Open customers',
      },
      {
        label: 'Total Products',
        num: Number(s.totalProducts) || 0,
        money: false,
        sub: 'active catalogue items',
        icon: 'boxes-stacked',
        tone: 'orange',
        route: '/products',
        hint: 'Open products & price',
      },
      {
        label: 'Total Bills',
        num: Number(s.totalBills) || 0,
        money: false,
        sub: 'invoices generated',
        icon: 'file-invoice',
        tone: 'blue',
        route: '/billinghistory',
        hint: 'Open billing history',
      },
      {
        label: 'Total Sales',
        num: Number(s.totalSales) || 0,
        money: true,
        sub: 'lifetime grand totals',
        icon: 'sack-dollar',
        tone: 'green',
        route: '/reports',
        hint: 'Open reports',
      },
      {
        label: 'Outstanding Balance',
        num: Number(s.totalOutstanding) || 0,
        money: true,
        sub: 'unpaid across all bills',
        icon: 'hourglass-half',
        tone: 'deep',
        route: '/arrears',
        hint: 'Open arrears',
      },
      {
        label: "Today's Sales",
        num: Number(s.todaySales) || 0,
        money: true,
        sub: this.todayLabel,
        icon: 'sun',
        tone: 'blue',
        route: '/daily-history',
        hint: 'Open daily history',
      },
      {
        label: 'Monthly Sales',
        num: Number(s.monthlySales) || 0,
        money: true,
        sub: this.monthLabel,
        icon: 'calendar-check',
        tone: 'orange',
        route: '/monthly',
        hint: 'Open monthly records',
      },
    ];
    this.animateKpis();
  }

  private formatKpi(k: Kpi, v: number): string {
    return k.money ? fmtMoney(v) : String(Math.round(v));
  }

  /** numbers count up from 0 when the dashboard opens (final values are always exact) */
  private animateKpis(): void {
    cancelAnimationFrame(this.raf);
    const finalValues = () => this.kpis.map((k) => this.formatKpi(k, k.num));
    const reduce =
      typeof window !== 'undefined' &&
      !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      this.kpiShown = finalValues();
      return;
    }
    const start = performance.now();
    const dur = 800;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      if (t < 1) {
        this.kpiShown = this.kpis.map((k) => this.formatKpi(k, k.num * eased));
        this.raf = requestAnimationFrame(step);
      } else {
        this.kpiShown = finalValues();
      }
    };
    this.kpiShown = this.kpis.map((k) => this.formatKpi(k, 0));
    this.raf = requestAnimationFrame(step);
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

  /** clicking the active status segment again clears the filter */
  toggleFilter(f: Exclude<BillFilter, 'all'>): void {
    this.filter = this.filter === f ? 'all' : f;
  }

  clearFilters(): void {
    this.filter = 'all';
    this.query = '';
  }

  /** click a column: ascending, then descending, then back to the original order */
  sortBy(key: SortKey): void {
    if (this.sortKey !== key) {
      this.sortKey = key;
      this.sortDir = 'asc';
    } else if (this.sortDir === 'asc') {
      this.sortDir = 'desc';
    } else {
      this.sortKey = null;
      this.sortDir = 'asc';
    }
  }

  sortIcon(key: SortKey): string {
    if (this.sortKey !== key) return 'fa-sort';
    return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }

  visibleBills(): any[] {
    const q = this.query.trim().toLowerCase();
    const list = ((this.summary?.recentBills as any[]) || []).filter(
      (b) =>
        (this.filter === 'all' || this.statusOf(b) === this.filter) &&
        (!q ||
          String(b.displayId || '')
            .toLowerCase()
            .includes(q) ||
          this.customerName(b).toLowerCase().includes(q)),
    );
    if (!this.sortKey) return list;

    const dir = this.sortDir === 'asc' ? 1 : -1;
    const value = (b: any): number | string => {
      switch (this.sortKey) {
        case 'id':
          return String(b.displayId || '');
        case 'customer':
          return this.customerName(b).toLowerCase();
        case 'date':
          return new Date(b.date).getTime() || 0;
        default:
          return Number(b.grandTotal) || 0;
      }
    };
    return [...list].sort((a, b) => {
      const x = value(a);
      const y = value(b);
      if (typeof x === 'number' && typeof y === 'number') return (x - y) * dir;
      return (
        String(x).localeCompare(String(y), undefined, { numeric: true }) * dir
      );
    });
  }

  initials(name: string): string {
    const parts = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || '?';
  }
}
