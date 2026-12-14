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
        /* STS logo colour scheme: blue + orange (+ green for "paid", the one extra colour) */
        --brand-blue: #0b63c9;
        --brand-blue-deep: #0a4fa3;
        --brand-blue-dark: #0b2a55;
        --brand-orange: #ff6a00;
        --brand-orange-deep: #e05a00;
        --brand-orange-light: #ff9a4d;
        --brand-cream: #f3e4d2;
        --ok: #1f9d6b;
        --t-ink: #12253f;
        --t-soft: #4d5f78;
        --t-faint: #7b8aa0;
        --t-line: #d8e2f0;
        --t-line-soft: #e8eef7;
        --t-paper: #f5f8fd;
        --t-paper2: #e9f0fa;
        --t-shadow:
          0 1px 3px rgba(11, 42, 85, 0.08), 0 8px 20px rgba(11, 42, 85, 0.06);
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
        background: var(--brand-blue-deep);
        box-shadow: var(--t-shadow);
      }
      .hero .eyebrow {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        color: rgba(255, 255, 255, 0.8);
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
        outline: 2px solid #fff;
        outline-offset: 2px;
      }
      .hbtn.primary {
        background: var(--brand-orange);
        border-color: var(--brand-orange);
      }
      .hbtn.primary:hover {
        background: var(--brand-orange-deep);
        border-color: var(--brand-orange-deep);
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
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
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
        box-shadow: 0 10px 24px rgba(11, 42, 85, 0.16);
      }
      .stat:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
      }
      .stat.blue {
        --tone: var(--brand-blue);
        --tone-bg: rgba(11, 99, 201, 0.1);
      }
      .stat.orange {
        --tone: var(--brand-orange);
        --tone-bg: rgba(255, 106, 0, 0.14);
      }
      .stat.green {
        --tone: var(--ok);
        --tone-bg: rgba(31, 157, 107, 0.12);
      }
      .stat.deep {
        --tone: var(--brand-orange-deep);
        --tone-bg: rgba(224, 90, 0, 0.12);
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
        color: var(--t-ink);
        line-height: 1.2;
        margin-top: 6px;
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
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
        margin-bottom: 20px;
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
      }
      .card-head h3 i {
        color: var(--brand-orange);
      }
      .card-head .push {
        margin-left: auto;
      }
      .open {
        all: unset;
        cursor: pointer;
        font-size: 12.5px;
        font-weight: 700;
        color: var(--brand-orange-deep);
      }
      .open:hover {
        text-decoration: underline;
      }
      .open:focus-visible {
        outline: 2px solid var(--brand-orange);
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
        border: 1px solid var(--t-line-soft);
        background: var(--t-paper);
        border-left: 4px solid var(--tone);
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
        --tone: var(--brand-orange-deep);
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
      }
      .tile span {
        font-size: 11.5px;
        color: var(--t-faint);
      }
      .cmp {
        margin-top: 16px;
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
        color: var(--t-ink);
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
        color: var(--t-soft);
        background: var(--white);
        border: 1px solid var(--t-line);
        transition: all 0.15s;
      }
      .chip:hover {
        border-color: var(--brand-blue);
        color: var(--t-ink);
      }
      .chip:focus-visible {
        outline: 2px solid var(--brand-orange);
        outline-offset: 2px;
      }
      .chip.on {
        background: var(--brand-blue-dark);
        color: #fff;
        border-color: var(--brand-blue-dark);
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
      }
      .search input:focus {
        outline: none;
        border-color: var(--brand-orange);
        box-shadow: 0 0 0 3px rgba(255, 106, 0, 0.18);
      }

      /* ---------- tables / lists ---------- */
      tbody tr.clickable {
        cursor: pointer;
        transition: background 0.12s;
      }
      tbody tr.clickable:hover {
        background: var(--t-paper);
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
        transition: background 0.12s;
      }
      .cust:hover {
        background: var(--t-paper);
      }
      .cust:focus-visible {
        outline: 2px solid var(--brand-orange);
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
        background: var(--brand-blue);
      }
      .cust .nm {
        font-weight: 600;
        font-size: 14px;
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
        opacity: 0.6;
      }
      .none button {
        all: unset;
        cursor: pointer;
        margin-top: 8px;
        font-weight: 700;
        color: var(--brand-orange-deep);
        text-decoration: underline;
      }

      /* ---------- loading / error ---------- */
      .skel {
        border-radius: 10px;
        background: linear-gradient(
          90deg,
          var(--t-paper2) 25%,
          var(--t-paper) 50%,
          var(--t-paper2) 75%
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
        border: 1px solid rgba(224, 90, 0, 0.35);
        background: rgba(224, 90, 0, 0.07);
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
        border: 1px solid var(--brand-orange-deep);
        background: var(--white);
        color: var(--brand-orange-deep);
        font-weight: 700;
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
        color: #157a52;
      }
      .badge-partial {
        background: rgba(11, 99, 201, 0.13);
        color: var(--brand-blue-deep);
      }
      .badge-due {
        background: rgba(255, 106, 0, 0.16);
        color: var(--brand-orange-deep);
      }
      thead th {
        background: var(--t-paper);
        color: var(--t-soft);
      }
      .hero .logo-dot {
        display: inline-block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #fff;
        margin-right: 7px;
        vertical-align: middle;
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
        tone: 'blue',
        route: '/customers',
        hint: 'Open customers',
      },
      {
        label: 'Total Products',
        value: String(s.totalProducts),
        sub: 'active catalogue items',
        icon: 'boxes-stacked',
        tone: 'orange',
        route: '/products',
        hint: 'Open products & price',
      },
      {
        label: 'Total Bills',
        value: String(s.totalBills),
        sub: 'invoices generated',
        icon: 'file-invoice',
        tone: 'blue',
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
        tone: 'deep',
        route: '/arrears',
        hint: 'Open arrears',
      },
      {
        label: "Today's Sales",
        value: fmtMoney(s.todaySales),
        sub: this.todayLabel,
        icon: 'sun',
        tone: 'blue',
        route: '/daily-history',
        hint: 'Open daily history',
      },
      {
        label: 'Monthly Sales',
        value: fmtMoney(s.monthlySales),
        sub: this.monthLabel,
        icon: 'calendar-check',
        tone: 'orange',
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
