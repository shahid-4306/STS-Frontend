// import { Injectable } from '@angular/core';
// import { HttpClient, HttpParams } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { environment } from '../../environments/environment';
// import { ApiResponse } from '../models';
// import {
//   LedgerRow,
//   PaymentInput,
//   PurchaseAccount,
//   PurchaseContext,
//   PurchaseDaily,
//   PurchaseInvoice,
//   PurchasePaymentRec,
//   PurchaseSummary,
//   Supplier,
//   SupplierLedger,
// } from '../models/purchase.models';

// type Q = Record<string, string | undefined | null>;
// const params = (q: Q = {}) => {
//   let p = new HttpParams();
//   for (const [k, v] of Object.entries(q))
//     if (v !== undefined && v !== null && v !== '') p = p.set(k, v);
//   return p;
// };

// /** One service for the whole Purchase module. Every call hits the real backend; nothing is cached or hard-coded. */
// @Injectable({ providedIn: 'root' })
// export class PurchaseService {
//   private api = environment.apiUrl;
//   constructor(private http: HttpClient) {}

//   /* suppliers */
//   suppliers(q = ''): Observable<ApiResponse<Supplier[]>> {
//     return this.http.get<ApiResponse<Supplier[]>>(`${this.api}/suppliers`, {
//       params: params({ q }),
//     });
//   }
//   createSupplier(body: any): Observable<ApiResponse<Supplier>> {
//     return this.http.post<ApiResponse<Supplier>>(`${this.api}/suppliers`, body);
//   }
//   updateSupplier(id: string, body: any): Observable<ApiResponse<Supplier>> {
//     return this.http.put<ApiResponse<Supplier>>(
//       `${this.api}/suppliers/${id}`,
//       body,
//     );
//   }
//   deleteSupplier(id: string) {
//     return this.http.delete<ApiResponse<any>>(`${this.api}/suppliers/${id}`);
//   }
//   ledger(id: string, q: Q = {}): Observable<ApiResponse<SupplierLedger>> {
//     return this.http.get<ApiResponse<SupplierLedger>>(
//       `${this.api}/suppliers/${id}/ledger`,
//       { params: params(q) },
//     );
//   }
//   addAdjustment(
//     id: string,
//     body: { kind: string; amount: number; date: string; remarks: string },
//   ) {
//     return this.http.post<ApiResponse<any>>(
//       `${this.api}/suppliers/${id}/adjustments`,
//       body,
//     );
//   }
//   deleteAdjustment(id: string, entryId: string) {
//     return this.http.delete<ApiResponse<Supplier>>(
//       `${this.api}/suppliers/${id}/adjustments/${entryId}`,
//     );
//   }

//   /* accounts */
//   accounts(q: Q = {}): Observable<ApiResponse<PurchaseAccount[]>> {
//     return this.http.get<ApiResponse<PurchaseAccount[]>>(
//       `${this.api}/purchase-accounts`,
//       { params: params(q) },
//     );
//   }
//   createAccount(body: any): Observable<ApiResponse<PurchaseAccount>> {
//     return this.http.post<ApiResponse<PurchaseAccount>>(
//       `${this.api}/purchase-accounts`,
//       body,
//     );
//   }
//   updateAccount(
//     id: string,
//     body: any,
//   ): Observable<ApiResponse<PurchaseAccount>> {
//     return this.http.put<ApiResponse<PurchaseAccount>>(
//       `${this.api}/purchase-accounts/${id}`,
//       body,
//     );
//   }
//   deleteAccount(id: string) {
//     return this.http.delete<ApiResponse<any>>(
//       `${this.api}/purchase-accounts/${id}`,
//     );
//   }

//   /* purchases */
//   context(supplierId: string): Observable<ApiResponse<PurchaseContext>> {
//     return this.http.get<ApiResponse<PurchaseContext>>(
//       `${this.api}/purchases/context/${supplierId}`,
//     );
//   }
//   purchases(
//     q: Q = {},
//   ): Observable<
//     ApiResponse<{
//       purchases: PurchaseInvoice[];
//       truncated: boolean;
//       totals: { count: number; subtotal: number; paid: number };
//     }>
//   > {
//     return this.http.get<any>(`${this.api}/purchases`, { params: params(q) });
//   }
//   purchase(id: string): Observable<ApiResponse<PurchaseInvoice>> {
//     return this.http.get<ApiResponse<PurchaseInvoice>>(
//       `${this.api}/purchases/${id}`,
//     );
//   }
//   createPurchase(body: any): Observable<ApiResponse<PurchaseInvoice>> {
//     return this.http.post<ApiResponse<PurchaseInvoice>>(
//       `${this.api}/purchases`,
//       body,
//     );
//   }
//   updatePurchase(
//     id: string,
//     body: any,
//   ): Observable<ApiResponse<PurchaseInvoice>> {
//     return this.http.put<ApiResponse<PurchaseInvoice>>(
//       `${this.api}/purchases/${id}`,
//       body,
//     );
//   }
//   deletePurchase(id: string) {
//     return this.http.delete<ApiResponse<any>>(`${this.api}/purchases/${id}`);
//   }

//   /* payments */
//   payments(
//     q: Q = {},
//   ): Observable<
//     ApiResponse<{
//       payments: PurchasePaymentRec[];
//       total: number;
//       count: number;
//       truncated: boolean;
//     }>
//   > {
//     return this.http.get<any>(`${this.api}/purchase-payments`, {
//       params: params(q),
//     });
//   }
//   addPayment(purchaseId: string, p: PaymentInput, requestId: string) {
//     return this.http.post<ApiResponse<{ purchase: PurchaseInvoice }>>(
//       `${this.api}/purchase-payments`,
//       { purchaseId, ...p, requestId },
//     );
//   }
//   updatePayment(id: string, p: PaymentInput) {
//     return this.http.put<ApiResponse<{ purchase: PurchaseInvoice }>>(
//       `${this.api}/purchase-payments/${id}`,
//       p,
//     );
//   }
//   deletePayment(id: string) {
//     return this.http.delete<ApiResponse<{ purchase: PurchaseInvoice }>>(
//       `${this.api}/purchase-payments/${id}`,
//     );
//   }

//   /* reports */
//   daily(date: string, supplierId = ''): Observable<ApiResponse<PurchaseDaily>> {
//     return this.http.get<ApiResponse<PurchaseDaily>>(
//       `${this.api}/purchase-reports/daily`,
//       { params: params({ date, supplierId }) },
//     );
//   }
//   summary(q: Q = {}): Observable<ApiResponse<PurchaseSummary>> {
//     return this.http.get<ApiResponse<PurchaseSummary>>(
//       `${this.api}/purchase-reports/summary`,
//       { params: params(q) },
//     );
//   }
//   exportXlsx(q: Q = {}): Observable<Blob> {
//     return this.http.get(`${this.api}/purchase-reports/export`, {
//       params: params(q),
//       responseType: 'blob',
//     });
//   }
// }

// export type { LedgerRow };

// /** New random key per form session so a double click can never save twice. */
// export function newRequestId(): string {
//   return (crypto as any)?.randomUUID
//     ? crypto.randomUUID()
//     : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
// }

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse } from '../models';
import {
  AccountTransactionList,
  LedgerRow,
  PaymentInput,
  PurchaseAccount,
  PurchaseContext,
  PurchaseDaily,
  PurchaseInvoice,
  PurchasePaymentRec,
  PurchaseSummary,
  Supplier,
  SupplierLedger,
} from '../models/purchase.models';

type Q = Record<string, string | undefined | null>;
const params = (q: Q = {}) => {
  let p = new HttpParams();
  for (const [k, v] of Object.entries(q))
    if (v !== undefined && v !== null && v !== '') p = p.set(k, v);
  return p;
};

/** One service for the whole Purchase module. Every call hits the real backend; nothing is cached or hard-coded. */
@Injectable({ providedIn: 'root' })
export class PurchaseService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  /* suppliers */
  suppliers(q = ''): Observable<ApiResponse<Supplier[]>> {
    return this.http.get<ApiResponse<Supplier[]>>(`${this.api}/suppliers`, {
      params: params({ q }),
    });
  }
  createSupplier(body: any): Observable<ApiResponse<Supplier>> {
    return this.http.post<ApiResponse<Supplier>>(`${this.api}/suppliers`, body);
  }
  updateSupplier(id: string, body: any): Observable<ApiResponse<Supplier>> {
    return this.http.put<ApiResponse<Supplier>>(
      `${this.api}/suppliers/${id}`,
      body,
    );
  }
  deleteSupplier(id: string) {
    return this.http.delete<ApiResponse<any>>(`${this.api}/suppliers/${id}`);
  }
  ledger(id: string, q: Q = {}): Observable<ApiResponse<SupplierLedger>> {
    return this.http.get<ApiResponse<SupplierLedger>>(
      `${this.api}/suppliers/${id}/ledger`,
      { params: params(q) },
    );
  }
  addAdjustment(
    id: string,
    body: { kind: string; amount: number; date: string; remarks: string },
  ) {
    return this.http.post<ApiResponse<any>>(
      `${this.api}/suppliers/${id}/adjustments`,
      body,
    );
  }
  deleteAdjustment(id: string, entryId: string) {
    return this.http.delete<ApiResponse<Supplier>>(
      `${this.api}/suppliers/${id}/adjustments/${entryId}`,
    );
  }

  /* accounts */
  accounts(q: Q = {}): Observable<ApiResponse<PurchaseAccount[]>> {
    return this.http.get<ApiResponse<PurchaseAccount[]>>(
      `${this.api}/purchase-accounts`,
      { params: params(q) },
    );
  }
  createAccount(body: any): Observable<ApiResponse<PurchaseAccount>> {
    return this.http.post<ApiResponse<PurchaseAccount>>(
      `${this.api}/purchase-accounts`,
      body,
    );
  }
  updateAccount(
    id: string,
    body: any,
  ): Observable<ApiResponse<PurchaseAccount>> {
    return this.http.put<ApiResponse<PurchaseAccount>>(
      `${this.api}/purchase-accounts/${id}`,
      body,
    );
  }
  deleteAccount(id: string) {
    return this.http.delete<ApiResponse<any>>(
      `${this.api}/purchase-accounts/${id}`,
    );
  }

  /* purchases */
  context(supplierId: string): Observable<ApiResponse<PurchaseContext>> {
    return this.http.get<ApiResponse<PurchaseContext>>(
      `${this.api}/purchases/context/${supplierId}`,
    );
  }
  purchases(q: Q = {}): Observable<
    ApiResponse<{
      purchases: PurchaseInvoice[];
      truncated: boolean;
      totals: { count: number; subtotal: number; paid: number };
    }>
  > {
    return this.http.get<any>(`${this.api}/purchases`, { params: params(q) });
  }
  purchase(id: string): Observable<ApiResponse<PurchaseInvoice>> {
    return this.http.get<ApiResponse<PurchaseInvoice>>(
      `${this.api}/purchases/${id}`,
    );
  }
  createPurchase(body: any): Observable<ApiResponse<PurchaseInvoice>> {
    return this.http.post<ApiResponse<PurchaseInvoice>>(
      `${this.api}/purchases`,
      body,
    );
  }
  updatePurchase(
    id: string,
    body: any,
  ): Observable<ApiResponse<PurchaseInvoice>> {
    return this.http.put<ApiResponse<PurchaseInvoice>>(
      `${this.api}/purchases/${id}`,
      body,
    );
  }
  deletePurchase(id: string) {
    return this.http.delete<ApiResponse<any>>(`${this.api}/purchases/${id}`);
  }

  /* payments */
  payments(q: Q = {}): Observable<ApiResponse<AccountTransactionList>> {
    return this.http.get<any>(`${this.api}/purchase-payments`, {
      params: params(q),
    });
  }
  addPayment(purchaseId: string, p: PaymentInput, requestId: string) {
    return this.http.post<ApiResponse<{ purchase: PurchaseInvoice }>>(
      `${this.api}/purchase-payments`,
      { purchaseId, ...p, requestId },
    );
  }
  updatePayment(id: string, p: PaymentInput) {
    return this.http.put<ApiResponse<{ purchase: PurchaseInvoice }>>(
      `${this.api}/purchase-payments/${id}`,
      p,
    );
  }
  deletePayment(id: string) {
    return this.http.delete<ApiResponse<{ purchase: PurchaseInvoice }>>(
      `${this.api}/purchase-payments/${id}`,
    );
  }

  /* reports */
  daily(date: string, supplierId = ''): Observable<ApiResponse<PurchaseDaily>> {
    return this.http.get<ApiResponse<PurchaseDaily>>(
      `${this.api}/purchase-reports/daily`,
      { params: params({ date, supplierId }) },
    );
  }
  summary(q: Q = {}): Observable<ApiResponse<PurchaseSummary>> {
    return this.http.get<ApiResponse<PurchaseSummary>>(
      `${this.api}/purchase-reports/summary`,
      { params: params(q) },
    );
  }
  exportXlsx(q: Q = {}): Observable<Blob> {
    return this.http.get(`${this.api}/purchase-reports/export`, {
      params: params(q),
      responseType: 'blob',
    });
  }
}

export type { LedgerRow };

/** New random key per form session so a double click can never save twice. */
export function newRequestId(): string {
  return (crypto as any)?.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
