// // // // import { Component } from '@angular/core';
// // // // import { CommonModule } from '@angular/common';
// // // // import { RouterLink, RouterLinkActive } from '@angular/router';
// // // // import { AuthService } from '../../services/auth.service';
// // // // import { LayoutService } from '../../services/layout.service';

// // // // @Component({
// // // //   selector: 'app-sidebar',
// // // //   standalone: true,
// // // //   imports: [CommonModule, RouterLink, RouterLinkActive],
// // // //   styles: [
// // // //     `
// // // //       .sidebar-backdrop {
// // // //         display: none;
// // // //       }
// // // //       .sidebar {
// // // //         width: 230px;
// // // //         flex-shrink: 0;
// // // //         background: var(--navy);
// // // //         color: var(--paper);
// // // //         display: flex;
// // // //         flex-direction: column;
// // // //         position: sticky;
// // // //         top: 0;
// // // //         height: 100vh;
// // // //       }
// // // //       .sidebar-brand {
// // // //         padding: 22px 20px 18px;
// // // //         display: flex;
// // // //         align-items: center;
// // // //         gap: 10px;
// // // //         border-bottom: 1px solid rgba(255, 255, 255, 0.08);
// // // //       }
// // // //       .sidebar-brand .mark {
// // // //         width: 32px;
// // // //         height: 32px;
// // // //         border: 2px solid var(--amber-2);
// // // //         border-radius: 50%;
// // // //         display: flex;
// // // //         align-items: center;
// // // //         justify-content: center;
// // // //         font-family: var(--font-display);
// // // //         font-weight: 700;
// // // //         color: var(--amber-2);
// // // //         font-size: 14px;
// // // //         flex-shrink: 0;
// // // //       }
// // // //       .sidebar-brand .name {
// // // //         font-family: var(--font-display);
// // // //         font-weight: 700;
// // // //         font-size: 16.5px;
// // // //         line-height: 1.2;
// // // //       }
// // // //       .sidebar-brand .sub {
// // // //         font-size: 10px;
// // // //         color: #8890a6;
// // // //         text-transform: uppercase;
// // // //         letter-spacing: 0.6px;
// // // //       }
// // // //       .sidebar-close {
// // // //         display: none;
// // // //         margin-left: auto;
// // // //         background: none;
// // // //         border: none;
// // // //         color: var(--paper);
// // // //         font-size: 18px;
// // // //         cursor: pointer;
// // // //         padding: 4px;
// // // //       }
// // // //       .nav-group {
// // // //         padding: 14px 10px;
// // // //         overflow-y: auto;
// // // //         flex: 1;
// // // //       }
// // // //       .nav-label {
// // // //         font-size: 10px;
// // // //         text-transform: uppercase;
// // // //         letter-spacing: 0.8px;
// // // //         color: #6c7590;
// // // //         padding: 10px 10px 6px;
// // // //       }
// // // //       .nav-item {
// // // //         display: flex;
// // // //         align-items: center;
// // // //         gap: 10px;
// // // //         padding: 9px 12px;
// // // //         border-radius: var(--radius);
// // // //         color: #c7cbda;
// // // //         font-size: 13.5px;
// // // //         font-weight: 500;
// // // //         cursor: pointer;
// // // //         transition:
// // // //           background 0.12s,
// // // //           color 0.12s;
// // // //         position: relative;
// // // //       }
// // // //       .nav-item .ic {
// // // //         width: 16px;
// // // //         text-align: center;
// // // //         font-size: 14px;
// // // //         flex-shrink: 0;
// // // //       }
// // // //       .nav-item:hover {
// // // //         background: rgba(255, 255, 255, 0.05);
// // // //         color: var(--paper);
// // // //       }
// // // //       .nav-item.active {
// // // //         background: rgba(193, 131, 43, 0.16);
// // // //         color: var(--amber-2);
// // // //       }
// // // //       .nav-item.active::before {
// // // //         content: '';
// // // //         position: absolute;
// // // //         left: -10px;
// // // //         top: 6px;
// // // //         bottom: 6px;
// // // //         width: 3px;
// // // //         background: var(--amber-2);
// // // //         border-radius: 0 3px 3px 0;
// // // //       }
// // // //       .sidebar-foot {
// // // //         margin-top: auto;
// // // //         padding: 14px 16px;
// // // //         border-top: 1px solid rgba(255, 255, 255, 0.08);
// // // //         font-size: 11.5px;
// // // //         color: #7c84a0;
// // // //       }
// // // //       .sidebar-foot .who {
// // // //         color: var(--paper);
// // // //         font-weight: 600;
// // // //         font-size: 12.5px;
// // // //       }
// // // //       .sidebar-foot .logout {
// // // //         margin-top: 8px;
// // // //         color: var(--amber-2);
// // // //         cursor: pointer;
// // // //         font-weight: 600;
// // // //         font-size: 12px;
// // // //         display: inline-flex;
// // // //         align-items: center;
// // // //         gap: 5px;
// // // //       }
// // // //       .sidebar-foot .logout:hover {
// // // //         text-decoration: underline;
// // // //       }

// // // //       /* ---- Mobile / tablet: off-canvas sidebar ---- */
// // // //       @media (max-width: 900px) {
// // // //         .sidebar-backdrop {
// // // //           display: block;
// // // //           position: fixed;
// // // //           inset: 0;
// // // //           background: rgba(15, 18, 30, 0.45);
// // // //           z-index: 40;
// // // //           opacity: 0;
// // // //           pointer-events: none;
// // // //           transition: opacity 0.18s ease;
// // // //         }
// // // //         .sidebar-backdrop.open {
// // // //           opacity: 1;
// // // //           pointer-events: auto;
// // // //         }
// // // //         .sidebar {
// // // //           position: fixed;
// // // //           left: 0;
// // // //           top: 0;
// // // //           z-index: 41;
// // // //           transform: translateX(-100%);
// // // //           transition: transform 0.2s ease;
// // // //           box-shadow: 2px 0 18px rgba(0, 0, 0, 0.25);
// // // //         }
// // // //         .sidebar.open {
// // // //           transform: translateX(0);
// // // //         }
// // // //         .sidebar-close {
// // // //           display: block;
// // // //         }
// // // //       }
// // // //     `,
// // // //   ],
// // // //   template: `
// // // //     <div
// // // //       class="sidebar-backdrop"
// // // //       [class.open]="layout.sidebarOpen$ | async"
// // // //       (click)="layout.closeSidebar()"
// // // //     ></div>
// // // //     <aside class="sidebar" [class.open]="layout.sidebarOpen$ | async">
// // // //       <div class="sidebar-brand">
// // // //         <div class="mark">STS</div>
// // // //         <div>
// // // //           <div class="name">Tanveer</div>
// // // //           <div class="sub">Factory Ledger</div>
// // // //         </div>
// // // //         <button
// // // //           class="sidebar-close"
// // // //           (click)="layout.closeSidebar()"
// // // //           aria-label="Close menu"
// // // //         >
// // // //           <i class="fa-solid fa-xmark"></i>
// // // //         </button>
// // // //       </div>
// // // //       <nav class="nav-group" (click)="layout.closeSidebar()">
// // // //         <div class="nav-label">Overview</div>
// // // //         <div class="nav-item" routerLink="/dashboard" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-gauge-high"></i></span
// // // //           >Dashboard
// // // //         </div>
// // // //         <div class="nav-label">Records</div>
// // // //         <div class="nav-item" routerLink="/customers" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-users"></i></span>Customers
// // // //         </div>
// // // //         <div class="nav-item" routerLink="/products" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-box"></i></span>Products &amp;
// // // //           Price
// // // //         </div>
// // // //         <div class="nav-label">Billing</div>
// // // //         <div class="nav-item" routerLink="/newbill" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-file-pen"></i></span>Create
// // // //           Bill
// // // //         </div>
// // // //         <div class="nav-item" routerLink="/advances" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-circle-plus"></i></span>Advance
// // // //           Payments
// // // //         </div>
// // // //         <div class="nav-item" routerLink="/arrears" routerLinkActive="active">
// // // //           <span class="ic"
// // // //             ><i class="fa-solid fa-triangle-exclamation"></i></span
// // // //           >Arrears
// // // //         </div>
// // // //         <div class="nav-label">History</div>
// // // //         <div class="nav-item" routerLink="/payments" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-clock-rotate-left"></i></span
// // // //           >Payment History
// // // //         </div>
// // // //         <div
// // // //           class="nav-item"
// // // //           routerLink="/billinghistory"
// // // //           routerLinkActive="active"
// // // //         >
// // // //           <span class="ic"><i class="fa-solid fa-file-invoice"></i></span
// // // //           >Billing History
// // // //         </div>
// // // //         <div class="nav-item" routerLink="/monthly" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-calendar-days"></i></span
// // // //           >Monthly Records
// // // //         </div>
// // // //         <div class="nav-label">Insights</div>
// // // //         <div class="nav-item" routerLink="/reports" routerLinkActive="active">
// // // //           <span class="ic"><i class="fa-solid fa-chart-column"></i></span
// // // //           >Reports
// // // //         </div>
// // // //       </nav>
// // // //       <div class="sidebar-foot">
// // // //         <div class="who">Administrator</div>
// // // //         <div>{{ auth.currentAdmin()?.email }}</div>
// // // //         <div class="logout" (click)="auth.logout()">
// // // //           Log out<i class="fa-solid fa-arrow-right-from-bracket"></i>
// // // //         </div>
// // // //       </div>
// // // //     </aside>
// // // //   `,
// // // // })
// // // // export class SidebarComponent {
// // // //   constructor(
// // // //     public auth: AuthService,
// // // //     public layout: LayoutService,
// // // //   ) {}
// // // // }
// // // import { Component } from '@angular/core';
// // // import { CommonModule } from '@angular/common';
// // // import { RouterLink, RouterLinkActive } from '@angular/router';
// // // import { AuthService } from '../../services/auth.service';
// // // import { LayoutService } from '../../services/layout.service';

// // // @Component({
// // //   selector: 'app-sidebar',
// // //   standalone: true,
// // //   imports: [CommonModule, RouterLink, RouterLinkActive],
// // //   styles: [
// // //     `
// // //       .sidebar-backdrop {
// // //         display: none;
// // //       }
// // //       .sidebar {
// // //         width: 230px;
// // //         flex-shrink: 0;
// // //         background: var(--navy);
// // //         color: var(--paper);
// // //         display: flex;
// // //         flex-direction: column;
// // //         position: sticky;
// // //         top: 0;
// // //         height: 100vh;
// // //       }
// // //       .sidebar-brand {
// // //         padding: 22px 20px 18px;
// // //         display: flex;
// // //         align-items: center;
// // //         gap: 10px;
// // //         border-bottom: 1px solid rgba(255, 255, 255, 0.08);
// // //       }
// // //       .sidebar-brand .mark {
// // //         width: 32px;
// // //         height: 32px;
// // //         border: 2px solid var(--amber-2);
// // //         border-radius: 50%;
// // //         display: flex;
// // //         align-items: center;
// // //         justify-content: center;
// // //         font-family: var(--font-display);
// // //         font-weight: 700;
// // //         color: var(--amber-2);
// // //         font-size: 14px;
// // //         flex-shrink: 0;
// // //       }
// // //       .sidebar-brand .name {
// // //         font-family: var(--font-display);
// // //         font-weight: 700;
// // //         font-size: 16.5px;
// // //         line-height: 1.2;
// // //       }
// // //       .sidebar-brand .sub {
// // //         font-size: 10px;
// // //         color: #8890a6;
// // //         text-transform: uppercase;
// // //         letter-spacing: 0.6px;
// // //       }
// // //       .sidebar-close {
// // //         display: none;
// // //         margin-left: auto;
// // //         background: none;
// // //         border: none;
// // //         color: var(--paper);
// // //         font-size: 18px;
// // //         cursor: pointer;
// // //         padding: 4px;
// // //       }
// // //       .nav-group {
// // //         padding: 14px 10px;
// // //         overflow-y: auto;
// // //         flex: 1;
// // //       }
// // //       .nav-label {
// // //         font-size: 10px;
// // //         text-transform: uppercase;
// // //         letter-spacing: 0.8px;
// // //         color: #6c7590;
// // //         padding: 10px 10px 6px;
// // //       }
// // //       .nav-item {
// // //         display: flex;
// // //         align-items: center;
// // //         gap: 10px;
// // //         padding: 9px 12px;
// // //         border-radius: var(--radius);
// // //         color: #c7cbda;
// // //         font-size: 13.5px;
// // //         font-weight: 500;
// // //         cursor: pointer;
// // //         transition:
// // //           background 0.12s,
// // //           color 0.12s;
// // //         position: relative;
// // //       }
// // //       .nav-item .ic {
// // //         width: 16px;
// // //         text-align: center;
// // //         font-size: 14px;
// // //         flex-shrink: 0;
// // //       }
// // //       .nav-item:hover {
// // //         background: rgba(255, 255, 255, 0.05);
// // //         color: var(--paper);
// // //       }
// // //       .nav-item.active {
// // //         background: rgba(193, 131, 43, 0.16);
// // //         color: var(--amber-2);
// // //       }
// // //       .nav-item.active::before {
// // //         content: '';
// // //         position: absolute;
// // //         left: -10px;
// // //         top: 6px;
// // //         bottom: 6px;
// // //         width: 3px;
// // //         background: var(--amber-2);
// // //         border-radius: 0 3px 3px 0;
// // //       }
// // //       .sidebar-foot {
// // //         margin-top: auto;
// // //         padding: 14px 16px;
// // //         border-top: 1px solid rgba(255, 255, 255, 0.08);
// // //         font-size: 11.5px;
// // //         color: #7c84a0;
// // //       }
// // //       .sidebar-foot .who {
// // //         color: var(--paper);
// // //         font-weight: 600;
// // //         font-size: 12.5px;
// // //       }
// // //       .sidebar-foot .logout {
// // //         margin-top: 8px;
// // //         color: var(--amber-2);
// // //         cursor: pointer;
// // //         font-weight: 600;
// // //         font-size: 12px;
// // //         display: inline-flex;
// // //         align-items: center;
// // //         gap: 5px;
// // //       }
// // //       .sidebar-foot .logout:hover {
// // //         text-decoration: underline;
// // //       }

// // //       /* ---- Mobile / tablet: off-canvas sidebar ---- */
// // //       @media (max-width: 900px) {
// // //         .sidebar-backdrop {
// // //           display: block;
// // //           position: fixed;
// // //           inset: 0;
// // //           background: rgba(15, 18, 30, 0.45);
// // //           z-index: 40;
// // //           opacity: 0;
// // //           pointer-events: none;
// // //           transition: opacity 0.18s ease;
// // //         }
// // //         .sidebar-backdrop.open {
// // //           opacity: 1;
// // //           pointer-events: auto;
// // //         }
// // //         .sidebar {
// // //           position: fixed;
// // //           left: 0;
// // //           top: 0;
// // //           z-index: 41;
// // //           transform: translateX(-100%);
// // //           transition: transform 0.2s ease;
// // //           box-shadow: 2px 0 18px rgba(0, 0, 0, 0.25);
// // //         }
// // //         .sidebar.open {
// // //           transform: translateX(0);
// // //         }
// // //         .sidebar-close {
// // //           display: block;
// // //         }
// // //       }
// // //     `,
// // //   ],
// // //   template: `
// // //     <div
// // //       class="sidebar-backdrop"
// // //       [class.open]="layout.sidebarOpen$ | async"
// // //       (click)="layout.closeSidebar()"
// // //     ></div>
// // //     <aside class="sidebar" [class.open]="layout.sidebarOpen$ | async">
// // //       <div class="sidebar-brand">
// // //         <div class="mark">STS</div>
// // //         <div>
// // //           <div class="name">Tanveer</div>
// // //           <div class="sub">Factory Ledger</div>
// // //         </div>
// // //         <button
// // //           class="sidebar-close"
// // //           (click)="layout.closeSidebar()"
// // //           aria-label="Close menu"
// // //         >
// // //           <i class="fa-solid fa-xmark"></i>
// // //         </button>
// // //       </div>
// // //       <nav class="nav-group" (click)="layout.closeSidebar()">
// // //         <div class="nav-label">Overview</div>
// // //         <div class="nav-item" routerLink="/dashboard" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-gauge-high"></i></span
// // //           >Dashboard
// // //         </div>
// // //         <div class="nav-label">Records</div>
// // //         <div class="nav-item" routerLink="/customers" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-users"></i></span>Customers
// // //         </div>
// // //         <div class="nav-item" routerLink="/products" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-box"></i></span>Products &amp;
// // //           Price
// // //         </div>
// // //         <div class="nav-label">Billing</div>
// // //         <div class="nav-item" routerLink="/newbill" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-file-pen"></i></span>Create
// // //           Bill
// // //         </div>
// // //         <div class="nav-item" routerLink="/advances" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-circle-plus"></i></span>Advance
// // //           Payments
// // //         </div>
// // //         <div class="nav-item" routerLink="/arrears" routerLinkActive="active">
// // //           <span class="ic"
// // //             ><i class="fa-solid fa-triangle-exclamation"></i></span
// // //           >Arrears
// // //         </div>
// // //         <div class="nav-label">History</div>
// // //         <div class="nav-item" routerLink="/payments" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-clock-rotate-left"></i></span
// // //           >Payment History
// // //         </div>
// // //         <div
// // //           class="nav-item"
// // //           routerLink="/billinghistory"
// // //           routerLinkActive="active"
// // //         >
// // //           <span class="ic"><i class="fa-solid fa-file-invoice"></i></span
// // //           >Billing History
// // //         </div>
// // //         <div class="nav-item" routerLink="/monthly" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-calendar-days"></i></span
// // //           >Monthly Records
// // //         </div>
// // //         <div
// // //           class="nav-item"
// // //           routerLink="/daily-history"
// // //           routerLinkActive="active"
// // //         >
// // //           <span class="ic"><i class="fa-solid fa-calendar-day"></i></span>Daily
// // //           History
// // //         </div>
// // //         <div class="nav-label">Insights</div>
// // //         <div class="nav-item" routerLink="/reports" routerLinkActive="active">
// // //           <span class="ic"><i class="fa-solid fa-chart-column"></i></span
// // //           >Reports
// // //         </div>
// // //       </nav>
// // //       <div class="sidebar-foot">
// // //         <div class="who">Administrator</div>
// // //         <div>{{ auth.currentAdmin()?.email }}</div>
// // //         <div class="logout" (click)="auth.logout()">
// // //           Log out<i class="fa-solid fa-arrow-right-from-bracket"></i>
// // //         </div>
// // //       </div>
// // //     </aside>
// // //   `,
// // // })
// // // export class SidebarComponent {
// // //   constructor(
// // //     public auth: AuthService,
// // //     public layout: LayoutService,
// // //   ) {}
// // // }

// // import { Component } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { RouterLink, RouterLinkActive } from '@angular/router';
// // import { AuthService } from '../../services/auth.service';
// // import { LayoutService } from '../../services/layout.service';

// // // Company logo (STS), saved right here in this file - same method as the invoice component.
// // const SIDEBAR_LOGO =
// //   'data:image/png;base64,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';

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
// //       /* CHANGED: replaces the old circular "STS" .mark with the real company logo */
// //       .sidebar-brand .brand-logo {
// //         height: 36px;
// //         width: auto;
// //         flex-shrink: 0;
// //         display: block;
// //         object-fit: contain;
// //         background: transparent;
// //         filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.4));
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
// //         <!-- CHANGED: real STS logo instead of the circular "STS" text -->
// //         <img class="brand-logo" [src]="logoSrc" alt="Tanveer Industries" />
// //         <div>
// //           <div class="name">Eng. Shahid</div>
// //           <!-- <div class="sub">Factory Ledger</div> -->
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
// //   // CHANGED: logo used in the sidebar brand block (saved locally in this file)
// //   logoSrc = SIDEBAR_LOGO;

// //   constructor(
// //     public auth: AuthService,
// //     public layout: LayoutService,
// //   ) {}
// // }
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
// //         <div class="nav-label">Insights</div>
// //         <div class="nav-item" routerLink="/reports" routerLinkActive="active">
// //           <span class="ic"><i class="fa-solid fa-chart-column"></i></span
// //           >Reports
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

// @Component({
//   selector: 'app-sidebar',
//   standalone: true,
//   imports: [CommonModule, RouterLink, RouterLinkActive],
//   styles: [
//     `
//       .sidebar-backdrop {
//         display: none;
//       }
//       .sidebar {
//         width: 230px;
//         flex-shrink: 0;
//         background: var(--navy);
//         color: var(--paper);
//         display: flex;
//         flex-direction: column;
//         position: sticky;
//         top: 0;
//         height: 100vh;
//       }
//       .sidebar-brand {
//         padding: 22px 20px 18px;
//         display: flex;
//         align-items: center;
//         gap: 10px;
//         border-bottom: 1px solid rgba(255, 255, 255, 0.08);
//       }
//       .sidebar-brand .mark {
//         width: 32px;
//         height: 32px;
//         border: 2px solid var(--amber-2);
//         border-radius: 50%;
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         font-family: var(--font-display);
//         font-weight: 700;
//         color: var(--amber-2);
//         font-size: 14px;
//         flex-shrink: 0;
//       }
//       .sidebar-brand .name {
//         font-family: var(--font-display);
//         font-weight: 700;
//         font-size: 16.5px;
//         line-height: 1.2;
//       }
//       .sidebar-brand .sub {
//         font-size: 10px;
//         color: #8890a6;
//         text-transform: uppercase;
//         letter-spacing: 0.6px;
//       }
//       .sidebar-close {
//         display: none;
//         margin-left: auto;
//         background: none;
//         border: none;
//         color: var(--paper);
//         font-size: 18px;
//         cursor: pointer;
//         padding: 4px;
//       }
//       .nav-group {
//         padding: 14px 10px;
//         overflow-y: auto;
//         flex: 1;
//       }
//       .nav-label {
//         font-size: 10px;
//         text-transform: uppercase;
//         letter-spacing: 0.8px;
//         color: #6c7590;
//         padding: 10px 10px 6px;
//       }
//       .nav-item {
//         display: flex;
//         align-items: center;
//         gap: 10px;
//         padding: 9px 12px;
//         border-radius: var(--radius);
//         color: #c7cbda;
//         font-size: 13.5px;
//         font-weight: 500;
//         cursor: pointer;
//         transition:
//           background 0.12s,
//           color 0.12s;
//         position: relative;
//       }
//       .nav-item .ic {
//         width: 16px;
//         text-align: center;
//         font-size: 14px;
//         flex-shrink: 0;
//       }
//       .nav-item:hover {
//         background: rgba(255, 255, 255, 0.05);
//         color: var(--paper);
//       }
//       .nav-item.active {
//         background: rgba(193, 131, 43, 0.16);
//         color: var(--amber-2);
//       }
//       .nav-item.active::before {
//         content: '';
//         position: absolute;
//         left: -10px;
//         top: 6px;
//         bottom: 6px;
//         width: 3px;
//         background: var(--amber-2);
//         border-radius: 0 3px 3px 0;
//       }
//       .sidebar-foot {
//         margin-top: auto;
//         padding: 14px 16px;
//         border-top: 1px solid rgba(255, 255, 255, 0.08);
//         font-size: 11.5px;
//         color: #7c84a0;
//       }
//       .sidebar-foot .who {
//         color: var(--paper);
//         font-weight: 600;
//         font-size: 12.5px;
//       }
//       .sidebar-foot .logout {
//         margin-top: 8px;
//         color: var(--amber-2);
//         cursor: pointer;
//         font-weight: 600;
//         font-size: 12px;
//         display: inline-flex;
//         align-items: center;
//         gap: 5px;
//       }
//       .sidebar-foot .logout:hover {
//         text-decoration: underline;
//       }

//       /* ---- Mobile / tablet: off-canvas sidebar ---- */
//       @media (max-width: 900px) {
//         .sidebar-backdrop {
//           display: block;
//           position: fixed;
//           inset: 0;
//           background: rgba(15, 18, 30, 0.45);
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
//         <div class="mark">STS</div>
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
//           <span class="ic"><i class="fa-solid fa-building-columns"></i></span
//           >Accounts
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

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  styles: [
    `
      .sidebar-backdrop {
        display: none;
      }
      .sidebar {
        width: 230px;
        flex-shrink: 0;
        background: var(--navy);
        color: var(--paper);
        display: flex;
        flex-direction: column;
        position: sticky;
        top: 0;
        height: 100vh;
      }
      .sidebar-brand {
        padding: 22px 20px 18px;
        display: flex;
        align-items: center;
        gap: 10px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .sidebar-brand .mark {
        width: 32px;
        height: 32px;
        border: 2px solid var(--amber-2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: var(--font-display);
        font-weight: 700;
        color: var(--amber-2);
        font-size: 14px;
        flex-shrink: 0;
      }
      .sidebar-brand .name {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 16.5px;
        line-height: 1.2;
      }
      .sidebar-brand .sub {
        font-size: 10px;
        color: #8890a6;
        text-transform: uppercase;
        letter-spacing: 0.6px;
      }
      .sidebar-close {
        display: none;
        margin-left: auto;
        background: none;
        border: none;
        color: var(--paper);
        font-size: 18px;
        cursor: pointer;
        padding: 4px;
      }
      .nav-group {
        padding: 14px 10px;
        overflow-y: auto;
        flex: 1;
      }
      .nav-label {
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.8px;
        color: #6c7590;
        padding: 10px 10px 6px;
      }
      .nav-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 12px;
        border-radius: var(--radius);
        color: #c7cbda;
        font-size: 13.5px;
        font-weight: 500;
        cursor: pointer;
        transition:
          background 0.12s,
          color 0.12s;
        position: relative;
      }
      .nav-item .ic {
        width: 16px;
        text-align: center;
        font-size: 14px;
        flex-shrink: 0;
      }
      .nav-item:hover {
        background: rgba(255, 255, 255, 0.05);
        color: var(--paper);
      }
      .nav-item.active {
        background: rgba(193, 131, 43, 0.16);
        color: var(--amber-2);
      }
      .nav-item.active::before {
        content: '';
        position: absolute;
        left: -10px;
        top: 6px;
        bottom: 6px;
        width: 3px;
        background: var(--amber-2);
        border-radius: 0 3px 3px 0;
      }
      .sidebar-foot {
        margin-top: auto;
        padding: 14px 16px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        font-size: 11.5px;
        color: #7c84a0;
      }
      .sidebar-foot .who {
        color: var(--paper);
        font-weight: 600;
        font-size: 12.5px;
      }
      .sidebar-foot .logout {
        margin-top: 8px;
        color: var(--amber-2);
        cursor: pointer;
        font-weight: 600;
        font-size: 12px;
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .sidebar-foot .logout:hover {
        text-decoration: underline;
      }

      /* ---- Mobile / tablet: off-canvas sidebar ---- */
      @media (max-width: 900px) {
        .sidebar-backdrop {
          display: block;
          position: fixed;
          inset: 0;
          background: rgba(15, 18, 30, 0.45);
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
        <div class="mark">STS</div>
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
        <div class="who">Administrator</div>
        <div>{{ auth.currentAdmin()?.email }}</div>
        <div class="logout" (click)="auth.logout()">
          Log out<i class="fa-solid fa-arrow-right-from-bracket"></i>
        </div>
      </div>
    </aside>
  `,
})
export class SidebarComponent {
  constructor(
    public auth: AuthService,
    public layout: LayoutService,
  ) {}
}
