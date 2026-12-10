// // import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { Router, NavigationEnd } from '@angular/router';
// // import { filter } from 'rxjs';
// // import { NotificationService } from '../../services/notification.service';
// // import { SearchService, SearchResults } from '../../services/search.service';
// // import { LayoutService } from '../../services/layout.service';
// // import { AppNotification } from '../../models';
// // import { fmtDateTime, fmtMoney } from '../../shared/format.util';

// // const PAGE_META: Record<string, { title: string; crumb: string }> = {
// //   '/dashboard': {
// //     title: 'Dashboard',
// //     crumb: 'Overview of your factory ledger',
// //   },
// //   '/customers': { title: 'Customers', crumb: 'Manage customer records' },
// //   '/products': {
// //     title: 'Products & Price',
// //     crumb: 'Manage products and pricing policy',
// //   },
// //   '/newbill': {
// //     title: 'Create Bill',
// //     crumb: 'Generate a new customer invoice',
// //   },
// //   '/advances': {
// //     title: 'Advance Payments',
// //     crumb: 'Track pre-paid customer balances',
// //   },
// //   '/arrears': { title: 'Arrears', crumb: 'Customers with outstanding dues' },
// //   '/payments': { title: 'Payment History', crumb: 'All received payments' },
// //   '/billinghistory': {
// //     title: 'Billing History',
// //     crumb: 'Every bill ever generated',
// //   },
// //   '/reports': {
// //     title: 'Reports',
// //     crumb: 'Sales, ledger & outstanding reports',
// //   },
// //   // topbar.component.ts – add to the page-title map
// //   '/monthly': {
// //     title: 'Monthly Records',
// //     crumb: 'Customer purchases, payments & balances by month',
// //   },
// //   '/daily-history': {
// //     title: 'Daily Customer History',
// //     crumb: 'Day-by-day purchases, payments & balance for one customer',
// //   },
// // };

// // @Component({
// //   selector: 'app-topbar',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule],
// //   styles: [
// //     `
// //       /* The header is pinned by the <app-topbar> host (see app-shell); this
// //          makes the same true if the component is ever used on its own. */
// //       :host {
// //         display: block;
// //         position: sticky;
// //         top: 0;
// //         z-index: 30;
// //       }
// //       .topbar {
// //         position: relative;
// //         background: var(--white);
// //         border-bottom: 1px solid var(--line);
// //         box-shadow: 0 1px 0 rgba(27, 33, 48, 0.04);
// //         min-height: 68px;
// //         padding: 10px 26px;
// //         display: flex;
// //         align-items: center;
// //         justify-content: space-between;
// //         gap: 20px;
// //       }
// //       .topbar h2 {
// //         font-family: var(--font-display);
// //         font-size: 19px;
// //         font-weight: 600;
// //         line-height: 1.25;
// //         white-space: nowrap;
// //         overflow: hidden;
// //         text-overflow: ellipsis;
// //       }
// //       .topbar .crumbs {
// //         font-size: 11.5px;
// //         color: var(--ink-faint);
// //         margin-top: 2px;
// //         white-space: nowrap;
// //         overflow: hidden;
// //         text-overflow: ellipsis;
// //       }
// //       .topbar-left {
// //         display: flex;
// //         align-items: center;
// //         gap: 12px;
// //         min-width: 0;
// //         flex: 1 1 auto;
// //       }
// //       .topbar-left > div:last-child {
// //         min-width: 0;
// //       }
// //       .notif-wrap {
// //         position: relative;
// //         flex-shrink: 0;
// //       }
// //       .notif-panel {
// //         position: absolute;
// //         right: 0;
// //         top: calc(100% + 10px);
// //         width: 320px;
// //         max-width: calc(100vw - 24px);
// //         background: var(--white);
// //         border: 1px solid var(--line);
// //         border-radius: 6px;
// //         box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18);
// //         z-index: 60;
// //         overflow: hidden;
// //       }
// //       .hamburger {
// //         display: none;
// //         width: 36px;
// //         height: 36px;
// //         border-radius: var(--radius);
// //         background: var(--paper);
// //         border: 1.5px solid var(--line);
// //         align-items: center;
// //         justify-content: center;
// //         cursor: pointer;
// //         font-size: 15px;
// //         flex-shrink: 0;
// //       }
// //       .topbar-right {
// //         display: flex;
// //         align-items: center;
// //         gap: 14px;
// //         flex: 0 1 auto;
// //         min-width: 0;
// //       }
// //       .search-box {
// //         position: relative;
// //         width: 280px;
// //         min-width: 0;
// //       }
// //       .search-box input {
// //         width: 100%;
// //         padding: 8px 12px 8px 32px;
// //         border: 1.5px solid var(--line);
// //         border-radius: 20px;
// //         background: var(--paper);
// //         outline: none;
// //         font-size: 13px;
// //       }
// //       .search-box input:focus {
// //         border-color: var(--amber);
// //         background: var(--white);
// //       }
// //       .search-box .sic {
// //         position: absolute;
// //         left: 11px;
// //         top: 50%;
// //         transform: translateY(-50%);
// //         color: var(--ink-faint);
// //         font-size: 13px;
// //       }
// //       .bell {
// //         position: relative;
// //         width: 36px;
// //         height: 36px;
// //         border-radius: 50%;
// //         background: var(--paper);
// //         border: 1.5px solid var(--line);
// //         display: flex;
// //         align-items: center;
// //         justify-content: center;
// //         cursor: pointer;
// //         font-size: 16px;
// //         flex-shrink: 0;
// //       }
// //       .bell:hover {
// //         border-color: var(--amber);
// //       }
// //       .bell .dot {
// //         position: absolute;
// //         top: 5px;
// //         right: 6px;
// //         width: 8px;
// //         height: 8px;
// //         border-radius: 50%;
// //         background: var(--rust);
// //         border: 1.5px solid var(--white);
// //       }

// //       @media (max-width: 900px) {
// //         .hamburger {
// //           display: flex;
// //         }
// //         .topbar {
// //           padding: 10px 18px;
// //           gap: 12px;
// //         }
// //         .search-box {
// //           width: 200px;
// //         }
// //       }
// //       /* Phones: keep everything on ONE row so the pinned header stays slim. */
// //       @media (max-width: 640px) {
// //         .topbar {
// //           min-height: 58px;
// //           padding: 8px 12px;
// //           gap: 10px;
// //           flex-wrap: nowrap;
// //         }
// //         .topbar h2 {
// //           font-size: 15px;
// //         }
// //         .topbar .crumbs {
// //           display: none;
// //         }
// //         .topbar-left {
// //           flex: 0 1 auto;
// //           max-width: 46%;
// //         }
// //         .topbar-right {
// //           flex: 1 1 0;
// //           gap: 10px;
// //         }
// //         .search-box {
// //           flex: 1 1 0;
// //           width: auto;
// //         }
// //         .notif-panel {
// //           position: fixed;
// //           right: 12px;
// //           left: 12px;
// //           top: 62px;
// //           width: auto;
// //           max-width: none;
// //         }
// //       }
// //     `,
// //   ],
// //   template: `
// //     <div class="topbar">
// //       <div class="topbar-left">
// //         <button
// //           class="hamburger"
// //           (click)="layout.toggleSidebar()"
// //           aria-label="Toggle menu"
// //         >
// //           <i class="fa-solid fa-bars"></i>
// //         </button>
// //         <div>
// //           <h2>{{ meta.title }}</h2>
// //           <div class="crumbs">{{ meta.crumb }}</div>
// //         </div>
// //       </div>
// //       <div class="topbar-right">
// //         <div class="search-box">
// //           <span class="sic"><i class="fa-solid fa-magnifying-glass"></i></span>
// //           <input
// //             type="text"
// //             placeholder="Search customers, bills, products, bilti #…"
// //             [(ngModel)]="query"
// //             (keydown.enter)="runSearch()"
// //           />
// //         </div>
// //         <div class="notif-wrap">
// //           <div class="bell" (click)="toggleDropdown()">
// //             <i class="fa-solid fa-bell"></i
// //             ><span class="dot" *ngIf="hasUnread"></span>
// //           </div>
// //           <div class="notif-panel" *ngIf="showDropdown">
// //             <div class="dropdown-head">
// //               <span>Notifications</span>
// //               <button class="link-btn" (click)="markAllRead()">
// //                 Mark all read
// //               </button>
// //             </div>
// //             <div class="notif-list">
// //               <div class="notif-item" *ngFor="let n of notifications">
// //                 {{ n.message }}
// //                 <div class="t">{{ fmtDateTime(n.createdAt) }}</div>
// //               </div>
// //               <div class="notif-item muted" *ngIf="!notifications.length">
// //                 No notifications yet.
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>

// //     <div
// //       class="modal-backdrop"
// //       *ngIf="showSearchModal"
// //       (click)="closeSearchOnBackdrop($event)"
// //     >
// //       <div class="modal wide">
// //         <div class="modal-head">
// //           <h3>Search Results — "{{ query }}"</h3>
// //           <button class="modal-close" (click)="showSearchModal = false">
// //             <i class="fa-solid fa-xmark"></i>
// //           </button>
// //         </div>
// //         <div class="modal-body" *ngIf="results">
// //           <div class="section-title">
// //             Customers ({{ results.customers.length }})
// //           </div>
// //           <div class="notif-item" *ngFor="let c of results.customers">
// //             <strong>{{ c.fullName }}</strong> — {{ c.city }}, {{ c.phone }}
// //           </div>
// //           <div
// //             class="muted"
// //             style="font-size:12.5px"
// //             *ngIf="!results.customers.length"
// //           >
// //             No matches.
// //           </div>

// //           <div class="section-title">
// //             Products ({{ results.products.length }})
// //           </div>
// //           <div class="notif-item" *ngFor="let p of results.products">
// //             {{ p.description }} — {{ fmtMoney(p.rate) }}
// //           </div>
// //           <div
// //             class="muted"
// //             style="font-size:12.5px"
// //             *ngIf="!results.products.length"
// //           >
// //             No matches.
// //           </div>

// //           <div class="section-title">Bills ({{ results.bills.length }})</div>
// //           <div class="notif-item" *ngFor="let b of results.bills">
// //             {{ b.displayId }} — Bilti {{ b.biltiNumber || '—' }}, Driver
// //             {{ b.driverName || '—' }}
// //           </div>
// //           <div
// //             class="muted"
// //             style="font-size:12.5px"
// //             *ngIf="!results.bills.length"
// //           >
// //             No matches.
// //           </div>
// //         </div>
// //         <div class="modal-foot">
// //           <button class="btn btn-outline" (click)="showSearchModal = false">
// //             Close
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   `,
// // })
// // export class TopbarComponent implements OnInit {
// //   meta = PAGE_META['/dashboard'];
// //   query = '';
// //   showDropdown = false;
// //   showSearchModal = false;
// //   notifications: AppNotification[] = [];
// //   hasUnread = false;
// //   results: SearchResults | null = null;
// //   fmtDateTime = fmtDateTime;
// //   fmtMoney = fmtMoney;

// //   constructor(
// //     private router: Router,
// //     private notificationService: NotificationService,
// //     private searchService: SearchService,
// //     public layout: LayoutService,
// //     private host: ElementRef<HTMLElement>,
// //   ) {}

// //   /** Clicking anywhere outside the header closes the notifications panel. */
// //   @HostListener('document:mousedown', ['$event'])
// //   onDocumentMouseDown(e: MouseEvent): void {
// //     if (
// //       this.showDropdown &&
// //       !this.host.nativeElement.contains(e.target as Node)
// //     ) {
// //       this.showDropdown = false;
// //     }
// //   }

// //   ngOnInit(): void {
// //     this.updateMeta(this.router.url);
// //     this.router.events
// //       .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
// //       .subscribe((e) => {
// //         this.updateMeta(e.urlAfterRedirects || this.router.url);
// //       });
// //     this.loadNotifications();
// //   }

// //   private updateMeta(url: string): void {
// //     const path = '/' + url.split('/').filter(Boolean)[0];
// //     this.meta = PAGE_META[path] || PAGE_META['/dashboard'];
// //   }

// //   loadNotifications(): void {
// //     this.notificationService.list().subscribe((res) => {
// //       this.notifications = res.data;
// //       this.hasUnread = res.data.some((n) => !n.read);
// //     });
// //   }

// //   toggleDropdown(): void {
// //     this.showDropdown = !this.showDropdown;
// //   }

// //   markAllRead(): void {
// //     this.notificationService.markAllRead().subscribe(() => {
// //       this.notifications.forEach((n) => (n.read = true));
// //       this.hasUnread = false;
// //       this.showDropdown = false;
// //     });
// //   }

// //   runSearch(): void {
// //     if (!this.query.trim()) return;
// //     this.searchService.search(this.query.trim()).subscribe((res) => {
// //       this.results = res.data;
// //       this.showSearchModal = true;
// //     });
// //   }

// //   closeSearchOnBackdrop(e: MouseEvent): void {
// //     if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
// //       this.showSearchModal = false;
// //     }
// //   }
// // }

// import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, NavigationEnd } from '@angular/router';
// import { filter } from 'rxjs';
// import { NotificationService } from '../../services/notification.service';
// import { SearchService, SearchResults } from '../../services/search.service';
// import { LayoutService } from '../../services/layout.service';
// import { AppNotification } from '../../models';
// import { fmtDateTime, fmtMoney } from '../../shared/format.util';

// const PAGE_META: Record<string, { title: string; crumb: string }> = {
//   '/dashboard': {
//     title: 'Dashboard',
//     crumb: 'Overview of your factory ledger',
//   },
//   '/customers': { title: 'Customers', crumb: 'Manage customer records' },
//   '/products': {
//     title: 'Products & Price',
//     crumb: 'Manage products and pricing policy',
//   },
//   '/newbill': {
//     title: 'Create Bill',
//     crumb: 'Generate a new customer invoice',
//   },
//   '/advances': {
//     title: 'Advance Payments',
//     crumb: 'Track pre-paid customer balances',
//   },
//   '/arrears': { title: 'Arrears', crumb: 'Customers with outstanding dues' },
//   '/payments': { title: 'Payment History', crumb: 'All received payments' },
//   '/billinghistory': {
//     title: 'Billing History',
//     crumb: 'Every bill ever generated',
//   },
//   '/reports': {
//     title: 'Reports',
//     crumb: 'Sales, ledger & outstanding reports',
//   },
//   // topbar.component.ts – add to the page-title map
//   '/monthly': {
//     title: 'Monthly Records',
//     crumb: 'Customer purchases, payments & balances by month',
//   },
//   '/suppliers': {
//     title: 'Suppliers',
//     crumb: 'Supplier records, arrears & advance ledger',
//   },
//   '/purchase-accounts': {
//     title: 'Purchase Accounts',
//     crumb: 'Our accounts and supplier accounts used for payments',
//   },
//   '/purchase-entry': {
//     title: 'Purchase Entry',
//     crumb: 'Record a purchase from a supplier',
//   },
//   '/purchase-daily': {
//     title: 'Daily Purchases',
//     crumb: 'Purchases and payments for one day',
//   },
//   '/purchase-history': {
//     title: 'Purchase Billing History',
//     crumb: 'All purchase invoices',
//   },
//   '/purchase-payments': {
//     title: 'Purchase Payments',
//     crumb: 'All payments made to suppliers',
//   },
//   '/purchase-reports': {
//     title: 'Purchase Reports',
//     crumb: 'Purchase analytics',
//   },
//   '/daily-history': {
//     title: 'Daily Customer History',
//     crumb: 'Day-by-day purchases, payments & balance for one customer',
//   },
// };

// @Component({
//   selector: 'app-topbar',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   styles: [
//     `
//       /* The header is pinned by the <app-topbar> host (see app-shell); this
//          makes the same true if the component is ever used on its own. */
//       :host {
//         display: block;
//         position: sticky;
//         top: 0;
//         z-index: 30;
//       }
//       .topbar {
//         position: relative;
//         background: var(--white);
//         border-bottom: 1px solid var(--line);
//         box-shadow: 0 1px 0 rgba(27, 33, 48, 0.04);
//         min-height: 68px;
//         padding: 10px 26px;
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         gap: 20px;
//       }
//       .topbar h2 {
//         font-family: var(--font-display);
//         font-size: 19px;
//         font-weight: 600;
//         line-height: 1.25;
//         white-space: nowrap;
//         overflow: hidden;
//         text-overflow: ellipsis;
//       }
//       .topbar .crumbs {
//         font-size: 11.5px;
//         color: var(--ink-faint);
//         margin-top: 2px;
//         white-space: nowrap;
//         overflow: hidden;
//         text-overflow: ellipsis;
//       }
//       .topbar-left {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         min-width: 0;
//         flex: 1 1 auto;
//       }
//       .topbar-left > div:last-child {
//         min-width: 0;
//       }
//       .notif-wrap {
//         position: relative;
//         flex-shrink: 0;
//       }
//       .notif-panel {
//         position: absolute;
//         right: 0;
//         top: calc(100% + 10px);
//         width: 320px;
//         max-width: calc(100vw - 24px);
//         background: var(--white);
//         border: 1px solid var(--line);
//         border-radius: 6px;
//         box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18);
//         z-index: 60;
//         overflow: hidden;
//       }
//       .hamburger {
//         display: none;
//         width: 36px;
//         height: 36px;
//         border-radius: var(--radius);
//         background: var(--paper);
//         border: 1.5px solid var(--line);
//         align-items: center;
//         justify-content: center;
//         cursor: pointer;
//         font-size: 15px;
//         flex-shrink: 0;
//       }
//       .topbar-right {
//         display: flex;
//         align-items: center;
//         gap: 14px;
//         flex: 0 1 auto;
//         min-width: 0;
//       }
//       .search-box {
//         position: relative;
//         width: 280px;
//         min-width: 0;
//       }
//       .search-box input {
//         width: 100%;
//         padding: 8px 12px 8px 32px;
//         border: 1.5px solid var(--line);
//         border-radius: 20px;
//         background: var(--paper);
//         outline: none;
//         font-size: 13px;
//       }
//       .search-box input:focus {
//         border-color: var(--amber);
//         background: var(--white);
//       }
//       .search-box .sic {
//         position: absolute;
//         left: 11px;
//         top: 50%;
//         transform: translateY(-50%);
//         color: var(--ink-faint);
//         font-size: 13px;
//       }
//       .bell {
//         position: relative;
//         width: 36px;
//         height: 36px;
//         border-radius: 50%;
//         background: var(--paper);
//         border: 1.5px solid var(--line);
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         cursor: pointer;
//         font-size: 16px;
//         flex-shrink: 0;
//       }
//       .bell:hover {
//         border-color: var(--amber);
//       }
//       .bell .dot {
//         position: absolute;
//         top: 5px;
//         right: 6px;
//         width: 8px;
//         height: 8px;
//         border-radius: 50%;
//         background: var(--rust);
//         border: 1.5px solid var(--white);
//       }

//       @media (max-width: 900px) {
//         .hamburger {
//           display: flex;
//         }
//         .topbar {
//           padding: 10px 18px;
//           gap: 12px;
//         }
//         .search-box {
//           width: 200px;
//         }
//       }
//       /* Phones: keep everything on ONE row so the pinned header stays slim. */
//       @media (max-width: 640px) {
//         .topbar {
//           min-height: 58px;
//           padding: 8px 12px;
//           gap: 10px;
//           flex-wrap: nowrap;
//         }
//         .topbar h2 {
//           font-size: 15px;
//         }
//         .topbar .crumbs {
//           display: none;
//         }
//         .topbar-left {
//           flex: 0 1 auto;
//           max-width: 46%;
//         }
//         .topbar-right {
//           flex: 1 1 0;
//           gap: 10px;
//         }
//         .search-box {
//           flex: 1 1 0;
//           width: auto;
//         }
//         .notif-panel {
//           position: fixed;
//           right: 12px;
//           left: 12px;
//           top: 62px;
//           width: auto;
//           max-width: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div class="topbar">
//       <div class="topbar-left">
//         <button
//           class="hamburger"
//           (click)="layout.toggleSidebar()"
//           aria-label="Toggle menu"
//         >
//           <i class="fa-solid fa-bars"></i>
//         </button>
//         <div>
//           <h2>{{ meta.title }}</h2>
//           <div class="crumbs">{{ meta.crumb }}</div>
//         </div>
//       </div>
//       <div class="topbar-right">
//         <div class="search-box">
//           <span class="sic"><i class="fa-solid fa-magnifying-glass"></i></span>
//           <input
//             type="text"
//             placeholder="Search customers, bills, products, bilti #…"
//             [(ngModel)]="query"
//             (keydown.enter)="runSearch()"
//           />
//         </div>
//         <div class="notif-wrap">
//           <div class="bell" (click)="toggleDropdown()">
//             <i class="fa-solid fa-bell"></i
//             ><span class="dot" *ngIf="hasUnread"></span>
//           </div>
//           <div class="notif-panel" *ngIf="showDropdown">
//             <div class="dropdown-head">
//               <span>Notifications</span>
//               <button class="link-btn" (click)="markAllRead()">
//                 Mark all read
//               </button>
//             </div>
//             <div class="notif-list">
//               <div class="notif-item" *ngFor="let n of notifications">
//                 {{ n.message }}
//                 <div class="t">{{ fmtDateTime(n.createdAt) }}</div>
//               </div>
//               <div class="notif-item muted" *ngIf="!notifications.length">
//                 No notifications yet.
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//     <div
//       class="modal-backdrop"
//       *ngIf="showSearchModal"
//       (click)="closeSearchOnBackdrop($event)"
//     >
//       <div class="modal wide">
//         <div class="modal-head">
//           <h3>Search Results — "{{ query }}"</h3>
//           <button class="modal-close" (click)="showSearchModal = false">
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="modal-body" *ngIf="results">
//           <div class="section-title">
//             Customers ({{ results.customers.length }})
//           </div>
//           <div class="notif-item" *ngFor="let c of results.customers">
//             <strong>{{ c.fullName }}</strong> — {{ c.city }}, {{ c.phone }}
//           </div>
//           <div
//             class="muted"
//             style="font-size:12.5px"
//             *ngIf="!results.customers.length"
//           >
//             No matches.
//           </div>

//           <div class="section-title">
//             Products ({{ results.products.length }})
//           </div>
//           <div class="notif-item" *ngFor="let p of results.products">
//             {{ p.description }} — {{ fmtMoney(p.rate) }}
//           </div>
//           <div
//             class="muted"
//             style="font-size:12.5px"
//             *ngIf="!results.products.length"
//           >
//             No matches.
//           </div>

//           <div class="section-title">Bills ({{ results.bills.length }})</div>
//           <div class="notif-item" *ngFor="let b of results.bills">
//             {{ b.displayId }} — Bilti {{ b.biltiNumber || '—' }}, Driver
//             {{ b.driverName || '—' }}
//           </div>
//           <div
//             class="muted"
//             style="font-size:12.5px"
//             *ngIf="!results.bills.length"
//           >
//             No matches.
//           </div>
//         </div>
//         <div class="modal-foot">
//           <button class="btn btn-outline" (click)="showSearchModal = false">
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class TopbarComponent implements OnInit {
//   meta = PAGE_META['/dashboard'];
//   query = '';
//   showDropdown = false;
//   showSearchModal = false;
//   notifications: AppNotification[] = [];
//   hasUnread = false;
//   results: SearchResults | null = null;
//   fmtDateTime = fmtDateTime;
//   fmtMoney = fmtMoney;

//   constructor(
//     private router: Router,
//     private notificationService: NotificationService,
//     private searchService: SearchService,
//     public layout: LayoutService,
//     private host: ElementRef<HTMLElement>,
//   ) {}

//   /** Clicking anywhere outside the header closes the notifications panel. */
//   @HostListener('document:mousedown', ['$event'])
//   onDocumentMouseDown(e: MouseEvent): void {
//     if (
//       this.showDropdown &&
//       !this.host.nativeElement.contains(e.target as Node)
//     ) {
//       this.showDropdown = false;
//     }
//   }

//   ngOnInit(): void {
//     this.updateMeta(this.router.url);
//     this.router.events
//       .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
//       .subscribe((e) => {
//         this.updateMeta(e.urlAfterRedirects || this.router.url);
//       });
//     this.loadNotifications();
//   }

//   private updateMeta(url: string): void {
//     const path = '/' + url.split('/').filter(Boolean)[0];
//     this.meta = PAGE_META[path] || PAGE_META['/dashboard'];
//   }

//   loadNotifications(): void {
//     this.notificationService.list().subscribe((res) => {
//       this.notifications = res.data;
//       this.hasUnread = res.data.some((n) => !n.read);
//     });
//   }

//   toggleDropdown(): void {
//     this.showDropdown = !this.showDropdown;
//   }

//   markAllRead(): void {
//     this.notificationService.markAllRead().subscribe(() => {
//       this.notifications.forEach((n) => (n.read = true));
//       this.hasUnread = false;
//       this.showDropdown = false;
//     });
//   }

//   runSearch(): void {
//     if (!this.query.trim()) return;
//     this.searchService.search(this.query.trim()).subscribe((res) => {
//       this.results = res.data;
//       this.showSearchModal = true;
//     });
//   }

//   closeSearchOnBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
//       this.showSearchModal = false;
//     }
//   }
// }
// import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, NavigationEnd } from '@angular/router';
// import { filter } from 'rxjs';
// import { NotificationService } from '../../services/notification.service';
// import { SearchService, SearchResults } from '../../services/search.service';
// import { LayoutService } from '../../services/layout.service';
// import { AppNotification } from '../../models';
// import { fmtDateTime, fmtMoney } from '../../shared/format.util';

// const PAGE_META: Record<string, { title: string; crumb: string }> = {
//   '/dashboard': {
//     title: 'Dashboard',
//     crumb: 'Overview of your factory ledger',
//   },
//   '/customers': { title: 'Customers', crumb: 'Manage customer records' },
//   '/products': {
//     title: 'Products & Price',
//     crumb: 'Manage products and pricing policy',
//   },
//   '/newbill': {
//     title: 'Create Bill',
//     crumb: 'Generate a new customer invoice',
//   },
//   '/advances': {
//     title: 'Advance Payments',
//     crumb: 'Track pre-paid customer balances',
//   },
//   '/arrears': { title: 'Arrears', crumb: 'Customers with outstanding dues' },
//   '/payments': { title: 'Payment History', crumb: 'All received payments' },
//   '/billinghistory': {
//     title: 'Billing History',
//     crumb: 'Every bill ever generated',
//   },
//   '/reports': {
//     title: 'Reports',
//     crumb: 'Sales, ledger & outstanding reports',
//   },
//   // topbar.component.ts – add to the page-title map
//   '/monthly': {
//     title: 'Monthly Records',
//     crumb: 'Customer purchases, payments & balances by month',
//   },
//   '/daily-history': {
//     title: 'Daily Customer History',
//     crumb: 'Day-by-day purchases, payments & balance for one customer',
//   },
// };

// @Component({
//   selector: 'app-topbar',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   styles: [
//     `
//       /* The header is pinned by the <app-topbar> host (see app-shell); this
//          makes the same true if the component is ever used on its own. */
//       :host {
//         display: block;
//         position: sticky;
//         top: 0;
//         z-index: 30;
//       }
//       .topbar {
//         position: relative;
//         background: var(--white);
//         border-bottom: 1px solid var(--line);
//         box-shadow: 0 1px 0 rgba(27, 33, 48, 0.04);
//         min-height: 68px;
//         padding: 10px 26px;
//         display: flex;
//         align-items: center;
//         justify-content: space-between;
//         gap: 20px;
//       }
//       .topbar h2 {
//         font-family: var(--font-display);
//         font-size: 19px;
//         font-weight: 600;
//         line-height: 1.25;
//         white-space: nowrap;
//         overflow: hidden;
//         text-overflow: ellipsis;
//       }
//       .topbar .crumbs {
//         font-size: 11.5px;
//         color: var(--ink-faint);
//         margin-top: 2px;
//         white-space: nowrap;
//         overflow: hidden;
//         text-overflow: ellipsis;
//       }
//       .topbar-left {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         min-width: 0;
//         flex: 1 1 auto;
//       }
//       .topbar-left > div:last-child {
//         min-width: 0;
//       }
//       .notif-wrap {
//         position: relative;
//         flex-shrink: 0;
//       }
//       .notif-panel {
//         position: absolute;
//         right: 0;
//         top: calc(100% + 10px);
//         width: 320px;
//         max-width: calc(100vw - 24px);
//         background: var(--white);
//         border: 1px solid var(--line);
//         border-radius: 6px;
//         box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18);
//         z-index: 60;
//         overflow: hidden;
//       }
//       .hamburger {
//         display: none;
//         width: 36px;
//         height: 36px;
//         border-radius: var(--radius);
//         background: var(--paper);
//         border: 1.5px solid var(--line);
//         align-items: center;
//         justify-content: center;
//         cursor: pointer;
//         font-size: 15px;
//         flex-shrink: 0;
//       }
//       .topbar-right {
//         display: flex;
//         align-items: center;
//         gap: 14px;
//         flex: 0 1 auto;
//         min-width: 0;
//       }
//       .search-box {
//         position: relative;
//         width: 280px;
//         min-width: 0;
//       }
//       .search-box input {
//         width: 100%;
//         padding: 8px 12px 8px 32px;
//         border: 1.5px solid var(--line);
//         border-radius: 20px;
//         background: var(--paper);
//         outline: none;
//         font-size: 13px;
//       }
//       .search-box input:focus {
//         border-color: var(--amber);
//         background: var(--white);
//       }
//       .search-box .sic {
//         position: absolute;
//         left: 11px;
//         top: 50%;
//         transform: translateY(-50%);
//         color: var(--ink-faint);
//         font-size: 13px;
//       }
//       .bell {
//         position: relative;
//         width: 36px;
//         height: 36px;
//         border-radius: 50%;
//         background: var(--paper);
//         border: 1.5px solid var(--line);
//         display: flex;
//         align-items: center;
//         justify-content: center;
//         cursor: pointer;
//         font-size: 16px;
//         flex-shrink: 0;
//       }
//       .bell:hover {
//         border-color: var(--amber);
//       }
//       .bell .dot {
//         position: absolute;
//         top: 5px;
//         right: 6px;
//         width: 8px;
//         height: 8px;
//         border-radius: 50%;
//         background: var(--rust);
//         border: 1.5px solid var(--white);
//       }

//       @media (max-width: 900px) {
//         .hamburger {
//           display: flex;
//         }
//         .topbar {
//           padding: 10px 18px;
//           gap: 12px;
//         }
//         .search-box {
//           width: 200px;
//         }
//       }
//       /* Phones: keep everything on ONE row so the pinned header stays slim. */
//       @media (max-width: 640px) {
//         .topbar {
//           min-height: 58px;
//           padding: 8px 12px;
//           gap: 10px;
//           flex-wrap: nowrap;
//         }
//         .topbar h2 {
//           font-size: 15px;
//         }
//         .topbar .crumbs {
//           display: none;
//         }
//         .topbar-left {
//           flex: 0 1 auto;
//           max-width: 46%;
//         }
//         .topbar-right {
//           flex: 1 1 0;
//           gap: 10px;
//         }
//         .search-box {
//           flex: 1 1 0;
//           width: auto;
//         }
//         .notif-panel {
//           position: fixed;
//           right: 12px;
//           left: 12px;
//           top: 62px;
//           width: auto;
//           max-width: none;
//         }
//       }
//     `,
//   ],
//   template: `
//     <div class="topbar">
//       <div class="topbar-left">
//         <button
//           class="hamburger"
//           (click)="layout.toggleSidebar()"
//           aria-label="Toggle menu"
//         >
//           <i class="fa-solid fa-bars"></i>
//         </button>
//         <div>
//           <h2>{{ meta.title }}</h2>
//           <div class="crumbs">{{ meta.crumb }}</div>
//         </div>
//       </div>
//       <div class="topbar-right">
//         <div class="search-box">
//           <span class="sic"><i class="fa-solid fa-magnifying-glass"></i></span>
//           <input
//             type="text"
//             placeholder="Search customers, bills, products, bilti #…"
//             [(ngModel)]="query"
//             (keydown.enter)="runSearch()"
//           />
//         </div>
//         <div class="notif-wrap">
//           <div class="bell" (click)="toggleDropdown()">
//             <i class="fa-solid fa-bell"></i
//             ><span class="dot" *ngIf="hasUnread"></span>
//           </div>
//           <div class="notif-panel" *ngIf="showDropdown">
//             <div class="dropdown-head">
//               <span>Notifications</span>
//               <button class="link-btn" (click)="markAllRead()">
//                 Mark all read
//               </button>
//             </div>
//             <div class="notif-list">
//               <div class="notif-item" *ngFor="let n of notifications">
//                 {{ n.message }}
//                 <div class="t">{{ fmtDateTime(n.createdAt) }}</div>
//               </div>
//               <div class="notif-item muted" *ngIf="!notifications.length">
//                 No notifications yet.
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>

//     <div
//       class="modal-backdrop"
//       *ngIf="showSearchModal"
//       (click)="closeSearchOnBackdrop($event)"
//     >
//       <div class="modal wide">
//         <div class="modal-head">
//           <h3>Search Results — "{{ query }}"</h3>
//           <button class="modal-close" (click)="showSearchModal = false">
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="modal-body" *ngIf="results">
//           <div class="section-title">
//             Customers ({{ results.customers.length }})
//           </div>
//           <div class="notif-item" *ngFor="let c of results.customers">
//             <strong>{{ c.fullName }}</strong> — {{ c.city }}, {{ c.phone }}
//           </div>
//           <div
//             class="muted"
//             style="font-size:12.5px"
//             *ngIf="!results.customers.length"
//           >
//             No matches.
//           </div>

//           <div class="section-title">
//             Products ({{ results.products.length }})
//           </div>
//           <div class="notif-item" *ngFor="let p of results.products">
//             {{ p.description }} — {{ fmtMoney(p.rate) }}
//           </div>
//           <div
//             class="muted"
//             style="font-size:12.5px"
//             *ngIf="!results.products.length"
//           >
//             No matches.
//           </div>

//           <div class="section-title">Bills ({{ results.bills.length }})</div>
//           <div class="notif-item" *ngFor="let b of results.bills">
//             {{ b.displayId }} — Bilti {{ b.biltiNumber || '—' }}, Driver
//             {{ b.driverName || '—' }}
//           </div>
//           <div
//             class="muted"
//             style="font-size:12.5px"
//             *ngIf="!results.bills.length"
//           >
//             No matches.
//           </div>
//         </div>
//         <div class="modal-foot">
//           <button class="btn btn-outline" (click)="showSearchModal = false">
//             Close
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class TopbarComponent implements OnInit {
//   meta = PAGE_META['/dashboard'];
//   query = '';
//   showDropdown = false;
//   showSearchModal = false;
//   notifications: AppNotification[] = [];
//   hasUnread = false;
//   results: SearchResults | null = null;
//   fmtDateTime = fmtDateTime;
//   fmtMoney = fmtMoney;

//   constructor(
//     private router: Router,
//     private notificationService: NotificationService,
//     private searchService: SearchService,
//     public layout: LayoutService,
//     private host: ElementRef<HTMLElement>,
//   ) {}

//   /** Clicking anywhere outside the header closes the notifications panel. */
//   @HostListener('document:mousedown', ['$event'])
//   onDocumentMouseDown(e: MouseEvent): void {
//     if (
//       this.showDropdown &&
//       !this.host.nativeElement.contains(e.target as Node)
//     ) {
//       this.showDropdown = false;
//     }
//   }

//   ngOnInit(): void {
//     this.updateMeta(this.router.url);
//     this.router.events
//       .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
//       .subscribe((e) => {
//         this.updateMeta(e.urlAfterRedirects || this.router.url);
//       });
//     this.loadNotifications();
//   }

//   private updateMeta(url: string): void {
//     const path = '/' + url.split('/').filter(Boolean)[0];
//     this.meta = PAGE_META[path] || PAGE_META['/dashboard'];
//   }

//   loadNotifications(): void {
//     this.notificationService.list().subscribe((res) => {
//       this.notifications = res.data;
//       this.hasUnread = res.data.some((n) => !n.read);
//     });
//   }

//   toggleDropdown(): void {
//     this.showDropdown = !this.showDropdown;
//   }

//   markAllRead(): void {
//     this.notificationService.markAllRead().subscribe(() => {
//       this.notifications.forEach((n) => (n.read = true));
//       this.hasUnread = false;
//       this.showDropdown = false;
//     });
//   }

//   runSearch(): void {
//     if (!this.query.trim()) return;
//     this.searchService.search(this.query.trim()).subscribe((res) => {
//       this.results = res.data;
//       this.showSearchModal = true;
//     });
//   }

//   closeSearchOnBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
//       this.showSearchModal = false;
//     }
//   }
// }

import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { NotificationService } from '../../services/notification.service';
import { SearchService, SearchResults } from '../../services/search.service';
import { LayoutService } from '../../services/layout.service';
import { AppNotification } from '../../models';
import { fmtDateTime, fmtMoney } from '../../shared/format.util';

const PAGE_META: Record<string, { title: string; crumb: string }> = {
  '/dashboard': {
    title: 'Dashboard',
    crumb: 'Overview of your factory ledger',
  },
  '/customers': { title: 'Customers', crumb: 'Manage customer records' },
  '/products': {
    title: 'Products & Price',
    crumb: 'Manage products and pricing policy',
  },
  '/newbill': {
    title: 'Create Bill',
    crumb: 'Generate a new customer invoice',
  },
  '/advances': {
    title: 'Advance Payments',
    crumb: 'Track pre-paid customer balances',
  },
  '/arrears': { title: 'Arrears', crumb: 'Customers with outstanding dues' },
  '/payments': { title: 'Payment History', crumb: 'All received payments' },
  '/billinghistory': {
    title: 'Billing History',
    crumb: 'Every bill ever generated',
  },
  '/reports': {
    title: 'Reports',
    crumb: 'Sales, ledger & outstanding reports',
  },
  // topbar.component.ts – add to the page-title map
  '/monthly': {
    title: 'Monthly Records',
    crumb: 'Customer purchases, payments & balances by month',
  },
  '/suppliers': {
    title: 'Suppliers',
    crumb: 'Supplier records, arrears & advance ledger',
  },
  '/purchase-accounts': {
    title: 'Account Transactions',
    crumb: 'Every payment from our accounts to supplier accounts',
  },
  '/purchase-entry': {
    title: 'Purchase Entry',
    crumb: 'Record a purchase from a supplier',
  },
  '/purchase-daily': {
    title: 'Daily Purchases',
    crumb: 'Purchases and payments for one day',
  },
  '/purchase-history': {
    title: 'Purchase Billing History',
    crumb: 'All purchase invoices',
  },
  '/purchase-payments': {
    title: 'Purchase Payments',
    crumb: 'All payments made to suppliers',
  },
  '/purchase-reports': {
    title: 'Purchase Reports',
    crumb: 'Purchase analytics',
  },
  '/daily-history': {
    title: 'Daily Customer History',
    crumb: 'Day-by-day purchases, payments & balance for one customer',
  },
};

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      /* The header is pinned by the <app-topbar> host (see app-shell); this
         makes the same true if the component is ever used on its own. */
      :host {
        display: block;
        position: sticky;
        top: 0;
        z-index: 30;
      }
      .topbar {
        position: relative;
        background: var(--white);
        border-bottom: 1px solid var(--line);
        box-shadow: 0 1px 0 rgba(27, 33, 48, 0.04);
        min-height: 68px;
        padding: 10px 26px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
      }
      .topbar h2 {
        font-family: var(--font-display);
        font-size: 19px;
        font-weight: 600;
        line-height: 1.25;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .topbar .crumbs {
        font-size: 11.5px;
        color: var(--ink-faint);
        margin-top: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .topbar-left {
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
        flex: 1 1 auto;
      }
      .topbar-left > div:last-child {
        min-width: 0;
      }
      .notif-wrap {
        position: relative;
        flex-shrink: 0;
      }
      .notif-panel {
        position: absolute;
        right: 0;
        top: calc(100% + 10px);
        width: 320px;
        max-width: calc(100vw - 24px);
        background: var(--white);
        border: 1px solid var(--line);
        border-radius: 6px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18);
        z-index: 60;
        overflow: hidden;
      }
      .hamburger {
        display: none;
        width: 36px;
        height: 36px;
        border-radius: var(--radius);
        background: var(--paper);
        border: 1.5px solid var(--line);
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 15px;
        flex-shrink: 0;
      }
      .topbar-right {
        display: flex;
        align-items: center;
        gap: 14px;
        flex: 0 1 auto;
        min-width: 0;
      }
      .search-box {
        position: relative;
        width: 280px;
        min-width: 0;
      }
      .search-box input {
        width: 100%;
        padding: 8px 12px 8px 32px;
        border: 1.5px solid var(--line);
        border-radius: 20px;
        background: var(--paper);
        outline: none;
        font-size: 13px;
      }
      .search-box input:focus {
        border-color: var(--amber);
        background: var(--white);
      }
      .search-box .sic {
        position: absolute;
        left: 11px;
        top: 50%;
        transform: translateY(-50%);
        color: var(--ink-faint);
        font-size: 13px;
      }
      .bell {
        position: relative;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: var(--paper);
        border: 1.5px solid var(--line);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        font-size: 16px;
        flex-shrink: 0;
      }
      .bell:hover {
        border-color: var(--amber);
      }
      .bell .dot {
        position: absolute;
        top: 5px;
        right: 6px;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--rust);
        border: 1.5px solid var(--white);
      }

      @media (max-width: 900px) {
        .hamburger {
          display: flex;
        }
        .topbar {
          padding: 10px 18px;
          gap: 12px;
        }
        .search-box {
          width: 200px;
        }
      }
      /* Phones: keep everything on ONE row so the pinned header stays slim. */
      @media (max-width: 640px) {
        .topbar {
          min-height: 58px;
          padding: 8px 12px;
          gap: 10px;
          flex-wrap: nowrap;
        }
        .topbar h2 {
          font-size: 15px;
        }
        .topbar .crumbs {
          display: none;
        }
        .topbar-left {
          flex: 0 1 auto;
          max-width: 46%;
        }
        .topbar-right {
          flex: 1 1 0;
          gap: 10px;
        }
        .search-box {
          flex: 1 1 0;
          width: auto;
        }
        .notif-panel {
          position: fixed;
          right: 12px;
          left: 12px;
          top: 62px;
          width: auto;
          max-width: none;
        }
      }
    `,
  ],
  template: `
    <div class="topbar">
      <div class="topbar-left">
        <button
          class="hamburger"
          (click)="layout.toggleSidebar()"
          aria-label="Toggle menu"
        >
          <i class="fa-solid fa-bars"></i>
        </button>
        <div>
          <h2>{{ meta.title }}</h2>
          <div class="crumbs">{{ meta.crumb }}</div>
        </div>
      </div>
      <div class="topbar-right">
        <div class="search-box">
          <span class="sic"><i class="fa-solid fa-magnifying-glass"></i></span>
          <input
            type="text"
            placeholder="Search customers, bills, products, bilti #…"
            [(ngModel)]="query"
            (keydown.enter)="runSearch()"
          />
        </div>
        <div class="notif-wrap">
          <div class="bell" (click)="toggleDropdown()">
            <i class="fa-solid fa-bell"></i
            ><span class="dot" *ngIf="hasUnread"></span>
          </div>
          <div class="notif-panel" *ngIf="showDropdown">
            <div class="dropdown-head">
              <span>Notifications</span>
              <button class="link-btn" (click)="markAllRead()">
                Mark all read
              </button>
            </div>
            <div class="notif-list">
              <div class="notif-item" *ngFor="let n of notifications">
                {{ n.message }}
                <div class="t">{{ fmtDateTime(n.createdAt) }}</div>
              </div>
              <div class="notif-item muted" *ngIf="!notifications.length">
                No notifications yet.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="modal-backdrop"
      *ngIf="showSearchModal"
      (click)="closeSearchOnBackdrop($event)"
    >
      <div class="modal wide">
        <div class="modal-head">
          <h3>Search Results — "{{ query }}"</h3>
          <button class="modal-close" (click)="showSearchModal = false">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="modal-body" *ngIf="results">
          <div class="section-title">
            Customers ({{ results.customers.length }})
          </div>
          <div class="notif-item" *ngFor="let c of results.customers">
            <strong>{{ c.fullName }}</strong> — {{ c.city }}, {{ c.phone }}
          </div>
          <div
            class="muted"
            style="font-size:12.5px"
            *ngIf="!results.customers.length"
          >
            No matches.
          </div>

          <div class="section-title">
            Products ({{ results.products.length }})
          </div>
          <div class="notif-item" *ngFor="let p of results.products">
            {{ p.description }} — {{ fmtMoney(p.rate) }}
          </div>
          <div
            class="muted"
            style="font-size:12.5px"
            *ngIf="!results.products.length"
          >
            No matches.
          </div>

          <div class="section-title">Bills ({{ results.bills.length }})</div>
          <div class="notif-item" *ngFor="let b of results.bills">
            {{ b.displayId }} — Bilti {{ b.biltiNumber || '—' }}, Driver
            {{ b.driverName || '—' }}
          </div>
          <div
            class="muted"
            style="font-size:12.5px"
            *ngIf="!results.bills.length"
          >
            No matches.
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-outline" (click)="showSearchModal = false">
            Close
          </button>
        </div>
      </div>
    </div>
  `,
})
export class TopbarComponent implements OnInit {
  meta = PAGE_META['/dashboard'];
  query = '';
  showDropdown = false;
  showSearchModal = false;
  notifications: AppNotification[] = [];
  hasUnread = false;
  results: SearchResults | null = null;
  fmtDateTime = fmtDateTime;
  fmtMoney = fmtMoney;

  constructor(
    private router: Router,
    private notificationService: NotificationService,
    private searchService: SearchService,
    public layout: LayoutService,
    private host: ElementRef<HTMLElement>,
  ) {}

  /** Clicking anywhere outside the header closes the notifications panel. */
  @HostListener('document:mousedown', ['$event'])
  onDocumentMouseDown(e: MouseEvent): void {
    if (
      this.showDropdown &&
      !this.host.nativeElement.contains(e.target as Node)
    ) {
      this.showDropdown = false;
    }
  }

  ngOnInit(): void {
    this.updateMeta(this.router.url);
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.updateMeta(e.urlAfterRedirects || this.router.url);
      });
    this.loadNotifications();
  }

  private updateMeta(url: string): void {
    const path = '/' + url.split('/').filter(Boolean)[0];
    this.meta = PAGE_META[path] || PAGE_META['/dashboard'];
  }

  loadNotifications(): void {
    this.notificationService.list().subscribe((res) => {
      this.notifications = res.data;
      this.hasUnread = res.data.some((n) => !n.read);
    });
  }

  toggleDropdown(): void {
    this.showDropdown = !this.showDropdown;
  }

  markAllRead(): void {
    this.notificationService.markAllRead().subscribe(() => {
      this.notifications.forEach((n) => (n.read = true));
      this.hasUnread = false;
      this.showDropdown = false;
    });
  }

  runSearch(): void {
    if (!this.query.trim()) return;
    this.searchService.search(this.query.trim()).subscribe((res) => {
      this.results = res.data;
      this.showSearchModal = true;
    });
  }

  closeSearchOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.showSearchModal = false;
    }
  }
}
