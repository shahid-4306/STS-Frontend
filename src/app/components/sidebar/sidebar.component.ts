// // import { Component } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { RouterLink, RouterLinkActive } from '@angular/router';
// // import { AuthService } from '../../services/auth.service';
// // import { LayoutService } from '../../services/layout.service';

// // @Component({
// //   selector: 'app-sidebar',
// //   standalone: true,
// //   imports: [CommonModule, RouterLink, RouterLinkActive],
// //   styles: [
// //     `
// //       .sidebar-backdrop {
// //         display: none;
// //       }
// //       .sidebar {
// //         width: 230px;
// //         flex-shrink: 0;
// //         background: var(--navy);
// //         color: var(--paper);
// //         display: flex;
// //         flex-direction: column;
// //         position: sticky;
// //         top: 0;
// //         height: 100vh;
// //       }
// //       .sidebar-brand {
// //         padding: 22px 20px 18px;
// //         display: flex;
// //         align-items: center;
// //         gap: 10px;
// //         border-bottom: 1px solid rgba(255, 255, 255, 0.08);
// //       }
// //       .sidebar-brand .mark {
// //         width: 32px;
// //         height: 32px;
// //         border: 2px solid var(--amber-2);
// //         border-radius: 50%;
// //         display: flex;
// //         align-items: center;
// //         justify-content: center;
// //         font-family: var(--font-display);
// //         font-weight: 700;
// //         color: var(--amber-2);
// //         font-size: 14px;
// //         flex-shrink: 0;
// //       }
// //       .sidebar-brand .name {
// //         font-family: var(--font-display);
// //         font-weight: 700;
// //         font-size: 16.5px;
// //         line-height: 1.2;
// //       }
// //       .sidebar-brand .sub {
// //         font-size: 10px;
// //         color: #8890a6;
// //         text-transform: uppercase;
// //         letter-spacing: 0.6px;
// //       }
// //       .sidebar-close {
// //         display: none;
// //         margin-left: auto;
// //         background: none;
// //         border: none;
// //         color: var(--paper);
// //         font-size: 18px;
// //         cursor: pointer;
// //         padding: 4px;
// //       }
// //       .nav-group {
// //         padding: 14px 10px;
// //         overflow-y: auto;
// //         flex: 1;
// //       }
// //       .nav-label {
// //         font-size: 10px;
// //         text-transform: uppercase;
// //         letter-spacing: 0.8px;
// //         color: #6c7590;
// //         padding: 10px 10px 6px;
// //       }
// //       .nav-item {
// //         display: flex;
// //         align-items: center;
// //         gap: 10px;
// //         padding: 9px 12px;
// //         border-radius: var(--radius);
// //         color: #c7cbda;
// //         font-size: 13.5px;
// //         font-weight: 500;
// //         cursor: pointer;
// //         transition:
// //           background 0.12s,
// //           color 0.12s;
// //         position: relative;
// //       }
// //       .nav-item .ic {
// //         width: 16px;
// //         text-align: center;
// //         font-size: 14px;
// //         flex-shrink: 0;
// //       }
// //       .nav-item:hover {
// //         background: rgba(255, 255, 255, 0.05);
// //         color: var(--paper);
// //       }
// //       .nav-item.active {
// //         background: rgba(193, 131, 43, 0.16);
// //         color: var(--amber-2);
// //       }
// //       .nav-item.active::before {
// //         content: '';
// //         position: absolute;
// //         left: -10px;
// //         top: 6px;
// //         bottom: 6px;
// //         width: 3px;
// //         background: var(--amber-2);
// //         border-radius: 0 3px 3px 0;
// //       }
// //       .sidebar-foot {
// //         margin-top: auto;
// //         padding: 14px 16px;
// //         border-top: 1px solid rgba(255, 255, 255, 0.08);
// //         font-size: 11.5px;
// //         color: #7c84a0;
// //       }
// //       .sidebar-foot .who {
// //         color: var(--paper);
// //         font-weight: 600;
// //         font-size: 12.5px;
// //       }
// //       .sidebar-foot .logout {
// //         margin-top: 8px;
// //         color: var(--amber-2);
// //         cursor: pointer;
// //         font-weight: 600;
// //         font-size: 12px;
// //         display: inline-flex;
// //         align-items: center;
// //         gap: 5px;
// //       }
// //       .sidebar-foot .logout:hover {
// //         text-decoration: underline;
// //       }

// //       /* ---- Mobile / tablet: off-canvas sidebar ---- */
// //       @media (max-width: 900px) {
// //         .sidebar-backdrop {
// //           display: block;
// //           position: fixed;
// //           inset: 0;
// //           background: rgba(15, 18, 30, 0.45);
// //           z-index: 40;
// //           opacity: 0;
// //           pointer-events: none;
// //           transition: opacity 0.18s ease;
// //         }
// //         .sidebar-backdrop.open {
// //           opacity: 1;
// //           pointer-events: auto;
// //         }
// //         .sidebar {
// //           position: fixed;
// //           left: 0;
// //           top: 0;
// //           z-index: 41;
// //           transform: translateX(-100%);
// //           transition: transform 0.2s ease;
// //           box-shadow: 2px 0 18px rgba(0, 0, 0, 0.25);
// //         }
// //         .sidebar.open {
// //           transform: translateX(0);
// //         }
// //         .sidebar-close {
// //           display: block;
// //         }
// //       }
// //     `,
// //   ],
// //   template: `
// //     <div
// //       class="sidebar-backdrop"
// //       [class.open]="layout.sidebarOpen$ | async"
// //       (click)="layout.closeSidebar()"
// //     ></div>
// //     <aside class="sidebar" [class.open]="layout.sidebarOpen$ | async">
// //       <div class="sidebar-brand">
// //         <div class="mark">STS</div>
// //         <div>
// //           <div class="name">Tanveer</div>
// //           <div class="sub">Factory Ledger</div>
// //         </div>
// //         <button
// //           class="sidebar-close"
// //           (click)="layout.closeSidebar()"
// //           aria-label="Close menu"
// //         >
// //           <i class="fa-solid fa-xmark"></i>
// //         </button>
// //       </div>
// //       <nav class="nav-group" (click)="layout.closeSidebar()">
// //         <div class="nav-label">Overview</div>
// //         <div class="nav-item" routerLink="/dashboard" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-gauge-high"></i></span
// //           >Dashboard
// //         </div>
// //         <div class="nav-label">Records</div>
// //         <div class="nav-item" routerLink="/customers" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-users"></i></span>Customers
// //         </div>
// //         <div class="nav-item" routerLink="/products" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-box"></i></span>Products &amp;
// //           Price
// //         </div>
// //         <div class="nav-label">Billing</div>
// //         <div class="nav-item" routerLink="/newbill" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-file-pen"></i></span>Create
// //           Bill
// //         </div>
// //         <div class="nav-item" routerLink="/advances" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-circle-plus"></i></span>Advance
// //           Payments
// //         </div>
// //         <div class="nav-item" routerLink="/arrears" routerLinkActive="active">
// //           <span class="ic"
// //             ><i class="fa-solid fa-triangle-exclamation"></i></span
// //           >Arrears
// //         </div>
// //         <div class="nav-label">History</div>
// //         <div class="nav-item" routerLink="/payments" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-clock-rotate-left"></i></span
// //           >Payment History
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/billinghistory"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-file-invoice"></i></span
// //           >Billing History
// //         </div>
// //         <div class="nav-item" routerLink="/monthly" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-calendar-days"></i></span
// //           >Monthly Records
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/daily-history"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-calendar-day"></i></span>Daily
// //           History
// //         </div>
// //         <div class="nav-label">Insights</div>
// //         <div class="nav-item" routerLink="/reports" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-chart-column"></i></span
// //           >Reports
// //         </div>
// //         <div class="nav-label">Purchase</div>
// //         <div class="nav-item" routerLink="/suppliers" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-truck-field"></i></span
// //           >Suppliers
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/purchase-accounts"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-right-left"></i></span>Account
// //           Transactions
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/purchase-entry"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-cart-plus"></i></span>Purchase
// //           Entry
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/purchase-daily"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-calendar-day"></i></span>Daily
// //           Purchases
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/purchase-history"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-file-invoice-dollar"></i></span
// //           >Purchase Billing History
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/purchase-payments"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-money-check-dollar"></i></span
// //           >Purchase Payments
// //         </div>
// //         <div
// //           class="nav-item"
// //           routerLink="/purchase-reports"
// //           routerLinkActive="active"
// //         >
// //           <span class="ic"><i class="fa-solid fa-chart-pie"></i></span>Purchase
// //           Reports
// //         </div>
// //       </nav>
// //       <div class="sidebar-foot">
// //         <div class="who">Administrator</div>
// //         <div>{{ auth.currentAdmin()?.email }}</div>
// //         <div class="logout" (click)="auth.logout()">
// //           Log out<i class="fa-solid fa-arrow-right-from-bracket"></i>
// //         </div>
// //       </div>
// //     </aside>
// //   `,
// // })
// // export class SidebarComponent {
// //   constructor(
// //     public auth: AuthService,
// //     public layout: LayoutService,
// //   ) {}
// // }
// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterLink, RouterLinkActive } from '@angular/router';
// import { AuthService } from '../../services/auth.service';
// import { LayoutService } from '../../services/layout.service';

// /**
//  * Left navigation with the company logo at the top.
//  *
//  * Colour scheme: STS logo blue as the main colour on a white sidebar, logo
//  * orange only on the Log out link. Every element uses a single colour (no
//  * gradients, no mixed-colour parts). Change the --sb-* variables on :host to
//  * match the exact logo colours.
//  */
// @Component({
//   selector: 'app-sidebar',
//   standalone: true,
//   imports: [CommonModule, RouterLink, RouterLinkActive],
//   styles: [
//     `
//       :host {
//         --sb-blue: #1f4e9c;
//         --sb-blue-dark: #173b78;
//         --sb-blue-soft: #e8eef8;
//         --sb-orange-ink: #b8600a;
//         --sb-text: #1b2433;
//         --sb-nav: #3b4658;
//         --sb-muted: #6b7686;
//         --sb-line: #e3e7ee;
//         --sb-surface: #f4f6f9;
//       }

//       .sidebar-backdrop {
//         display: none;
//       }
//       .sidebar {
//         width: 230px;
//         flex-shrink: 0;
//         background: #fff;
//         color: var(--sb-nav);
//         display: flex;
//         flex-direction: column;
//         position: sticky;
//         top: 0;
//         height: 100vh;
//         border-right: 1px solid var(--sb-line);
//         box-shadow: 2px 0 12px rgba(23, 59, 120, 0.05);
//       }

//       /* ---------- Brand / logo ---------- */
//       .sidebar-brand {
//         padding: 18px 16px 16px;
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         background: #fff;
//         border-bottom: 1px solid var(--sb-line);
//       }
//       .sidebar-brand .logo {
//         width: 46px;
//         height: 46px;
//         flex-shrink: 0;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         padding: 3px;
//         background: #fff;
//         border: 1px solid var(--sb-line);
//         border-radius: 12px;
//       }
//       .sidebar-brand .logo img {
//         max-width: 100%;
//         max-height: 100%;
//         object-fit: contain;
//         display: block;
//       }
//       /* fallback shown only when the logo image cannot be loaded */
//       .sidebar-brand .mark {
//         width: 46px;
//         height: 46px;
//         flex-shrink: 0;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         font-family: var(--font-display);
//         font-weight: 700;
//         font-size: 14px;
//         letter-spacing: 0.5px;
//         color: #fff;
//         background: var(--sb-blue);
//         border-radius: 12px;
//       }
//       .sidebar-brand .name {
//         font-family: var(--font-display);
//         font-weight: 700;
//         font-size: 16.5px;
//         line-height: 1.2;
//         color: var(--sb-text);
//       }
//       .sidebar-brand .sub {
//         margin-top: 2px;
//         font-size: 10px;
//         font-weight: 600;
//         color: var(--sb-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.6px;
//       }
//       .sidebar-close {
//         display: none;
//         margin-left: auto;
//         padding: 6px 8px;
//         font-size: 18px;
//         color: var(--sb-muted);
//         background: none;
//         border: none;
//         border-radius: 8px;
//         cursor: pointer;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease;
//       }
//       .sidebar-close:hover {
//         color: var(--sb-blue);
//         background: var(--sb-blue-soft);
//       }

//       /* ---------- Navigation ---------- */
//       .nav-group {
//         padding: 12px 10px;
//         overflow-y: auto;
//         flex: 1;
//         scrollbar-width: thin;
//         scrollbar-color: var(--sb-line) transparent;
//       }
//       .nav-label {
//         padding: 12px 10px 6px;
//         font-size: 10px;
//         font-weight: 700;
//         text-transform: uppercase;
//         letter-spacing: 0.8px;
//         color: var(--sb-muted);
//       }
//       .nav-item {
//         display: flex;
//         align-items: center;
//         gap: 10px;
//         padding: 9px 12px;
//         margin-bottom: 2px;
//         border-radius: 10px;
//         color: var(--sb-nav);
//         font-size: 13.5px;
//         font-weight: 500;
//         cursor: pointer;
//         position: relative;
//         transition:
//           background 0.15s ease,
//           color 0.15s ease,
//           transform 0.15s ease;
//       }
//       .nav-item .ic {
//         width: 16px;
//         text-align: center;
//         font-size: 14px;
//         flex-shrink: 0;
//         color: var(--sb-muted);
//         transition: color 0.15s ease;
//       }
//       .nav-item:hover {
//         background: var(--sb-surface);
//         color: var(--sb-blue);
//         transform: translateX(2px);
//       }
//       .nav-item:hover .ic {
//         color: var(--sb-blue);
//       }
//       .nav-item.active {
//         background: var(--sb-blue-soft);
//         color: var(--sb-blue);
//         font-weight: 600;
//         transform: none;
//       }
//       .nav-item.active .ic {
//         color: var(--sb-blue);
//       }
//       .nav-item.active::before {
//         content: '';
//         position: absolute;
//         left: -10px;
//         top: 7px;
//         bottom: 7px;
//         width: 4px;
//         background: var(--sb-blue);
//         border-radius: 0 4px 4px 0;
//       }

//       /* ---------- Footer ---------- */
//       .sidebar-foot {
//         margin-top: auto;
//         padding: 14px 16px;
//         background: var(--sb-surface);
//         border-top: 1px solid var(--sb-line);
//         font-size: 11.5px;
//         color: var(--sb-muted);
//         overflow-wrap: anywhere;
//       }
//       .sidebar-foot .who {
//         color: var(--sb-text);
//         font-weight: 700;
//         font-size: 12.5px;
//       }
//       .sidebar-foot .logout {
//         margin-top: 10px;
//         padding: 6px 10px;
//         color: var(--sb-orange-ink);
//         font-weight: 600;
//         font-size: 12px;
//         cursor: pointer;
//         display: inline-flex;
//         align-items: center;
//         gap: 6px;
//         background: #fff;
//         border: 1px solid var(--sb-line);
//         border-radius: 8px;
//         transition:
//           background 0.15s ease,
//           border-color 0.15s ease;
//       }
//       .sidebar-foot .logout:hover {
//         background: #fdf0e1;
//         border-color: #f28c1b;
//       }

//       /* ---- Mobile / tablet: off-canvas sidebar ---- */
//       @media (max-width: 900px) {
//         .sidebar-backdrop {
//           display: block;
//           position: fixed;
//           inset: 0;
//           background: rgba(15, 23, 42, 0.5);
//           z-index: 40;
//           opacity: 0;
//           pointer-events: none;
//           transition: opacity 0.18s ease;
//         }
//         .sidebar-backdrop.open {
//           opacity: 1;
//           pointer-events: auto;
//         }
//         .sidebar {
//           position: fixed;
//           left: 0;
//           top: 0;
//           z-index: 41;
//           transform: translateX(-100%);
//           transition: transform 0.2s ease;
//           box-shadow: 2px 0 18px rgba(0, 0, 0, 0.25);
//         }
//         .sidebar.open {
//           transform: translateX(0);
//         }
//         .sidebar-close {
//           display: block;
//         }
//       }
//       @media (prefers-reduced-motion: reduce) {
//         .nav-item,
//         .sidebar,
//         .sidebar-backdrop {
//           transition: none;
//         }
//         .nav-item:hover {
//           transform: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div
//       class="sidebar-backdrop"
//       [class.open]="layout.sidebarOpen$ | async"
//       (click)="layout.closeSidebar()"
//     ></div>
//     <aside class="sidebar" [class.open]="layout.sidebarOpen$ | async">
//       <div class="sidebar-brand">
//         <div class="logo" *ngIf="!logoFailed">
//           <img [src]="logoSrc" alt="Company logo" (error)="logoFailed = true" />
//         </div>
//         <div class="mark" *ngIf="logoFailed">STS</div>
//         <div>
//           <div class="name">Tanveer</div>
//           <div class="sub">Factory Ledger</div>
//         </div>
//         <button
//           class="sidebar-close"
//           (click)="layout.closeSidebar()"
//           aria-label="Close menu"
//         >
//           <i class="fa-solid fa-xmark"></i>
//         </button>
//       </div>
//       <nav class="nav-group" (click)="layout.closeSidebar()">
//         <div class="nav-label">Overview</div>
//         <div class="nav-item" routerLink="/dashboard" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-gauge-high"></i></span
//           >Dashboard
//         </div>
//         <div class="nav-label">Records</div>
//         <div class="nav-item" routerLink="/customers" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-users"></i></span>Customers
//         </div>
//         <div class="nav-item" routerLink="/products" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-box"></i></span>Products &amp;
//           Price
//         </div>
//         <div class="nav-label">Billing</div>
//         <div class="nav-item" routerLink="/newbill" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-file-pen"></i></span>Create
//           Bill
//         </div>
//         <div class="nav-item" routerLink="/advances" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-circle-plus"></i></span>Advance
//           Payments
//         </div>
//         <div class="nav-item" routerLink="/arrears" routerLinkActive="active">
//           <span class="ic"
//             ><i class="fa-solid fa-triangle-exclamation"></i></span
//           >Arrears
//         </div>
//         <div class="nav-label">History</div>
//         <div class="nav-item" routerLink="/payments" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-clock-rotate-left"></i></span
//           >Payment History
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/billinghistory"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-file-invoice"></i></span
//           >Billing History
//         </div>
//         <div class="nav-item" routerLink="/monthly" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-calendar-days"></i></span
//           >Monthly Records
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/daily-history"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-calendar-day"></i></span>Daily
//           History
//         </div>
//         <div class="nav-label">Insights</div>
//         <div class="nav-item" routerLink="/reports" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-chart-column"></i></span
//           >Reports
//         </div>
//         <div class="nav-label">Purchase</div>
//         <div class="nav-item" routerLink="/suppliers" routerLinkActive="active">
//           <span class="ic"><i class="fa-solid fa-truck-field"></i></span
//           >Suppliers
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/purchase-accounts"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-right-left"></i></span>Account
//           Transactions
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/purchase-entry"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-cart-plus"></i></span>Purchase
//           Entry
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/purchase-daily"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-calendar-day"></i></span>Daily
//           Purchases
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/purchase-history"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-file-invoice-dollar"></i></span
//           >Purchase Billing History
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/purchase-payments"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-money-check-dollar"></i></span
//           >Purchase Payments
//         </div>
//         <div
//           class="nav-item"
//           routerLink="/purchase-reports"
//           routerLinkActive="active"
//         >
//           <span class="ic"><i class="fa-solid fa-chart-pie"></i></span>Purchase
//           Reports
//         </div>
//       </nav>
//       <div class="sidebar-foot">
//         <div class="who">Administrator</div>
//         <div>{{ auth.currentAdmin()?.email }}</div>
//         <div class="logout" (click)="auth.logout()">
//           Log out<i class="fa-solid fa-arrow-right-from-bracket"></i>
//         </div>
//       </div>
//     </aside>
//   `,
// })
// export class SidebarComponent {
//   /**
//    * Company logo shown at the top of the sidebar.
//    * Put the logo file in the project's assets folder and set its path here
//    * (e.g. 'assets/logo.png'). If the file cannot be loaded, the blue "STS"
//    * badge is shown instead, so the sidebar never breaks.
//    */
//   logoSrc = 'assets/logo.png';
//   logoFailed = false;

//   constructor(
//     public auth: AuthService,
//     public layout: LayoutService,
//   ) {}
// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LayoutService } from '../../services/layout.service';

/**
 * Left navigation with the company logo at the top.
 *
 * Colour scheme: deep STS logo blue as the sidebar colour, white for text and
 * the active item, logo orange only on the Log out button. Every element uses
 * a single colour (no gradients, no mixed-colour parts). Change the --sb-*
 * variables on :host to match the exact logo colours.
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  styles: [
    `
      :host {
        --sb-bg: #173b78;
        --sb-blue: #1f4e9c;
        --sb-blue-soft: #e8eef8;
        --sb-orange: #f28c1b;
        --sb-orange-dark: #d97706;
        --sb-text: #1b2433;
        --sb-muted: #6b7686;
        --sb-line: #e3e7ee;
      }

      .sidebar-backdrop {
        display: none;
      }
      .sidebar {
        width: 240px;
        flex-shrink: 0;
        background: var(--sb-bg);
        color: #fff;
        display: flex;
        flex-direction: column;
        position: sticky;
        top: 0;
        height: 100vh;
        box-shadow: 4px 0 24px rgba(15, 23, 42, 0.12);
      }

      /* ---------- Brand / logo ---------- */
      .sidebar-brand {
        padding: 9px 12px 10px;
        display: flex;
        align-items: center;
        gap: 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      }
      .sidebar-brand .logo,
      .sidebar-brand .mark {
        width: 48px;
        height: 48px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fff;
        border-radius: 14px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.22);
      }
      .sidebar-brand .logo {
        padding: 4px;
      }
      .sidebar-brand .logo img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
        display: block;
      }
      /* fallback shown only when the logo image cannot be loaded */
      .sidebar-brand .mark {
        font-family: var(--font-display);
        font-weight: 800;
        font-size: 14px;
        letter-spacing: 0.5px;
        color: var(--sb-blue);
      }
      .sidebar-brand .name {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 17px;
        line-height: 1.2;
        color: #fff;
      }
      .sidebar-brand .sub {
        margin-top: 3px;
        font-size: 10px;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.6);
        text-transform: uppercase;
        letter-spacing: 0.7px;
      }
      .sidebar-close {
        display: none;
        margin-left: auto;
        padding: 6px 8px;
        font-size: 18px;
        color: #fff;
        background: none;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .sidebar-close:hover {
        background: rgba(255, 255, 255, 0.12);
      }

      /* ---------- Navigation ---------- */
      .nav-group {
        padding: 10px 12px 14px;
        overflow-y: auto;
        flex: 1;
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.25) transparent;
      }
      .nav-group::-webkit-scrollbar {
        width: 6px;
      }
      .nav-group::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.25);
        border-radius: 6px;
      }
      .nav-label {
        padding: 16px 10px 6px;
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: rgba(255, 255, 255, 0.5);
      }
      .nav-item {
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 7px 10px;
        margin-bottom: 3px;
        border-radius: 12px;
        color: rgba(255, 255, 255, 0.85);
        font-size: 13.5px;
        font-weight: 500;
        cursor: pointer;
        position: relative;
        transition:
          background 0.15s ease,
          color 0.15s ease,
          transform 0.15s ease,
          box-shadow 0.15s ease;
      }
      .nav-item .ic {
        width: 30px;
        height: 30px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        color: #fff;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 9px;
        transition:
          background 0.15s ease,
          color 0.15s ease;
      }
      .nav-item:hover {
        background: rgba(255, 255, 255, 0.1);
        color: #fff;
        transform: translateX(3px);
      }
      .nav-item:hover .ic {
        background: rgba(255, 255, 255, 0.18);
      }
      .nav-item.active {
        background: #fff;
        color: var(--sb-bg);
        font-weight: 700;
        transform: none;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
      }
      .nav-item.active .ic {
        color: var(--sb-blue);
        background: var(--sb-blue-soft);
      }
      .nav-item.active::after {
        content: '';
        width: 6px;
        height: 6px;
        margin-left: auto;
        flex-shrink: 0;
        background: var(--sb-blue);
        border-radius: 50%;
      }

      /* ---------- Footer ---------- */
      .sidebar-foot {
        margin: 0 12px 14px;
        padding: 12px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 14px;
      }
      .sidebar-foot .who-row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }
      .sidebar-foot .avatar {
        width: 36px;
        height: 36px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: var(--sb-blue);
        background: #fff;
        border-radius: 50%;
      }
      .sidebar-foot .who-txt {
        min-width: 0;
      }
      .sidebar-foot .who {
        color: #fff;
        font-weight: 700;
        font-size: 13px;
      }
      .sidebar-foot .em {
        font-size: 11px;
        color: rgba(255, 255, 255, 0.65);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .sidebar-foot .logout {
        width: 100%;
        margin-top: 12px;
        padding: 9px 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        font-size: 12.5px;
        font-weight: 700;
        color: #fff;
        background: var(--sb-orange);
        border: 0;
        border-radius: 10px;
        cursor: pointer;
        transition:
          background 0.15s ease,
          transform 0.15s ease;
      }
      .sidebar-foot .logout:hover {
        background: var(--sb-orange-dark);
        transform: translateY(-1px);
      }

      /* ---- Mobile / tablet: off-canvas sidebar ---- */
      @media (max-width: 900px) {
        .sidebar-backdrop {
          display: block;
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.5);
          z-index: 40;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.18s ease;
        }
        .sidebar-backdrop.open {
          opacity: 1;
          pointer-events: auto;
        }
        .sidebar {
          position: fixed;
          left: 0;
          top: 0;
          z-index: 41;
          transform: translateX(-100%);
          transition: transform 0.2s ease;
          box-shadow: 2px 0 18px rgba(0, 0, 0, 0.25);
        }
        .sidebar.open {
          transform: translateX(0);
        }
        .sidebar-close {
          display: block;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .nav-item,
        .sidebar,
        .sidebar-backdrop,
        .sidebar-foot .logout {
          transition: none;
        }
        .nav-item:hover,
        .sidebar-foot .logout:hover {
          transform: none;
        }
      }
    `,
  ],
  template: `
    <div
      class="sidebar-backdrop"
      [class.open]="layout.sidebarOpen$ | async"
      (click)="layout.closeSidebar()"
    ></div>
    <aside class="sidebar" [class.open]="layout.sidebarOpen$ | async">
      <div class="sidebar-brand">
        <div class="logo" *ngIf="!logoFailed">
          <img [src]="logoSrc" alt="Company logo" (error)="logoFailed = true" />
        </div>
        <div class="mark" *ngIf="logoFailed">STS</div>
        <div>
          <div class="name">Tanveer</div>
          <div class="sub">Factory Ledger</div>
        </div>
        <button
          class="sidebar-close"
          (click)="layout.closeSidebar()"
          aria-label="Close menu"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
      <nav class="nav-group" (click)="layout.closeSidebar()">
        <div class="nav-label">Overview</div>
        <div class="nav-item" routerLink="/dashboard" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-gauge-high"></i></span
          >Dashboard
        </div>
        <div class="nav-label">Records</div>
        <div class="nav-item" routerLink="/customers" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-users"></i></span>Customers
        </div>
        <div class="nav-item" routerLink="/products" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-box"></i></span>Products &amp;
          Price
        </div>
        <div class="nav-label">Billing</div>
        <div class="nav-item" routerLink="/newbill" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-file-pen"></i></span>Create
          Bill
        </div>
        <div class="nav-item" routerLink="/advances" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-circle-plus"></i></span>Advance
          Payments
        </div>
        <div class="nav-item" routerLink="/arrears" routerLinkActive="active">
          <span class="ic"
            ><i class="fa-solid fa-triangle-exclamation"></i></span
          >Arrears
        </div>
        <div class="nav-label">History</div>
        <div class="nav-item" routerLink="/payments" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-clock-rotate-left"></i></span
          >Payment History
        </div>
        <div
          class="nav-item"
          routerLink="/billinghistory"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-file-invoice"></i></span
          >Billing History
        </div>
        <div class="nav-item" routerLink="/monthly" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-calendar-days"></i></span
          >Monthly Records
        </div>
        <div
          class="nav-item"
          routerLink="/daily-history"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-calendar-day"></i></span>Daily
          History
        </div>
        <div class="nav-label">Insights</div>
        <div class="nav-item" routerLink="/reports" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-chart-column"></i></span
          >Reports
        </div>
        <div class="nav-label">Purchase</div>
        <div class="nav-item" routerLink="/suppliers" routerLinkActive="active">
          <span class="ic"><i class="fa-solid fa-truck-field"></i></span
          >Suppliers
        </div>
        <div
          class="nav-item"
          routerLink="/purchase-accounts"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-right-left"></i></span>Account
          Transactions
        </div>
        <div
          class="nav-item"
          routerLink="/purchase-entry"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-cart-plus"></i></span>Purchase
          Entry
        </div>
        <div
          class="nav-item"
          routerLink="/purchase-daily"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-calendar-day"></i></span>Daily
          Purchases
        </div>
        <div
          class="nav-item"
          routerLink="/purchase-history"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-file-invoice-dollar"></i></span
          >Purchase Billing History
        </div>
        <div
          class="nav-item"
          routerLink="/purchase-payments"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-money-check-dollar"></i></span
          >Purchase Payments
        </div>
        <div
          class="nav-item"
          routerLink="/purchase-reports"
          routerLinkActive="active"
        >
          <span class="ic"><i class="fa-solid fa-chart-pie"></i></span>Purchase
          Reports
        </div>
      </nav>
      <div class="sidebar-foot">
        <div class="who-row">
          <div class="avatar"><i class="fa-solid fa-user"></i></div>
          <div class="who-txt">
            <div class="who">Administrator</div>
            <div class="em">{{ auth.currentAdmin()?.email }}</div>
          </div>
        </div>
        <button class="logout" (click)="auth.logout()">
          <i class="fa-solid fa-arrow-right-from-bracket"></i> Log out
        </button>
      </div>
    </aside>
  `,
})
export class SidebarComponent {
  /**
   * Company logo shown at the top of the sidebar.
   * Put the logo file in the project's assets folder and set its path here
   * (e.g. 'assets/logo.png'). If the file cannot be loaded, a white "STS"
   * badge is shown instead, so the sidebar never breaks.
   */
  logoSrc = 'assets/logo.png';
  logoFailed = false;

  constructor(
    public auth: AuthService,
    public layout: LayoutService,
  ) {}
}
