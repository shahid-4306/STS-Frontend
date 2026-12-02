// import { Injectable } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';
// import { environment } from '../../environments/environment';
// import { ApiResponse, Customer } from '../models';

// @Injectable({ providedIn: 'root' })
// export class CustomerService {
//   private baseUrl = `${environment.apiUrl}/customers`;

//   constructor(private http: HttpClient) {}

//   list(q = ''): Observable<ApiResponse<Customer[]>> {
//     return this.http.get<ApiResponse<Customer[]>>(this.baseUrl, { params: q ? { q } : {} });
//   }

//   get(id: string): Observable<ApiResponse<Customer>> {
//     return this.http.get<ApiResponse<Customer>>(`${this.baseUrl}/${id}`);
//   }

//   create(payload: Partial<Customer>): Observable<ApiResponse<Customer>> {
//     return this.http.post<ApiResponse<Customer>>(this.baseUrl, payload);
//   }

//   update(id: string, payload: Partial<Customer>): Observable<ApiResponse<Customer>> {
//     return this.http.put<ApiResponse<Customer>>(`${this.baseUrl}/${id}`, payload);
//   }

//   delete(id: string): Observable<ApiResponse<null>> {
//     return this.http.delete<ApiResponse<null>>(`${this.baseUrl}/${id}`);
//   }
// }

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, shareReplay, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { ApiResponse, Customer } from '../models';

/** How long the shared customer list is reused before it is fetched again. */
const CACHE_TTL_MS = 60_000;

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private baseUrl = `${environment.apiUrl}/customers`;

  /**
   * One shared copy of the full customer list. Every customer dropdown and
   * every page that only needs to look up a customer's name/city/phone reads
   * from it, so opening a dropdown (or navigating between pages) no longer
   * fires a new API request each time.
   */
  private cache$?: Observable<ApiResponse<Customer[]>>;
  private cachedAt = 0;

  constructor(private http: HttpClient) {}

  /**
   * Live (uncached) request. With no search text the result also refreshes the
   * shared list, so pages that need always-fresh figures (e.g. Arrears, which
   * shows outstanding balances) keep the dropdowns up to date at no extra cost.
   */
  list(q = ''): Observable<ApiResponse<Customer[]>> {
    const req$ = this.http.get<ApiResponse<Customer[]>>(this.baseUrl, {
      params: q ? { q } : {},
    });
    return q ? req$ : req$.pipe(tap((res) => this.prime(res)));
  }

  /**
   * Full customer list for dropdowns / lookups. Served from the shared copy
   * (max 60 s old, and dropped immediately after any add / edit / delete);
   * concurrent callers share a single in-flight request.
   */
  all(forceRefresh = false): Observable<ApiResponse<Customer[]>> {
    const fresh = !!this.cache$ && Date.now() - this.cachedAt < CACHE_TTL_MS;
    if (!forceRefresh && fresh) return this.cache$!;

    this.cachedAt = Date.now();
    const shared$ = this.http
      .get<ApiResponse<Customer[]>>(this.baseUrl)
      .pipe(shareReplay({ bufferSize: 1, refCount: false }));
    this.cache$ = shared$;
    // A failed request must not be remembered, or the dropdown would stay empty.
    shared$.subscribe({
      error: () => {
        if (this.cache$ === shared$) this.invalidate();
      },
    });
    return shared$;
  }

  /** Forget the shared list so the next `all()` call fetches fresh data. */
  invalidate(): void {
    this.cache$ = undefined;
    this.cachedAt = 0;
  }

  private prime(res: ApiResponse<Customer[]>): void {
    this.cache$ = of(res);
    this.cachedAt = Date.now();
  }

  get(id: string): Observable<ApiResponse<Customer>> {
    return this.http.get<ApiResponse<Customer>>(`${this.baseUrl}/${id}`);
  }

  create(payload: Partial<Customer>): Observable<ApiResponse<Customer>> {
    return this.http
      .post<ApiResponse<Customer>>(this.baseUrl, payload)
      .pipe(tap(() => this.invalidate()));
  }

  update(
    id: string,
    payload: Partial<Customer>,
  ): Observable<ApiResponse<Customer>> {
    return this.http
      .put<ApiResponse<Customer>>(`${this.baseUrl}/${id}`, payload)
      .pipe(tap(() => this.invalidate()));
  }

  delete(id: string): Observable<ApiResponse<null>> {
    return this.http
      .delete<ApiResponse<null>>(`${this.baseUrl}/${id}`)
      .pipe(tap(() => this.invalidate()));
  }
}
