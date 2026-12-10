// import { Routes } from '@angular/router';
// import { authGuard, authChildGuard, guestGuard } from './guards/auth.guard';
// import { AppShellComponent } from './components/app-shell/app-shell.component';

// export const routes: Routes = [
//   {
//     path: 'login',
//     canActivate: [guestGuard],
//     loadComponent: () =>
//       import('./pages/login/login.component').then((m) => m.LoginComponent),
//   },
//   {
//     path: '',
//     component: AppShellComponent,
//     canActivate: [authGuard],
//     canActivateChild: [authChildGuard],
//     children: [
//       { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
//       {
//         path: 'dashboard',
//         loadComponent: () =>
//           import('./pages/dashboard/dashboard.component').then(
//             (m) => m.DashboardComponent,
//           ),
//       },
//       {
//         path: 'customers',
//         loadComponent: () =>
//           import('./pages/customers/customers.component').then(
//             (m) => m.CustomersComponent,
//           ),
//       },
//       {
//         path: 'products',
//         loadComponent: () =>
//           import('./pages/products/products.component').then(
//             (m) => m.ProductsComponent,
//           ),
//       },
//       {
//         path: 'newbill',
//         loadComponent: () =>
//           import('./pages/new-bill/new-bill.component').then(
//             (m) => m.NewBillComponent,
//           ),
//       },
//       {
//         path: 'newbill/:id',
//         loadComponent: () =>
//           import('./pages/new-bill/new-bill.component').then(
//             (m) => m.NewBillComponent,
//           ),
//       },
//       {
//         path: 'advances',
//         loadComponent: () =>
//           import('./pages/advances/advances.component').then(
//             (m) => m.AdvancesComponent,
//           ),
//       },
//       {
//         path: 'arrears',
//         loadComponent: () =>
//           import('./pages/arrears/arrears.component').then(
//             (m) => m.ArrearsComponent,
//           ),
//       },
//       {
//         path: 'payments',
//         loadComponent: () =>
//           import('./pages/payment-history/payment-history.component').then(
//             (m) => m.PaymentHistoryComponent,
//           ),
//       },
//       {
//         path: 'billinghistory',
//         loadComponent: () =>
//           import('./pages/billing-history/billing-history.component').then(
//             (m) => m.BillingHistoryComponent,
//           ),
//       },
//       {
//         path: 'reports',
//         loadComponent: () =>
//           import('./pages/reports/reports.component').then(
//             (m) => m.ReportsComponent,
//           ),
//       },
//       {
//         path: 'monthly',
//         loadComponent: () =>
//           import('./pages/monthly-records/monthly-records.component').then(
//             (m) => m.MonthlyRecordsComponent,
//           ),
//       },
//       {
//         path: 'daily-history',
//         loadComponent: () =>
//           import('./pages/daily-history/daily-history.component').then(
//             (m) => m.DailyHistoryComponent,
//           ),
//       },
//     ],
//   },
//   { path: '**', redirectTo: '' },
// ];

import { Routes } from '@angular/router';
import { authGuard, authChildGuard, guestGuard } from './guards/auth.guard';
import { AppShellComponent } from './components/app-shell/app-shell.component';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '',
    component: AppShellComponent,
    canActivate: [authGuard],
    canActivateChild: [authChildGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/dashboard/dashboard.component').then(
            (m) => m.DashboardComponent,
          ),
      },
      {
        path: 'customers',
        loadComponent: () =>
          import('./pages/customers/customers.component').then(
            (m) => m.CustomersComponent,
          ),
      },
      {
        path: 'products',
        loadComponent: () =>
          import('./pages/products/products.component').then(
            (m) => m.ProductsComponent,
          ),
      },
      {
        path: 'newbill',
        loadComponent: () =>
          import('./pages/new-bill/new-bill.component').then(
            (m) => m.NewBillComponent,
          ),
      },
      {
        path: 'newbill/:id',
        loadComponent: () =>
          import('./pages/new-bill/new-bill.component').then(
            (m) => m.NewBillComponent,
          ),
      },
      {
        path: 'advances',
        loadComponent: () =>
          import('./pages/advances/advances.component').then(
            (m) => m.AdvancesComponent,
          ),
      },
      {
        path: 'arrears',
        loadComponent: () =>
          import('./pages/arrears/arrears.component').then(
            (m) => m.ArrearsComponent,
          ),
      },
      {
        path: 'payments',
        loadComponent: () =>
          import('./pages/payment-history/payment-history.component').then(
            (m) => m.PaymentHistoryComponent,
          ),
      },
      {
        path: 'billinghistory',
        loadComponent: () =>
          import('./pages/billing-history/billing-history.component').then(
            (m) => m.BillingHistoryComponent,
          ),
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./pages/reports/reports.component').then(
            (m) => m.ReportsComponent,
          ),
      },
      {
        path: 'monthly',
        loadComponent: () =>
          import('./pages/monthly-records/monthly-records.component').then(
            (m) => m.MonthlyRecordsComponent,
          ),
      },
      {
        path: 'daily-history',
        loadComponent: () =>
          import('./pages/daily-history/daily-history.component').then(
            (m) => m.DailyHistoryComponent,
          ),
      },
      {
        path: 'suppliers',
        loadComponent: () =>
          import('./pages/purchase/suppliers.component').then(
            (m) => m.SuppliersComponent,
          ),
      },
      {
        path: 'purchase-accounts',
        loadComponent: () =>
          import('./pages/purchase/purchase-accounts.component').then(
            (m) => m.PurchaseAccountsComponent,
          ),
      },
      {
        path: 'purchase-entry',
        loadComponent: () =>
          import('./pages/purchase/purchase-entry.component').then(
            (m) => m.PurchaseEntryComponent,
          ),
      },
      {
        path: 'purchase-entry/:id',
        loadComponent: () =>
          import('./pages/purchase/purchase-entry.component').then(
            (m) => m.PurchaseEntryComponent,
          ),
      },
      {
        path: 'purchase-daily',
        loadComponent: () =>
          import('./pages/purchase/purchase-daily.component').then(
            (m) => m.PurchaseDailyComponent,
          ),
      },
      {
        path: 'purchase-history',
        loadComponent: () =>
          import('./pages/purchase/purchase-history.component').then(
            (m) => m.PurchaseHistoryComponent,
          ),
      },
      {
        path: 'purchase-payments',
        loadComponent: () =>
          import('./pages/purchase/purchase-payments.component').then(
            (m) => m.PurchasePaymentsComponent,
          ),
      },
      {
        path: 'purchase-reports',
        loadComponent: () =>
          import('./pages/purchase/purchase-reports.component').then(
            (m) => m.PurchaseReportsComponent,
          ),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
