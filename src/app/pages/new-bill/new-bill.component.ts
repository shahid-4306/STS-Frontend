// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { ActivatedRoute, Router } from '@angular/router';
// // import { forkJoin } from 'rxjs';
// // import { CustomerService } from '../../services/customer.service';
// // import { ProductService } from '../../services/product.service';
// // import { BillService } from '../../services/bill.service';
// // import { PaymentService } from '../../services/payment.service';
// // import { ToastService } from '../../services/toast.service';
// // import { Customer, Product, Bill, BillItem, BillGroup } from '../../models';
// // import { fmtMoney, todayIso } from '../../shared/format.util';
// // import { InvoicePreviewComponent } from '../../components/invoice-preview/invoice-preview.component';
// // import { ProductSelectComponent } from '../../components/product-select/product-select.component';
// // import { calcTotalQty, fmtQty } from '../../shared/bill-groups.util';

// // /** Today's date (YYYY-MM-DD) in the user's own timezone, for the Received Date picker. */
// // function localTodayIso(): string {
// //   return new Date().toLocaleDateString('en-CA');
// // }

// // interface DraftItem {
// //   rowId: string;
// //   productId: string;
// //   packets: number;
// //   groupId: string;
// //   savedSnapshot?: {
// //     productName: string;
// //     qtyPerPacket: string;
// //     type: string;
// //     unitPrice: number;
// //   };
// // }

// // function newRequestId(): string {
// //   const c: any = (globalThis as any).crypto;
// //   if (c && typeof c.randomUUID === 'function') return c.randomUUID();
// //   return (
// //     'req-' +
// //     Date.now().toString(36) +
// //     '-' +
// //     Math.random().toString(36).slice(2, 10)
// //   );
// // }

// // @Component({
// //   selector: 'app-new-bill',
// //   standalone: true,
// //   imports: [
// //     CommonModule,
// //     FormsModule,
// //     InvoicePreviewComponent,
// //     ProductSelectComponent,
// //   ],
// //   template: `
// //     <div *ngIf="loadingBill" class="empty-state">
// //       <div class="ic"><i class="fa-solid fa-spinner fa-spin"></i></div>
// //       Loading bill…
// //     </div>

// //     <ng-container *ngIf="!loadingBill">
// //       <div class="steps">
// //         <div class="step" [class.active]="step === 1" [class.done]="step > 1">
// //           <span class="n">1</span>Order Header
// //         </div>
// //         <div class="step" [class.active]="step === 2" [class.done]="step > 2">
// //           <span class="n">2</span>Products
// //         </div>
// //         <div class="step" [class.active]="step === 3">
// //           <span class="n">3</span>Billing Summary
// //         </div>
// //       </div>

// //       <!-- STEP 1: ORDER HEADER -->
// //       <ng-container *ngIf="step === 1">
// //         <div class="panel">
// //           <div class="panel-head"><h3>Order Header</h3></div>
// //           <div class="panel-body pad">
// //             <div class="form-grid">
// //               <div class="field full">
// //                 <label>Select Customer</label>
// //                 <select
// //                   [(ngModel)]="customerId"
// //                   (ngModelChange)="onCustomerChange()"
// //                   [disabled]="editMode"
// //                 >
// //                   <option value="" *ngIf="customers.length">
// //                     — Choose customer —
// //                   </option>
// //                   <option value="" *ngIf="!customers.length" disabled>
// //                     No customers found — add one first
// //                   </option>
// //                   <option *ngFor="let c of customers" [value]="c._id">
// //                     {{ c.fullName }} — {{ c.city }}
// //                   </option>
// //                 </select>
// //               </div>
// //             </div>
// //             <div class="grid-3" style="margin-top:4px;">
// //               <div class="field">
// //                 <label>Customer Name</label
// //                 ><input disabled [value]="selectedCustomer()?.fullName || ''" />
// //               </div>
// //               <div class="field">
// //                 <label>Phone Number</label
// //                 ><input disabled [value]="selectedCustomer()?.phone || ''" />
// //               </div>
// //               <div class="field">
// //                 <label>City</label
// //                 ><input disabled [value]="selectedCustomer()?.city || ''" />
// //               </div>
// //             </div>
// //             <div
// //               class="field"
// //               *ngIf="customerId"
// //               style="max-width:280px;margin-top:4px;"
// //             >
// //               <label
// //                 >Existing Arrears
// //                 <span class="badge badge-due" *ngIf="loadingArrears"
// //                   >checking…</span
// //                 ></label
// //               >
// //               <input
// //                 disabled
// //                 [value]="fmtMoney(previousArrears)"
// //                 style="font-family:var(--font-mono);font-weight:600;"
// //               />
// //               <div class="hint">
// //                 Fetched automatically for this customer — carried forward into
// //                 this bill's summary.
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <div class="panel">
// //           <div class="panel-head"><h3>Delivery Information</h3></div>
// //           <div class="panel-body pad">
// //             <div class="grid-3">
// //               <div class="field">
// //                 <label>Bilti Number</label
// //                 ><input [(ngModel)]="biltiNumber" placeholder="e.g. BL-4471" />
// //               </div>
// //               <div class="field">
// //                 <label>Driver Name</label
// //                 ><input
// //                   [(ngModel)]="driverName"
// //                   placeholder="e.g. Naseer Ahmed"
// //                 />
// //               </div>
// //               <div class="field">
// //                 <label>Driver Phone Number</label
// //                 ><input [(ngModel)]="driverPhone" placeholder="03xx-xxxxxxx" />
// //               </div>
// //             </div>
// //             <div class="field" style="margin-top:14px;max-width:220px;">
// //               <label>Bill Date</label><input type="date" [(ngModel)]="date" />
// //             </div>
// //           </div>
// //         </div>
// //         <div style="display:flex;justify-content:flex-end;gap:10px;">
// //           <button class="btn btn-outline" (click)="cancel()">Cancel</button>
// //           <button class="btn btn-primary" (click)="goToItems()">
// //             Next: Add Products&nbsp;<i class="fa-solid fa-arrow-right"></i>
// //           </button>
// //         </div>
// //       </ng-container>

// //       <!-- STEP 2: PRODUCTS -->
// //       <ng-container *ngIf="step === 2">
// //         <ng-template #rowsTpl let-gid="gid">
// //           <div
// //             class="item-row"
// //             *ngFor="
// //               let item of rowsOf(gid);
// //               let idx = index;
// //               trackBy: trackByRowId
// //             "
// //           >
// //             <div class="num muted">{{ idx + 1 }}</div>
// //             <app-product-select
// //               [products]="products"
// //               [customerId]="customerId"
// //               [value]="item.productId"
// //               (valueChange)="onProductPicked(item, $event)"
// //             ></app-product-select>
// //             <input disabled [value]="fmtMoney(unitPriceOf(item))" />
// //             <input
// //               type="number"
// //               min="1"
// //               step="1"
// //               placeholder="Enter qty"
// //               autocomplete="off"
// //               [(ngModel)]="item.packets"
// //               (ngModelChange)="onPacketsChange(item)"
// //               (focus)="selectOnFocus($event)"
// //             />
// //             <div class="right num">{{ fmtMoney(lineTotal(item)) }}</div>
// //             <button
// //               class="icon-btn danger"
// //               title="Remove row"
// //               (click)="removeRow(item.rowId)"
// //             >
// //               <i class="fa-solid fa-xmark"></i>
// //             </button>
// //           </div>
// //         </ng-template>

// //         <div class="panel">
// //           <div class="panel-head"><h3>Bill Items</h3></div>
// //           <div class="panel-body pad">
// //             <div class="table-wrap">
// //               <div class="item-row head">
// //                 <div>#</div>
// //                 <div>Product</div>
// //                 <div>Unit Price</div>
// //                 <div>Packets</div>
// //                 <div class="right">Total</div>
// //                 <div></div>
// //               </div>
// //               <div
// //                 *ngIf="!items.length && !groups.length"
// //                 class="empty-state"
// //                 style="padding:26px;"
// //               >
// //                 <div class="ic"><i class="fa-solid fa-table-list"></i></div>
// //                 Click "Add Row" to select products for this bill.
// //               </div>
// //               <ng-container
// //                 *ngTemplateOutlet="rowsTpl; context: { gid: '' }"
// //               ></ng-container>
// //             </div>

// //             <div
// //               class="group-block"
// //               *ngFor="let g of groups; let gi = index; trackBy: trackByGroupId"
// //             >
// //               <div class="group-head">
// //                 <i class="fa-solid fa-user muted"></i>
// //                 <input
// //                   class="group-name"
// //                   [(ngModel)]="g.personName"
// //                   maxlength="100"
// //                   placeholder="Person name (e.g. Ahmed)"
// //                   autocomplete="off"
// //                 />
// //                 <button
// //                   class="icon-btn danger"
// //                   title="Remove this person and their rows"
// //                   (click)="removeGroup(g.groupId)"
// //                 >
// //                   <i class="fa-solid fa-trash"></i>
// //                 </button>
// //               </div>
// //               <div class="table-wrap">
// //                 <div class="item-row head">
// //                   <div>#</div>
// //                   <div>Product</div>
// //                   <div>Unit Price</div>
// //                   <div>Packets</div>
// //                   <div class="right">Total</div>
// //                   <div></div>
// //                 </div>
// //                 <div
// //                   *ngIf="!rowsOf(g.groupId).length"
// //                   class="empty-state"
// //                   style="padding:14px;"
// //                 >
// //                   No rows yet for this person.
// //                 </div>
// //                 <ng-container
// //                   *ngTemplateOutlet="rowsTpl; context: { gid: g.groupId }"
// //                 ></ng-container>
// //               </div>
// //               <div class="group-foot">
// //                 <button
// //                   class="btn btn-sm btn-outline"
// //                   (click)="addRow(g.groupId)"
// //                 >
// //                   <i class="fa-solid fa-plus"></i>&nbsp;Add Row
// //                 </button>
// //                 <div>
// //                   Total{{
// //                     g.personName.trim() ? ' — ' + g.personName.trim() : ''
// //                   }}:
// //                   <strong class="num">{{
// //                     fmtMoney(groupTotal(g.groupId))
// //                   }}</strong>
// //                 </div>
// //               </div>
// //             </div>

// //             <div class="bill-items-actions" style="margin-top:14px;">
// //               <div style="display:flex;gap:8px;flex-wrap:wrap;">
// //                 <button class="btn btn-sm btn-dark" (click)="addRow('')">
// //                   <i class="fa-solid fa-plus"></i>&nbsp;Add Row
// //                 </button>
// //                 <button class="btn btn-sm btn-outline" (click)="addGroup()">
// //                   <i class="fa-solid fa-user-plus"></i>&nbsp;Add Person Name
// //                 </button>
// //               </div>
// //               <div style="font-size:15px;">
// //                 Items Subtotal:
// //                 <strong class="num">{{ fmtMoney(itemsSubtotal()) }}</strong>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <div style="display:flex;justify-content:space-between;gap:10px;">
// //           <button class="btn btn-outline" (click)="step = 1">
// //             <i class="fa-solid fa-arrow-left"></i>&nbsp;Back
// //           </button>
// //           <button class="btn btn-primary" (click)="goToSummary()">
// //             Next: Billing Summary&nbsp;<i class="fa-solid fa-arrow-right"></i>
// //           </button>
// //         </div>
// //       </ng-container>

// //       <!-- STEP 3: BILLING SUMMARY -->
// //       <ng-container *ngIf="step === 3">
// //         <div class="grid-2">
// //           <div class="panel">
// //             <div class="panel-head">
// //               <h3>Billing Summary — {{ selectedCustomer()?.fullName }}</h3>
// //             </div>
// //             <div class="panel-body pad">
// //               <div class="summary-line">
// //                 <span>Subtotal</span
// //                 ><span class="v">{{ fmtMoney(itemsSubtotal()) }}</span>
// //               </div>
// //               <div class="summary-line">
// //                 <span>Discount</span
// //                 ><input
// //                   type="number"
// //                   autocomplete="off"
// //                   [(ngModel)]="discount"
// //                   (ngModelChange)="recalc()"
// //                   (focus)="selectOnFocus($event)"
// //                 />
// //               </div>
// //               <div class="summary-line">
// //                 <span>Delivery Charges</span
// //                 ><input
// //                   type="number"
// //                   autocomplete="off"
// //                   [(ngModel)]="deliveryCharges"
// //                   (ngModelChange)="recalc()"
// //                   (focus)="selectOnFocus($event)"
// //                 />
// //               </div>
// //               <div class="summary-line">
// //                 <span>Rent Charges</span
// //                 ><input
// //                   type="number"
// //                   autocomplete="off"
// //                   [(ngModel)]="rentCharges"
// //                   (ngModelChange)="recalc()"
// //                   (focus)="selectOnFocus($event)"
// //                 />
// //               </div>
// //               <div class="summary-line">
// //                 <span>Extra Charges</span
// //                 ><input
// //                   type="number"
// //                   autocomplete="off"
// //                   [(ngModel)]="extraCharges"
// //                   (ngModelChange)="recalc()"
// //                   (focus)="selectOnFocus($event)"
// //                 />
// //               </div>
// //               <div class="summary-line">
// //                 <span
// //                   >Previous Arrears
// //                   <span class="badge badge-due" *ngIf="previousArrears > 0"
// //                     >auto</span
// //                   ></span
// //                 ><span class="v">{{ fmtMoney(previousArrears) }}</span>
// //               </div>
// //               <div class="summary-line">
// //                 <span
// //                   >Advance Adjustment
// //                   <span class="muted"
// //                     >(available {{ fmtMoney(availableAdvance) }})</span
// //                   ></span
// //                 >
// //                 <input
// //                   type="number"
// //                   autocomplete="off"
// //                   [(ngModel)]="advanceUsed"
// //                   [max]="availableAdvance"
// //                   (ngModelChange)="recalc()"
// //                   (focus)="selectOnFocus($event)"
// //                 />
// //               </div>
// //               <div class="summary-line total">
// //                 <span>Grand Total</span
// //                 ><span class="v">{{ fmtMoney(grandTotal) }}</span>
// //               </div>
// //               <div
// //                 class="summary-line"
// //                 style="margin-top:10px;flex-wrap:wrap;gap:6px;"
// //               >
// //                 <span>Received Amount</span>
// //                 <div
// //                   style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;"
// //                 >
// //                   <input
// //                     #rcvDate
// //                     type="date"
// //                     title="Date this amount was received"
// //                     aria-label="Received date"
// //                     [(ngModel)]="receivedDate"
// //                     (click)="openDatePicker(rcvDate)"
// //                     style="width:150px;text-align:left;cursor:pointer;"
// //                   />
// //                   <button
// //                     type="button"
// //                     class="btn btn-sm btn-outline"
// //                     title="Open calendar"
// //                     aria-label="Open calendar to choose received date"
// //                     (click)="openDatePicker(rcvDate)"
// //                   >
// //                     <i class="fa-solid fa-calendar-days"></i>
// //                   </button>
// //                   <input
// //                     type="number"
// //                     autocomplete="off"
// //                     [(ngModel)]="receivedAmount"
// //                     (ngModelChange)="recalc()"
// //                     (focus)="selectOnFocus($event)"
// //                   />
// //                 </div>
// //               </div>
// //               <div class="summary-line">
// //                 <span>Payment Method</span>
// //                 <select
// //                   [(ngModel)]="paymentMethod"
// //                   style="padding:6px 8px;border:1.5px solid var(--line);border-radius:var(--radius);"
// //                 >
// //                   <option>Bank Transfer</option>
// //                   <option>Cash</option>
// //                   <option>Cheque</option>
// //                   <option>Online</option>
// //                 </select>
// //               </div>
// //               <div class="summary-line total" style="border-top:none;">
// //                 <span>Remaining Balance</span>
// //                 <span
// //                   class="v"
// //                   [style.color]="remaining > 0 ? 'var(--rust)' : 'var(--green)'"
// //                   >{{ fmtMoney(remaining) }}</span
// //                 >
// //               </div>
// //               <div class="field" style="margin-top:14px;">
// //                 <label>Remarks</label>
// //                 <textarea
// //                   rows="2"
// //                   [(ngModel)]="remarks"
// //                   placeholder="Optional notes for this bill"
// //                 ></textarea>
// //               </div>
// //             </div>
// //           </div>
// //           <div class="panel">
// //             <div class="panel-head"><h3>Items in this Bill</h3></div>
// //             <div class="panel-body pad">
// //               <div class="table-wrap">
// //                 <table>
// //                   <thead>
// //                     <tr>
// //                       <th>#</th>
// //                       <th>Product</th>
// //                       <th class="right">Packets</th>
// //                       <th class="right">Rate</th>
// //                       <th class="right">Total</th>
// //                       <th *ngIf="hasPersonColumn()">Person</th>
// //                     </tr>
// //                   </thead>
// //                   <tbody *ngFor="let sec of draftSections()">
// //                     <tr *ngFor="let i of sec.rows; let idx = index">
// //                       <td class="num muted">{{ idx + 1 }}</td>
// //                       <td>{{ productNameOf(i) }}</td>
// //                       <td class="right num">{{ i.packets }}</td>
// //                       <td class="right num">{{ fmtMoney(unitPriceOf(i)) }}</td>
// //                       <td class="right num">{{ fmtMoney(lineTotal(i)) }}</td>
// //                       <td *ngIf="hasPersonColumn()" style="font-weight: 600;">
// //                         {{ idx === 0 ? sec.personName : '' }}
// //                       </td>
// //                     </tr>
// //                   </tbody>
// //                   <tfoot>
// //                     <tr class="total-row">
// //                       <td
// //                         colspan="2"
// //                         style="vertical-align: top; padding: 8px 16px;"
// //                       >
// //                         Total
// //                       </td>
// //                       <td
// //                         class="right num"
// //                         style="vertical-align: top; padding: 8px 16px;"
// //                       >
// //                         {{ totalPackets() }}
// //                       </td>
// //                       <td style="padding: 8px 16px;"></td>
// //                       <td
// //                         class="right num"
// //                         style="vertical-align: top; padding: 8px 16px;"
// //                       >
// //                         {{ fmtMoney(itemsSubtotal()) }}
// //                       </td>
// //                       <td
// //                         *ngIf="hasPersonColumn()"
// //                         style="vertical-align: top; padding: 8px 16px;"
// //                       >
// //                         <div
// //                           *ngFor="let p of namedPersons()"
// //                           style="font-size: 11px; font-weight: normal; color: var(--ink-faint);"
// //                         >
// //                           {{ p.name }}: {{ fmtMoney(p.total) }}
// //                         </div>
// //                       </td>
// //                     </tr>
// //                   </tfoot>
// //                 </table>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //         <div style="display:flex;justify-content:space-between;gap:10px;">
// //           <button class="btn btn-outline" (click)="step = 2">
// //             <i class="fa-solid fa-arrow-left"></i>&nbsp;Back
// //           </button>
// //           <button
// //             class="btn btn-primary"
// //             [disabled]="saving"
// //             (click)="submitBill()"
// //           >
// //             <i class="fa-solid fa-check"></i>&nbsp;{{
// //               editMode ? 'Save Changes' : 'Save & Generate Invoice'
// //             }}
// //           </button>
// //         </div>
// //       </ng-container>
// //     </ng-container>

// //     <app-invoice-preview
// //       [bill]="savedBill"
// //       (close)="onInvoiceClosed()"
// //     ></app-invoice-preview>
// //   `,
// // })
// // export class NewBillComponent implements OnInit {
// //   step = 1;
// //   customers: Customer[] = [];
// //   products: Product[] = [];
// //   customerId = '';
// //   biltiNumber = '';
// //   driverName = '';
// //   driverPhone = '';
// //   date = todayIso();
// //   items: DraftItem[] = [];
// //   groups: { groupId: string; personName: string }[] = [];
// //   private requestId = newRequestId();
// //   private rowSeq = 0;
// //   discount = 0;
// //   deliveryCharges = 0;
// //   rentCharges = 0;
// //   extraCharges = 0;
// //   advanceUsed = 0;
// //   receivedAmount = 0;
// //   /** Date the received amount was actually received (YYYY-MM-DD). */
// //   receivedDate = localTodayIso();
// //   paymentMethod = 'Bank Transfer';
// //   remarks = '';
// //   previousArrears = 0;
// //   loadingArrears = false;
// //   availableAdvance = 0;
// //   grandTotal = 0;
// //   remaining = 0;
// //   saving = false;
// //   savedBill: Bill | null = null;
// //   editMode = false;
// //   editingBillId: string | null = null;
// //   loadingBill = false;
// //   fmtMoney = fmtMoney;

// //   constructor(
// //     private customerService: CustomerService,
// //     private productService: ProductService,
// //     private billService: BillService,
// //     private paymentService: PaymentService,
// //     private toast: ToastService,
// //     private route: ActivatedRoute,
// //     private router: Router,
// //   ) {}

// //   ngOnInit(): void {
// //     this.customerService.list().subscribe({
// //       next: (res) => (this.customers = res.data),
// //       error: () => this.toast.error('Could not load the customer list.'),
// //     });
// //     const id = this.route.snapshot.paramMap.get('id');
// //     if (id) {
// //       this.editMode = true;
// //       this.editingBillId = id;
// //       this.loadBillForEdit(id);
// //     }
// //   }

// //   private loadBillForEdit(id: string): void {
// //     this.loadingBill = true;
// //     this.loadingArrears = true;
// //     this.billService.get(id).subscribe({
// //       next: (res) => {
// //         const bill = res.data;
// //         const customer = bill.customerId as Customer;
// //         this.customerId =
// //           typeof customer === 'string' ? customer : customer?._id || '';
// //         this.biltiNumber = bill.biltiNumber || '';
// //         this.driverName = bill.driverName || '';
// //         this.driverPhone = bill.driverPhone || '';
// //         this.date = (bill.date || '').slice(0, 10) || todayIso();
// //         const billItems = bill.items || [];
// //         this.groups = (bill.groups || []).map((g: BillGroup) => ({
// //           groupId: g.groupId,
// //           personName: g.personName,
// //         }));
// //         const knownGroups = new Set(this.groups.map((g) => g.groupId));
// //         this.items = billItems.map((i) => ({
// //           rowId: this.nextRowId(),
// //           groupId: i.groupId && knownGroups.has(i.groupId) ? i.groupId : '',
// //           productId:
// //             typeof i.productId === 'string' ? i.productId : String(i.productId),
// //           packets: Number(i.packets) || 1,
// //           savedSnapshot: {
// //             productName: i.productName || '',
// //             qtyPerPacket: i.qtyPerPacket || '',
// //             type: i.type || '',
// //             unitPrice: Number(i.unitPrice) || 0,
// //           },
// //         }));
// //         this.discount = Number(bill.discount) || 0;
// //         this.deliveryCharges = Number(bill.deliveryCharges) || 0;
// //         this.rentCharges = Number(bill.rentCharges) || 0;
// //         this.extraCharges = Number(bill.extraCharges) || 0;
// //         this.advanceUsed = Number(bill.advanceUsed) || 0;
// //         this.receivedAmount = Number(bill.receivedAmount) || 0;
// //         this.loadReceivedDate(bill._id);
// //         this.paymentMethod = bill.paymentMethod || 'Bank Transfer';
// //         this.remarks = bill.remarks || '';
// //         if (!this.customerId) {
// //           this.loadingBill = false;
// //           this.loadingArrears = false;
// //           this.toast.error(
// //             'This bill has no valid customer on record and cannot be edited.',
// //           );
// //           this.router.navigate(['/billinghistory']);
// //           return;
// //         }
// //         forkJoin({
// //           products: this.productService.list(this.customerId),
// //           context: this.billService.getBillingContext(
// //             this.customerId,
// //             this.editingBillId || undefined,
// //           ),
// //         }).subscribe({
// //           next: ({ products, context }) => {
// //             this.products = this.withMissingBillProducts(
// //               products.data,
// //               billItems,
// //             );
// //             this.previousArrears = context.data.previousArrears;
// //             this.availableAdvance = context.data.availableAdvance;
// //             this.loadingBill = false;
// //             this.loadingArrears = false;
// //           },
// //           error: () => {
// //             this.loadingBill = false;
// //             this.loadingArrears = false;
// //             this.toast.error(
// //               "Bill loaded, but this customer's product catalogue or arrears could not be loaded.",
// //             );
// //           },
// //         });
// //       },
// //       error: (err) => {
// //         this.loadingBill = false;
// //         this.loadingArrears = false;
// //         this.toast.error(
// //           err?.error?.message || 'Could not load this bill for editing.',
// //         );
// //         this.router.navigate(['/billinghistory']);
// //       },
// //     });
// //   }

// //   private withMissingBillProducts(
// //     liveProducts: Product[],
// //     billItems: BillItem[],
// //   ): Product[] {
// //     const known = new Set(liveProducts.map((p) => p._id));
// //     const synthesized: Product[] = [];
// //     const seen = new Set<string>();
// //     for (const i of billItems) {
// //       const id =
// //         typeof i.productId === 'string' ? i.productId : String(i.productId);
// //       if (!id || known.has(id) || seen.has(id)) continue;
// //       seen.add(id);
// //       synthesized.push({
// //         _id: id,
// //         customerId: this.customerId,
// //         countNumber: '',
// //         type: i.type || '',
// //         description: i.productName
// //           ? `${i.productName} (no longer in catalogue)`
// //           : 'Unavailable product',
// //         qtyPerPacket: i.qtyPerPacket || '',
// //         rate: Number(i.unitPrice) || 0,
// //         createdAt: '',
// //       });
// //     }
// //     return synthesized.length
// //       ? [...liveProducts, ...synthesized]
// //       : liveProducts;
// //   }

// //   selectedCustomer(): Customer | undefined {
// //     return this.customers.find((c) => c._id === this.customerId);
// //   }

// //   onCustomerChange(): void {
// //     if (this.editMode) return;
// //     this.products = [];
// //     this.items = [];
// //     this.groups = [];
// //     this.previousArrears = 0;
// //     if (this.customerId) this.fetchArrearsPreview(this.customerId);
// //   }

// //   private fetchArrearsPreview(customerId: string): void {
// //     this.loadingArrears = true;
// //     this.billService
// //       .getBillingContext(
// //         customerId,
// //         this.editMode ? this.editingBillId || undefined : undefined,
// //       )
// //       .subscribe({
// //         next: (res) => {
// //           this.previousArrears = res.data.previousArrears;
// //           this.availableAdvance = res.data.availableAdvance;
// //           this.loadingArrears = false;
// //         },
// //         error: () => {
// //           this.loadingArrears = false;
// //         },
// //       });
// //   }

// //   goToItems(): void {
// //     if (!this.customerId) {
// //       this.toast.error('Please select a customer first.');
// //       return;
// //     }
// //     this.productService.list(this.customerId).subscribe({
// //       next: (res) => {
// //         this.products = res.data;
// //         this.step = 2;
// //       },
// //       error: () =>
// //         this.toast.error(
// //           "Could not load this customer's products. Please try again.",
// //         ),
// //     });
// //   }

// //   private nextRowId(): string {
// //     this.rowSeq += 1;
// //     return 'row-' + this.rowSeq;
// //   }
// //   trackByRowId(_index: number, item: DraftItem): string {
// //     return item.rowId;
// //   }
// //   addRow(groupId = ''): void {
// //     if (!this.products.length) {
// //       this.toast.error(
// //         'This customer has no products yet — add their catalogue in Products & Price first.',
// //       );
// //       return;
// //     }
// //     this.items.push({
// //       rowId: this.nextRowId(),
// //       productId: '',
// //       packets: 1,
// //       groupId,
// //     });
// //   }
// //   removeRow(rowId: string): void {
// //     this.items = this.items.filter((i) => i.rowId !== rowId);
// //   }
// //   rowsOf(groupId: string): DraftItem[] {
// //     return this.items.filter((i) => (i.groupId || '') === groupId);
// //   }
// //   trackByGroupId(_index: number, g: { groupId: string }): string {
// //     return g.groupId;
// //   }
// //   addGroup(): void {
// //     if (!this.products.length) {
// //       this.toast.error(
// //         'This customer has no products yet — add their catalogue in Products & Price first.',
// //       );
// //       return;
// //     }
// //     this.rowSeq += 1;
// //     const groupId = 'grp-' + Date.now().toString(36) + '-' + this.rowSeq;
// //     this.groups.push({ groupId, personName: '' });
// //     this.addRow(groupId);
// //   }
// //   removeGroup(groupId: string): void {
// //     const rows = this.rowsOf(groupId).length;
// //     if (rows && !confirm(`Remove this person and their ${rows} row(s)?`))
// //       return;
// //     this.items = this.items.filter((i) => i.groupId !== groupId);
// //     this.groups = this.groups.filter((g) => g.groupId !== groupId);
// //   }
// //   groupTotal(groupId: string): number {
// //     return this.rowsOf(groupId).reduce((s, i) => s + this.lineTotal(i), 0);
// //   }
// //   onProductPicked(item: DraftItem, productId: string): void {
// //     item.productId = productId;
// //     this.onProductChange(item);
// //   }
// //   onProductChange(item: DraftItem): void {
// //     item.packets = 1;
// //   }
// //   onPacketsChange(item: DraftItem): void {
// //     const n = Number(item.packets);
// //     item.packets = !n || n < 1 ? 1 : Math.floor(n);
// //   }
// //   productOf(item: DraftItem): Product | undefined {
// //     return this.products.find((p) => p._id === item.productId);
// //   }

// //   unitPriceOf(item: DraftItem): number {
// //     const live = this.productOf(item)?.rate;
// //     if (live !== undefined) return live;
// //     return item.savedSnapshot?.unitPrice ?? 0;
// //   }
// //   qtyPerPacketOf(item: DraftItem): string {
// //     const live = this.productOf(item)?.qtyPerPacket;
// //     if (live !== undefined) return live;
// //     return item.savedSnapshot?.qtyPerPacket || '—';
// //   }
// //   totalQtyNum(item: DraftItem): number {
// //     const q = this.qtyPerPacketOf(item);
// //     return calcTotalQty(q === '—' ? '' : q, Number(item.packets) || 0);
// //   }
// //   qtyText(n: number): string {
// //     return fmtQty(n);
// //   }
// //   totalPackets(): number {
// //     return this.items.reduce((s, i) => s + (Number(i.packets) || 0), 0);
// //   }
// //   totalQtyAll(): number {
// //     return this.items.reduce((s, i) => s + this.totalQtyNum(i), 0);
// //   }

// //   // yahan personName.trim() use kiya hai taake type karte waqt hi read ho jaye
// //   draftSections(): {
// //     groupId: string;
// //     personName: string;
// //     rows: DraftItem[];
// //     packets: number;
// //     totalQty: number;
// //     total: number;
// //   }[] {
// //     const make = (groupId: string, personName: string) => {
// //       const rows = this.rowsOf(groupId);
// //       return {
// //         groupId,
// //         personName,
// //         rows,
// //         packets: rows.reduce((s, i) => s + (Number(i.packets) || 0), 0),
// //         totalQty: rows.reduce((s, i) => s + this.totalQtyNum(i), 0),
// //         total: rows.reduce((s, i) => s + this.lineTotal(i), 0),
// //       };
// //     };
// //     const out = [];
// //     const main = make('', '');
// //     if (main.rows.length) out.push(main);
// //     for (const g of this.groups) {
// //       const sec = make(g.groupId, g.personName.trim());
// //       if (sec.rows.length) out.push(sec);
// //     }
// //     return out;
// //   }
// //   productNameOf(item: DraftItem): string {
// //     const live = this.productOf(item)?.description;
// //     if (live) return live;
// //     return item.savedSnapshot?.productName || '—';
// //   }
// //   lineTotal(item: DraftItem): number {
// //     return this.unitPriceOf(item) * (Number(item.packets) || 0);
// //   }
// //   itemsSubtotal(): number {
// //     return this.items.reduce((s, i) => s + this.lineTotal(i), 0);
// //   }

// //   /** The Person column exists only when Add Person Name was used and a name is entered. */
// //   hasPersonColumn(): boolean {
// //     return this.groups.some(
// //       (g) => g.personName.trim() && this.rowsOf(g.groupId).length,
// //     );
// //   }

// //   namedPersons(): { name: string; total: number }[] {
// //     return this.groups
// //       .filter((g) => g.personName.trim())
// //       .map((g) => ({
// //         name: g.personName.trim(),
// //         total: this.groupTotal(g.groupId),
// //       }))
// //       .filter((p) => p.total > 0);
// //   }

// //   private itemsProblem(): string {
// //     if (!this.items.length || this.items.some((i) => !i.productId))
// //       return 'Add at least one product row and select a product for each.';
// //     for (const g of this.groups) {
// //       if (!g.personName.trim())
// //         return 'Enter a name for every person you added (or remove the empty one).';
// //       if (!this.rowsOf(g.groupId).length)
// //         return `Add at least one product row for ${g.personName.trim()}, or remove that person.`;
// //     }
// //     return '';
// //   }

// //   goToSummary(): void {
// //     const problem = this.itemsProblem();
// //     if (problem) {
// //       this.toast.error(problem);
// //       return;
// //     }
// //     this.billService
// //       .getBillingContext(
// //         this.customerId,
// //         this.editMode ? this.editingBillId || undefined : undefined,
// //       )
// //       .subscribe({
// //         next: (res) => {
// //           this.previousArrears = res.data.previousArrears;
// //           this.availableAdvance = res.data.availableAdvance;
// //           if (!this.editMode) {
// //             this.advanceUsed = 0;
// //             this.receivedAmount = 0;
// //             this.receivedDate = localTodayIso();
// //           }
// //           this.step = 3;
// //           this.recalc();
// //         },
// //         error: () =>
// //           this.toast.error(
// //             'Could not calculate arrears/advance for this customer. Please try again.',
// //           ),
// //       });
// //   }

// //   /** Edit mode: show the date the bill's own received amount was recorded on. */
// //   private loadReceivedDate(billId: string): void {
// //     this.paymentService.list({ billId }).subscribe({
// //       next: (res) => {
// //         const own = (res.data || []).find(
// //           (p: any) =>
// //             p.source === 'bill' || p.remarks === 'Payment at bill creation',
// //         );
// //         if (own?.paymentDate) {
// //           this.receivedDate = new Date(own.paymentDate).toLocaleDateString(
// //             'en-CA',
// //           );
// //         }
// //       },
// //       error: () => {},
// //     });
// //   }

// //   /** Opens the browser's calendar so any (previous or later) received date can be picked. */
// //   openDatePicker(input: HTMLInputElement): void {
// //     try {
// //       (input as any).showPicker?.();
// //     } catch {
// //       input.focus();
// //     }
// //   }

// //   selectOnFocus(event: Event): void {
// //     const input = event.target as HTMLInputElement;
// //     input.select();
// //   }

// //   recalc(): void {
// //     const subtotal = this.itemsSubtotal();
// //     const advanceUsed = Math.max(
// //       0,
// //       Math.min(Number(this.advanceUsed) || 0, this.availableAdvance),
// //     );
// //     this.grandTotal =
// //       subtotal -
// //       (Number(this.discount) || 0) +
// //       (Number(this.deliveryCharges) || 0) -
// //       (Number(this.rentCharges) || 0) +
// //       (Number(this.extraCharges) || 0) +
// //       this.previousArrears -
// //       advanceUsed;
// //     this.remaining = this.grandTotal - (Number(this.receivedAmount) || 0);
// //   }

// //   submitBill(): void {
// //     if (this.saving) return;
// //     const problem = this.itemsProblem();
// //     if (problem) {
// //       this.toast.error(problem);
// //       return;
// //     }
// //     this.recalc();
// //     this.saving = true;
// //     const payload = {
// //       customerId: this.customerId,
// //       biltiNumber: this.biltiNumber,
// //       driverName: this.driverName,
// //       driverPhone: this.driverPhone,
// //       date: this.date,
// //       items: this.items.map((i) => ({
// //         productId: i.productId,
// //         packets: Number(i.packets) || 1,
// //         groupId: i.groupId || '',
// //       })),
// //       groups: this.groups.map((g) => ({
// //         groupId: g.groupId,
// //         personName: g.personName.trim(),
// //       })),
// //       discount: Number(this.discount) || 0,
// //       deliveryCharges: Number(this.deliveryCharges) || 0,
// //       rentCharges: Number(this.rentCharges) || 0,
// //       extraCharges: Number(this.extraCharges) || 0,
// //       advanceUsed: Number(this.advanceUsed) || 0,
// //       receivedAmount: Number(this.receivedAmount) || 0,
// //       receivedDate: this.receivedDate || localTodayIso(),
// //       paymentMethod: this.paymentMethod,
// //       remarks: this.remarks,
// //       ...(this.editMode ? {} : { clientRequestId: this.requestId }),
// //     };
// //     const request =
// //       this.editMode && this.editingBillId
// //         ? this.billService.update(this.editingBillId, payload)
// //         : this.billService.create(payload);
// //     request.subscribe({
// //       next: (res) => {
// //         this.saving = false;
// //         this.toast.success(
// //           this.editMode
// //             ? 'Bill updated successfully.'
// //             : 'Bill saved successfully.',
// //         );
// //         this.savedBill = this.withSubmittedPersons(res.data, payload);
// //         if (!this.editMode) this.requestId = newRequestId();
// //       },
// //       error: (err) => {
// //         this.saving = false;
// //         this.toast.error(
// //           err?.error?.message ||
// //             'Could not save this bill. Please check the details and try again.',
// //         );
// //       },
// //     });
// //   }

// //   /**
// //    * The invoice image is drawn from the bill returned by the server. If that
// //    * response comes back without the person groups (e.g. an older backend that
// //    * does not store them), fill in exactly the names/groupIds that were just
// //    * submitted so the invoice and saved image still show the Person column.
// //    * A response that already carries the groups is returned untouched, so
// //    * names are never duplicated.
// //    */
// //   private withSubmittedPersons(
// //     bill: Bill,
// //     payload: {
// //       items: { groupId: string }[];
// //       groups: { groupId: string; personName: string }[];
// //     },
// //   ): Bill {
// //     if (!bill || !payload.groups.length) return bill;
// //     if ((bill.groups || []).length) return bill;
// //     const items = (bill.items || []).map((it, idx) => ({
// //       ...it,
// //       groupId: it.groupId || payload.items[idx]?.groupId || '',
// //     }));
// //     return { ...bill, items, groups: payload.groups.map((g) => ({ ...g })) };
// //   }

// //   onInvoiceClosed(): void {
// //     this.savedBill = null;
// //     if (this.editMode) this.router.navigate(['/billinghistory']);
// //     else this.resetAll();
// //   }

// //   cancel(): void {
// //     if (this.editMode) this.router.navigate(['/billinghistory']);
// //     else this.resetAll();
// //   }

// //   resetAll(): void {
// //     this.step = 1;
// //     this.customerId = '';
// //     this.biltiNumber = '';
// //     this.driverName = '';
// //     this.driverPhone = '';
// //     this.date = todayIso();
// //     this.items = [];
// //     this.groups = [];
// //     this.requestId = newRequestId();
// //     this.discount = 0;
// //     this.deliveryCharges = 0;
// //     this.rentCharges = 0;
// //     this.extraCharges = 0;
// //     this.advanceUsed = 0;
// //     this.receivedAmount = 0;
// //     this.receivedDate = localTodayIso();
// //     this.paymentMethod = 'Bank Transfer';
// //     this.remarks = '';
// //     this.previousArrears = 0;
// //   }
// // }

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ActivatedRoute, Router } from '@angular/router';
// import { forkJoin } from 'rxjs';
// import { CustomerService } from '../../services/customer.service';
// import { ProductService } from '../../services/product.service';
// import { BillService } from '../../services/bill.service';
// import { PaymentService } from '../../services/payment.service';
// import { ToastService } from '../../services/toast.service';
// import { Customer, Product, Bill, BillItem, BillGroup } from '../../models';
// import { fmtMoney, todayIso } from '../../shared/format.util';
// import { InvoicePreviewComponent } from '../../components/invoice-preview/invoice-preview.component';
// import { ProductSelectComponent } from '../../components/product-select/product-select.component';
// import { calcTotalQty, fmtQty } from '../../shared/bill-groups.util';

// /** Today's date (YYYY-MM-DD) in the user's own timezone, for the Received Date picker. */
// function localTodayIso(): string {
//   return new Date().toLocaleDateString('en-CA');
// }

// interface DraftItem {
//   rowId: string;
//   productId: string;
//   packets: number;
//   groupId: string;
//   savedSnapshot?: {
//     productName: string;
//     qtyPerPacket: string;
//     type: string;
//     unitPrice: number;
//   };
// }

// function newRequestId(): string {
//   const c: any = (globalThis as any).crypto;
//   if (c && typeof c.randomUUID === 'function') return c.randomUUID();
//   return (
//     'req-' +
//     Date.now().toString(36) +
//     '-' +
//     Math.random().toString(36).slice(2, 10)
//   );
// }

// @Component({
//   selector: 'app-new-bill',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     InvoicePreviewComponent,
//     ProductSelectComponent,
//   ],
//   template: `
//     <div *ngIf="loadingBill" class="empty-state">
//       <div class="ic"><i class="fa-solid fa-spinner fa-spin"></i></div>
//       Loading bill…
//     </div>

//     <ng-container *ngIf="!loadingBill">
//       <div class="steps">
//         <div class="step" [class.active]="step === 1" [class.done]="step > 1">
//           <span class="n">1</span>Order Header
//         </div>
//         <div class="step" [class.active]="step === 2" [class.done]="step > 2">
//           <span class="n">2</span>Products
//         </div>
//         <div class="step" [class.active]="step === 3">
//           <span class="n">3</span>Billing Summary
//         </div>
//       </div>

//       <!-- STEP 1: ORDER HEADER -->
//       <ng-container *ngIf="step === 1">
//         <div class="panel">
//           <div class="panel-head"><h3>Order Header</h3></div>
//           <div class="panel-body pad">
//             <div class="form-grid">
//               <div class="field full">
//                 <label>Select Customer</label>
//                 <select
//                   [(ngModel)]="customerId"
//                   (ngModelChange)="onCustomerChange()"
//                   [disabled]="editMode"
//                 >
//                   <option value="" *ngIf="customers.length">
//                     — Choose customer —
//                   </option>
//                   <option value="" *ngIf="!customers.length" disabled>
//                     No customers found — add one first
//                   </option>
//                   <option *ngFor="let c of customers" [value]="c._id">
//                     {{ c.fullName }} — {{ c.city }}
//                   </option>
//                 </select>
//               </div>
//             </div>
//             <div class="grid-3" style="margin-top:4px;">
//               <div class="field">
//                 <label>Customer Name</label
//                 ><input disabled [value]="selectedCustomer()?.fullName || ''" />
//               </div>
//               <div class="field">
//                 <label>Phone Number</label
//                 ><input disabled [value]="selectedCustomer()?.phone || ''" />
//               </div>
//               <div class="field">
//                 <label>City</label
//                 ><input disabled [value]="selectedCustomer()?.city || ''" />
//               </div>
//             </div>
//             <div
//               class="field"
//               *ngIf="customerId"
//               style="max-width:280px;margin-top:4px;"
//             >
//               <label
//                 >Existing Arrears
//                 <span class="badge badge-due" *ngIf="loadingArrears"
//                   >checking…</span
//                 ></label
//               >
//               <input
//                 disabled
//                 [value]="fmtMoney(previousArrears)"
//                 style="font-family:var(--font-mono);font-weight:600;"
//               />
//               <div class="hint">
//                 Fetched automatically for this customer — carried forward into
//                 this bill's summary.
//               </div>
//             </div>
//             <div
//               class="field"
//               *ngIf="customerId"
//               style="max-width:280px;margin-top:4px;"
//             >
//               <label>Advance Payment</label>
//               <input
//                 disabled
//                 [value]="fmtMoney(advanceCredit)"
//                 style="font-family:var(--font-mono);font-weight:600;"
//               />
//               <div class="hint">
//                 Excess amount this customer has already paid — deducted from
//                 this bill automatically and never counted as arrears.
//               </div>
//             </div>
//           </div>
//         </div>
//         <div class="panel">
//           <div class="panel-head"><h3>Delivery Information</h3></div>
//           <div class="panel-body pad">
//             <div class="grid-3">
//               <div class="field">
//                 <label>Bilti Number</label
//                 ><input [(ngModel)]="biltiNumber" placeholder="e.g. BL-4471" />
//               </div>
//               <div class="field">
//                 <label>Driver Name</label
//                 ><input
//                   [(ngModel)]="driverName"
//                   placeholder="e.g. Naseer Ahmed"
//                 />
//               </div>
//               <div class="field">
//                 <label>Driver Phone Number</label
//                 ><input [(ngModel)]="driverPhone" placeholder="03xx-xxxxxxx" />
//               </div>
//             </div>
//             <div class="field" style="margin-top:14px;max-width:220px;">
//               <label>Bill Date</label><input type="date" [(ngModel)]="date" />
//             </div>
//           </div>
//         </div>
//         <div style="display:flex;justify-content:flex-end;gap:10px;">
//           <button class="btn btn-outline" (click)="cancel()">Cancel</button>
//           <button class="btn btn-primary" (click)="goToItems()">
//             Next: Add Products&nbsp;<i class="fa-solid fa-arrow-right"></i>
//           </button>
//         </div>
//       </ng-container>

//       <!-- STEP 2: PRODUCTS -->
//       <ng-container *ngIf="step === 2">
//         <ng-template #rowsTpl let-gid="gid">
//           <div
//             class="item-row"
//             *ngFor="
//               let item of rowsOf(gid);
//               let idx = index;
//               trackBy: trackByRowId
//             "
//           >
//             <div class="num muted">{{ idx + 1 }}</div>
//             <app-product-select
//               [products]="products"
//               [customerId]="customerId"
//               [value]="item.productId"
//               (valueChange)="onProductPicked(item, $event)"
//             ></app-product-select>
//             <input disabled [value]="fmtMoney(unitPriceOf(item))" />
//             <input
//               type="number"
//               min="1"
//               step="1"
//               placeholder="Enter qty"
//               autocomplete="off"
//               [(ngModel)]="item.packets"
//               (ngModelChange)="onPacketsChange(item)"
//               (focus)="selectOnFocus($event)"
//             />
//             <div class="right num">{{ fmtMoney(lineTotal(item)) }}</div>
//             <button
//               class="icon-btn danger"
//               title="Remove row"
//               (click)="removeRow(item.rowId)"
//             >
//               <i class="fa-solid fa-xmark"></i>
//             </button>
//           </div>
//         </ng-template>

//         <div class="panel">
//           <div class="panel-head"><h3>Bill Items</h3></div>
//           <div class="panel-body pad">
//             <div class="table-wrap">
//               <div class="item-row head">
//                 <div>#</div>
//                 <div>Product</div>
//                 <div>Unit Price</div>
//                 <div>Packets</div>
//                 <div class="right">Total</div>
//                 <div></div>
//               </div>
//               <div
//                 *ngIf="!items.length && !groups.length"
//                 class="empty-state"
//                 style="padding:26px;"
//               >
//                 <div class="ic"><i class="fa-solid fa-table-list"></i></div>
//                 Click "Add Row" to select products for this bill.
//               </div>
//               <ng-container
//                 *ngTemplateOutlet="rowsTpl; context: { gid: '' }"
//               ></ng-container>
//             </div>

//             <div
//               class="group-block"
//               *ngFor="let g of groups; let gi = index; trackBy: trackByGroupId"
//             >
//               <div class="group-head">
//                 <i class="fa-solid fa-user muted"></i>
//                 <input
//                   class="group-name"
//                   [(ngModel)]="g.personName"
//                   maxlength="100"
//                   placeholder="Person name (e.g. Ahmed)"
//                   autocomplete="off"
//                 />
//                 <button
//                   class="icon-btn danger"
//                   title="Remove this person and their rows"
//                   (click)="removeGroup(g.groupId)"
//                 >
//                   <i class="fa-solid fa-trash"></i>
//                 </button>
//               </div>
//               <div class="table-wrap">
//                 <div class="item-row head">
//                   <div>#</div>
//                   <div>Product</div>
//                   <div>Unit Price</div>
//                   <div>Packets</div>
//                   <div class="right">Total</div>
//                   <div></div>
//                 </div>
//                 <div
//                   *ngIf="!rowsOf(g.groupId).length"
//                   class="empty-state"
//                   style="padding:14px;"
//                 >
//                   No rows yet for this person.
//                 </div>
//                 <ng-container
//                   *ngTemplateOutlet="rowsTpl; context: { gid: g.groupId }"
//                 ></ng-container>
//               </div>
//               <div class="group-foot">
//                 <button
//                   class="btn btn-sm btn-outline"
//                   (click)="addRow(g.groupId)"
//                 >
//                   <i class="fa-solid fa-plus"></i>&nbsp;Add Row
//                 </button>
//                 <div>
//                   Total{{
//                     g.personName.trim() ? ' — ' + g.personName.trim() : ''
//                   }}:
//                   <strong class="num">{{
//                     fmtMoney(groupTotal(g.groupId))
//                   }}</strong>
//                 </div>
//               </div>
//             </div>

//             <div class="bill-items-actions" style="margin-top:14px;">
//               <div style="display:flex;gap:8px;flex-wrap:wrap;">
//                 <button class="btn btn-sm btn-dark" (click)="addRow('')">
//                   <i class="fa-solid fa-plus"></i>&nbsp;Add Row
//                 </button>
//                 <button class="btn btn-sm btn-outline" (click)="addGroup()">
//                   <i class="fa-solid fa-user-plus"></i>&nbsp;Add Person Name
//                 </button>
//               </div>
//               <div style="font-size:15px;">
//                 Items Subtotal:
//                 <strong class="num">{{ fmtMoney(itemsSubtotal()) }}</strong>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div style="display:flex;justify-content:space-between;gap:10px;">
//           <button class="btn btn-outline" (click)="step = 1">
//             <i class="fa-solid fa-arrow-left"></i>&nbsp;Back
//           </button>
//           <button class="btn btn-primary" (click)="goToSummary()">
//             Next: Billing Summary&nbsp;<i class="fa-solid fa-arrow-right"></i>
//           </button>
//         </div>
//       </ng-container>

//       <!-- STEP 3: BILLING SUMMARY -->
//       <ng-container *ngIf="step === 3">
//         <div class="grid-2">
//           <div class="panel">
//             <div class="panel-head">
//               <h3>Billing Summary — {{ selectedCustomer()?.fullName }}</h3>
//             </div>
//             <div class="panel-body pad">
//               <div class="summary-line">
//                 <span>Subtotal</span
//                 ><span class="v">{{ fmtMoney(itemsSubtotal()) }}</span>
//               </div>
//               <div class="summary-line">
//                 <span>Discount</span
//                 ><input
//                   type="number"
//                   autocomplete="off"
//                   [(ngModel)]="discount"
//                   (ngModelChange)="recalc()"
//                   (focus)="selectOnFocus($event)"
//                 />
//               </div>
//               <div class="summary-line">
//                 <span>Delivery Charges</span
//                 ><input
//                   type="number"
//                   autocomplete="off"
//                   [(ngModel)]="deliveryCharges"
//                   (ngModelChange)="recalc()"
//                   (focus)="selectOnFocus($event)"
//                 />
//               </div>
//               <div class="summary-line">
//                 <span>Rent Charges</span
//                 ><input
//                   type="number"
//                   autocomplete="off"
//                   [(ngModel)]="rentCharges"
//                   (ngModelChange)="recalc()"
//                   (focus)="selectOnFocus($event)"
//                 />
//               </div>
//               <div class="summary-line">
//                 <span>Extra Charges</span
//                 ><input
//                   type="number"
//                   autocomplete="off"
//                   [(ngModel)]="extraCharges"
//                   (ngModelChange)="recalc()"
//                   (focus)="selectOnFocus($event)"
//                 />
//               </div>
//               <div class="summary-line">
//                 <span
//                   >Previous Arrears
//                   <span class="badge badge-due" *ngIf="previousArrears > 0"
//                     >auto</span
//                   ></span
//                 ><span class="v">{{ fmtMoney(previousArrears) }}</span>
//               </div>
//               <div class="summary-line" *ngIf="advanceCredit > 0">
//                 <span
//                   >Advance Payment
//                   <span class="badge badge-paid">auto</span></span
//                 ><span class="v">- {{ fmtMoney(advanceCredit) }}</span>
//               </div>
//               <div class="summary-line">
//                 <span
//                   >Advance Adjustment
//                   <span class="muted"
//                     >(available {{ fmtMoney(availableAdvance) }})</span
//                   ></span
//                 >
//                 <input
//                   type="number"
//                   autocomplete="off"
//                   [(ngModel)]="advanceUsed"
//                   [max]="availableAdvance"
//                   (ngModelChange)="recalc()"
//                   (focus)="selectOnFocus($event)"
//                 />
//               </div>
//               <div class="summary-line total">
//                 <span>Grand Total</span
//                 ><span class="v">{{ fmtMoney(grandTotal) }}</span>
//               </div>
//               <div
//                 class="summary-line"
//                 style="margin-top:10px;flex-wrap:wrap;gap:6px;"
//               >
//                 <span>Received Amount</span>
//                 <div
//                   style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;"
//                 >
//                   <input
//                     #rcvDate
//                     type="date"
//                     title="Date this amount was received"
//                     aria-label="Received date"
//                     [(ngModel)]="receivedDate"
//                     (click)="openDatePicker(rcvDate)"
//                     style="width:150px;text-align:left;cursor:pointer;"
//                   />
//                   <button
//                     type="button"
//                     class="btn btn-sm btn-outline"
//                     title="Open calendar"
//                     aria-label="Open calendar to choose received date"
//                     (click)="openDatePicker(rcvDate)"
//                   >
//                     <i class="fa-solid fa-calendar-days"></i>
//                   </button>
//                   <input
//                     type="number"
//                     autocomplete="off"
//                     [(ngModel)]="receivedAmount"
//                     (ngModelChange)="recalc()"
//                     (focus)="selectOnFocus($event)"
//                   />
//                 </div>
//               </div>
//               <div class="summary-line">
//                 <span>Payment Method</span>
//                 <select
//                   [(ngModel)]="paymentMethod"
//                   style="padding:6px 8px;border:1.5px solid var(--line);border-radius:var(--radius);"
//                 >
//                   <option>Bank Transfer</option>
//                   <option>Cash</option>
//                   <option>Cheque</option>
//                   <option>Online</option>
//                 </select>
//               </div>
//               <div class="summary-line total" style="border-top:none;">
//                 <span>Remaining Balance</span>
//                 <span
//                   class="v"
//                   [style.color]="remaining > 0 ? 'var(--rust)' : 'var(--green)'"
//                   >{{ fmtMoney(remaining) }}</span
//                 >
//               </div>
//               <div class="field" style="margin-top:14px;">
//                 <label>Remarks</label>
//                 <textarea
//                   rows="2"
//                   [(ngModel)]="remarks"
//                   placeholder="Optional notes for this bill"
//                 ></textarea>
//               </div>
//             </div>
//           </div>
//           <div class="panel">
//             <div class="panel-head"><h3>Items in this Bill</h3></div>
//             <div class="panel-body pad">
//               <div class="table-wrap">
//                 <table>
//                   <thead>
//                     <tr>
//                       <th>#</th>
//                       <th>Product</th>
//                       <th class="right">Packets</th>
//                       <th class="right">Rate</th>
//                       <th class="right">Total</th>
//                       <th *ngIf="hasPersonColumn()">Person</th>
//                     </tr>
//                   </thead>
//                   <tbody *ngFor="let sec of draftSections()">
//                     <tr *ngFor="let i of sec.rows; let idx = index">
//                       <td class="num muted">{{ idx + 1 }}</td>
//                       <td>{{ productNameOf(i) }}</td>
//                       <td class="right num">{{ i.packets }}</td>
//                       <td class="right num">{{ fmtMoney(unitPriceOf(i)) }}</td>
//                       <td class="right num">{{ fmtMoney(lineTotal(i)) }}</td>
//                       <td *ngIf="hasPersonColumn()" style="font-weight: 600;">
//                         {{ idx === 0 ? sec.personName : '' }}
//                       </td>
//                     </tr>
//                   </tbody>
//                   <tfoot>
//                     <tr class="total-row">
//                       <td
//                         colspan="2"
//                         style="vertical-align: top; padding: 8px 16px;"
//                       >
//                         Total
//                       </td>
//                       <td
//                         class="right num"
//                         style="vertical-align: top; padding: 8px 16px;"
//                       >
//                         {{ totalPackets() }}
//                       </td>
//                       <td style="padding: 8px 16px;"></td>
//                       <td
//                         class="right num"
//                         style="vertical-align: top; padding: 8px 16px;"
//                       >
//                         {{ fmtMoney(itemsSubtotal()) }}
//                       </td>
//                       <td
//                         *ngIf="hasPersonColumn()"
//                         style="vertical-align: top; padding: 8px 16px;"
//                       >
//                         <div
//                           *ngFor="let p of namedPersons()"
//                           style="font-size: 11px; font-weight: normal; color: var(--ink-faint);"
//                         >
//                           {{ p.name }}: {{ fmtMoney(p.total) }}
//                         </div>
//                       </td>
//                     </tr>
//                   </tfoot>
//                 </table>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div style="display:flex;justify-content:space-between;gap:10px;">
//           <button class="btn btn-outline" (click)="step = 2">
//             <i class="fa-solid fa-arrow-left"></i>&nbsp;Back
//           </button>
//           <button
//             class="btn btn-primary"
//             [disabled]="saving"
//             (click)="submitBill()"
//           >
//             <i class="fa-solid fa-check"></i>&nbsp;{{
//               editMode ? 'Save Changes' : 'Save & Generate Invoice'
//             }}
//           </button>
//         </div>
//       </ng-container>
//     </ng-container>

//     <app-invoice-preview
//       [bill]="savedBill"
//       (close)="onInvoiceClosed()"
//     ></app-invoice-preview>
//   `,
// })
// export class NewBillComponent implements OnInit {
//   step = 1;
//   customers: Customer[] = [];
//   products: Product[] = [];
//   customerId = '';
//   biltiNumber = '';
//   driverName = '';
//   driverPhone = '';
//   date = todayIso();
//   items: DraftItem[] = [];
//   groups: { groupId: string; personName: string }[] = [];
//   private requestId = newRequestId();
//   private rowSeq = 0;
//   discount = 0;
//   deliveryCharges = 0;
//   rentCharges = 0;
//   extraCharges = 0;
//   advanceUsed = 0;
//   receivedAmount = 0;
//   /** Date the received amount was actually received (YYYY-MM-DD). */
//   receivedDate = localTodayIso();
//   paymentMethod = 'Bank Transfer';
//   remarks = '';
//   previousArrears = 0;
//   advanceCredit = 0;
//   loadingArrears = false;
//   availableAdvance = 0;
//   grandTotal = 0;
//   remaining = 0;
//   saving = false;
//   savedBill: Bill | null = null;
//   editMode = false;
//   editingBillId: string | null = null;
//   loadingBill = false;
//   fmtMoney = fmtMoney;

//   constructor(
//     private customerService: CustomerService,
//     private productService: ProductService,
//     private billService: BillService,
//     private paymentService: PaymentService,
//     private toast: ToastService,
//     private route: ActivatedRoute,
//     private router: Router,
//   ) {}

//   ngOnInit(): void {
//     this.customerService.list().subscribe({
//       next: (res) => (this.customers = res.data),
//       error: () => this.toast.error('Could not load the customer list.'),
//     });
//     const id = this.route.snapshot.paramMap.get('id');
//     if (id) {
//       this.editMode = true;
//       this.editingBillId = id;
//       this.loadBillForEdit(id);
//     }
//   }

//   private loadBillForEdit(id: string): void {
//     this.loadingBill = true;
//     this.loadingArrears = true;
//     this.billService.get(id).subscribe({
//       next: (res) => {
//         const bill = res.data;
//         const customer = bill.customerId as Customer;
//         this.customerId =
//           typeof customer === 'string' ? customer : customer?._id || '';
//         this.biltiNumber = bill.biltiNumber || '';
//         this.driverName = bill.driverName || '';
//         this.driverPhone = bill.driverPhone || '';
//         this.date = (bill.date || '').slice(0, 10) || todayIso();
//         const billItems = bill.items || [];
//         this.groups = (bill.groups || []).map((g: BillGroup) => ({
//           groupId: g.groupId,
//           personName: g.personName,
//         }));
//         const knownGroups = new Set(this.groups.map((g) => g.groupId));
//         this.items = billItems.map((i) => ({
//           rowId: this.nextRowId(),
//           groupId: i.groupId && knownGroups.has(i.groupId) ? i.groupId : '',
//           productId:
//             typeof i.productId === 'string' ? i.productId : String(i.productId),
//           packets: Number(i.packets) || 1,
//           savedSnapshot: {
//             productName: i.productName || '',
//             qtyPerPacket: i.qtyPerPacket || '',
//             type: i.type || '',
//             unitPrice: Number(i.unitPrice) || 0,
//           },
//         }));
//         this.discount = Number(bill.discount) || 0;
//         this.deliveryCharges = Number(bill.deliveryCharges) || 0;
//         this.rentCharges = Number(bill.rentCharges) || 0;
//         this.extraCharges = Number(bill.extraCharges) || 0;
//         this.advanceUsed = Number(bill.advanceUsed) || 0;
//         this.advanceCredit = Number(bill.advanceCredit) || 0;
//         this.receivedAmount = Number(bill.receivedAmount) || 0;
//         this.loadReceivedDate(bill._id);
//         this.paymentMethod = bill.paymentMethod || 'Bank Transfer';
//         this.remarks = bill.remarks || '';
//         if (!this.customerId) {
//           this.loadingBill = false;
//           this.loadingArrears = false;
//           this.toast.error(
//             'This bill has no valid customer on record and cannot be edited.',
//           );
//           this.router.navigate(['/billinghistory']);
//           return;
//         }
//         forkJoin({
//           products: this.productService.list(this.customerId),
//           context: this.billService.getBillingContext(
//             this.customerId,
//             this.editingBillId || undefined,
//           ),
//         }).subscribe({
//           next: ({ products, context }) => {
//             this.products = this.withMissingBillProducts(
//               products.data,
//               billItems,
//             );
//             this.previousArrears = context.data.previousArrears;
//             this.advanceCredit = context.data.advanceCredit || 0;
//             this.availableAdvance = context.data.availableAdvance;
//             this.loadingBill = false;
//             this.loadingArrears = false;
//           },
//           error: () => {
//             this.loadingBill = false;
//             this.loadingArrears = false;
//             this.toast.error(
//               "Bill loaded, but this customer's product catalogue or arrears could not be loaded.",
//             );
//           },
//         });
//       },
//       error: (err) => {
//         this.loadingBill = false;
//         this.loadingArrears = false;
//         this.toast.error(
//           err?.error?.message || 'Could not load this bill for editing.',
//         );
//         this.router.navigate(['/billinghistory']);
//       },
//     });
//   }

//   private withMissingBillProducts(
//     liveProducts: Product[],
//     billItems: BillItem[],
//   ): Product[] {
//     const known = new Set(liveProducts.map((p) => p._id));
//     const synthesized: Product[] = [];
//     const seen = new Set<string>();
//     for (const i of billItems) {
//       const id =
//         typeof i.productId === 'string' ? i.productId : String(i.productId);
//       if (!id || known.has(id) || seen.has(id)) continue;
//       seen.add(id);
//       synthesized.push({
//         _id: id,
//         customerId: this.customerId,
//         countNumber: '',
//         type: i.type || '',
//         description: i.productName
//           ? `${i.productName} (no longer in catalogue)`
//           : 'Unavailable product',
//         qtyPerPacket: i.qtyPerPacket || '',
//         rate: Number(i.unitPrice) || 0,
//         createdAt: '',
//       });
//     }
//     return synthesized.length
//       ? [...liveProducts, ...synthesized]
//       : liveProducts;
//   }

//   selectedCustomer(): Customer | undefined {
//     return this.customers.find((c) => c._id === this.customerId);
//   }

//   onCustomerChange(): void {
//     if (this.editMode) return;
//     this.products = [];
//     this.items = [];
//     this.groups = [];
//     this.previousArrears = 0;
//     this.advanceCredit = 0;
//     if (this.customerId) this.fetchArrearsPreview(this.customerId);
//   }

//   private fetchArrearsPreview(customerId: string): void {
//     this.loadingArrears = true;
//     this.billService
//       .getBillingContext(
//         customerId,
//         this.editMode ? this.editingBillId || undefined : undefined,
//       )
//       .subscribe({
//         next: (res) => {
//           this.previousArrears = res.data.previousArrears;
//           this.advanceCredit = res.data.advanceCredit || 0;
//           this.availableAdvance = res.data.availableAdvance;
//           this.loadingArrears = false;
//         },
//         error: () => {
//           this.loadingArrears = false;
//         },
//       });
//   }

//   goToItems(): void {
//     if (!this.customerId) {
//       this.toast.error('Please select a customer first.');
//       return;
//     }
//     this.productService.list(this.customerId).subscribe({
//       next: (res) => {
//         this.products = res.data;
//         this.step = 2;
//       },
//       error: () =>
//         this.toast.error(
//           "Could not load this customer's products. Please try again.",
//         ),
//     });
//   }

//   private nextRowId(): string {
//     this.rowSeq += 1;
//     return 'row-' + this.rowSeq;
//   }
//   trackByRowId(_index: number, item: DraftItem): string {
//     return item.rowId;
//   }
//   addRow(groupId = ''): void {
//     if (!this.products.length) {
//       this.toast.error(
//         'This customer has no products yet — add their catalogue in Products & Price first.',
//       );
//       return;
//     }
//     this.items.push({
//       rowId: this.nextRowId(),
//       productId: '',
//       packets: 1,
//       groupId,
//     });
//   }
//   removeRow(rowId: string): void {
//     this.items = this.items.filter((i) => i.rowId !== rowId);
//   }
//   rowsOf(groupId: string): DraftItem[] {
//     return this.items.filter((i) => (i.groupId || '') === groupId);
//   }
//   trackByGroupId(_index: number, g: { groupId: string }): string {
//     return g.groupId;
//   }
//   addGroup(): void {
//     if (!this.products.length) {
//       this.toast.error(
//         'This customer has no products yet — add their catalogue in Products & Price first.',
//       );
//       return;
//     }
//     this.rowSeq += 1;
//     const groupId = 'grp-' + Date.now().toString(36) + '-' + this.rowSeq;
//     this.groups.push({ groupId, personName: '' });
//     this.addRow(groupId);
//   }
//   removeGroup(groupId: string): void {
//     const rows = this.rowsOf(groupId).length;
//     if (rows && !confirm(`Remove this person and their ${rows} row(s)?`))
//       return;
//     this.items = this.items.filter((i) => i.groupId !== groupId);
//     this.groups = this.groups.filter((g) => g.groupId !== groupId);
//   }
//   groupTotal(groupId: string): number {
//     return this.rowsOf(groupId).reduce((s, i) => s + this.lineTotal(i), 0);
//   }
//   onProductPicked(item: DraftItem, productId: string): void {
//     item.productId = productId;
//     this.onProductChange(item);
//   }
//   onProductChange(item: DraftItem): void {
//     item.packets = 1;
//   }
//   onPacketsChange(item: DraftItem): void {
//     const n = Number(item.packets);
//     item.packets = !n || n < 1 ? 1 : Math.floor(n);
//   }
//   productOf(item: DraftItem): Product | undefined {
//     return this.products.find((p) => p._id === item.productId);
//   }

//   unitPriceOf(item: DraftItem): number {
//     const live = this.productOf(item)?.rate;
//     if (live !== undefined) return live;
//     return item.savedSnapshot?.unitPrice ?? 0;
//   }
//   qtyPerPacketOf(item: DraftItem): string {
//     const live = this.productOf(item)?.qtyPerPacket;
//     if (live !== undefined) return live;
//     return item.savedSnapshot?.qtyPerPacket || '—';
//   }
//   totalQtyNum(item: DraftItem): number {
//     const q = this.qtyPerPacketOf(item);
//     return calcTotalQty(q === '—' ? '' : q, Number(item.packets) || 0);
//   }
//   qtyText(n: number): string {
//     return fmtQty(n);
//   }
//   totalPackets(): number {
//     return this.items.reduce((s, i) => s + (Number(i.packets) || 0), 0);
//   }
//   totalQtyAll(): number {
//     return this.items.reduce((s, i) => s + this.totalQtyNum(i), 0);
//   }

//   // yahan personName.trim() use kiya hai taake type karte waqt hi read ho jaye
//   draftSections(): {
//     groupId: string;
//     personName: string;
//     rows: DraftItem[];
//     packets: number;
//     totalQty: number;
//     total: number;
//   }[] {
//     const make = (groupId: string, personName: string) => {
//       const rows = this.rowsOf(groupId);
//       return {
//         groupId,
//         personName,
//         rows,
//         packets: rows.reduce((s, i) => s + (Number(i.packets) || 0), 0),
//         totalQty: rows.reduce((s, i) => s + this.totalQtyNum(i), 0),
//         total: rows.reduce((s, i) => s + this.lineTotal(i), 0),
//       };
//     };
//     const out = [];
//     const main = make('', '');
//     if (main.rows.length) out.push(main);
//     for (const g of this.groups) {
//       const sec = make(g.groupId, g.personName.trim());
//       if (sec.rows.length) out.push(sec);
//     }
//     return out;
//   }
//   productNameOf(item: DraftItem): string {
//     const live = this.productOf(item)?.description;
//     if (live) return live;
//     return item.savedSnapshot?.productName || '—';
//   }
//   lineTotal(item: DraftItem): number {
//     return this.unitPriceOf(item) * (Number(item.packets) || 0);
//   }
//   itemsSubtotal(): number {
//     return this.items.reduce((s, i) => s + this.lineTotal(i), 0);
//   }

//   /** The Person column exists only when Add Person Name was used and a name is entered. */
//   hasPersonColumn(): boolean {
//     return this.groups.some(
//       (g) => g.personName.trim() && this.rowsOf(g.groupId).length,
//     );
//   }

//   namedPersons(): { name: string; total: number }[] {
//     return this.groups
//       .filter((g) => g.personName.trim())
//       .map((g) => ({
//         name: g.personName.trim(),
//         total: this.groupTotal(g.groupId),
//       }))
//       .filter((p) => p.total > 0);
//   }

//   private itemsProblem(): string {
//     if (!this.items.length || this.items.some((i) => !i.productId))
//       return 'Add at least one product row and select a product for each.';
//     for (const g of this.groups) {
//       if (!g.personName.trim())
//         return 'Enter a name for every person you added (or remove the empty one).';
//       if (!this.rowsOf(g.groupId).length)
//         return `Add at least one product row for ${g.personName.trim()}, or remove that person.`;
//     }
//     return '';
//   }

//   goToSummary(): void {
//     const problem = this.itemsProblem();
//     if (problem) {
//       this.toast.error(problem);
//       return;
//     }
//     this.billService
//       .getBillingContext(
//         this.customerId,
//         this.editMode ? this.editingBillId || undefined : undefined,
//       )
//       .subscribe({
//         next: (res) => {
//           this.previousArrears = res.data.previousArrears;
//           this.advanceCredit = res.data.advanceCredit || 0;
//           this.availableAdvance = res.data.availableAdvance;
//           if (!this.editMode) {
//             this.advanceUsed = 0;
//             this.receivedAmount = 0;
//             this.receivedDate = localTodayIso();
//           }
//           this.step = 3;
//           this.recalc();
//         },
//         error: () =>
//           this.toast.error(
//             'Could not calculate arrears/advance for this customer. Please try again.',
//           ),
//       });
//   }

//   /** Edit mode: show the date the bill's own received amount was recorded on. */
//   private loadReceivedDate(billId: string): void {
//     this.paymentService.list({ billId }).subscribe({
//       next: (res) => {
//         const own = (res.data || []).find(
//           (p: any) =>
//             p.source === 'bill' || p.remarks === 'Payment at bill creation',
//         );
//         if (own?.paymentDate) {
//           this.receivedDate = new Date(own.paymentDate).toLocaleDateString(
//             'en-CA',
//           );
//         }
//       },
//       error: () => {},
//     });
//   }

//   /** Opens the browser's calendar so any (previous or later) received date can be picked. */
//   openDatePicker(input: HTMLInputElement): void {
//     try {
//       (input as any).showPicker?.();
//     } catch {
//       input.focus();
//     }
//   }

//   selectOnFocus(event: Event): void {
//     const input = event.target as HTMLInputElement;
//     input.select();
//   }

//   recalc(): void {
//     const subtotal = this.itemsSubtotal();
//     const advanceUsed = Math.max(
//       0,
//       Math.min(Number(this.advanceUsed) || 0, this.availableAdvance),
//     );
//     this.grandTotal =
//       subtotal -
//       (Number(this.discount) || 0) +
//       (Number(this.deliveryCharges) || 0) -
//       (Number(this.rentCharges) || 0) +
//       (Number(this.extraCharges) || 0) +
//       this.previousArrears -
//       this.advanceCredit -
//       advanceUsed;
//     this.remaining = this.grandTotal - (Number(this.receivedAmount) || 0);
//   }

//   submitBill(): void {
//     if (this.saving) return;
//     const problem = this.itemsProblem();
//     if (problem) {
//       this.toast.error(problem);
//       return;
//     }
//     this.recalc();
//     this.saving = true;
//     const payload = {
//       customerId: this.customerId,
//       biltiNumber: this.biltiNumber,
//       driverName: this.driverName,
//       driverPhone: this.driverPhone,
//       date: this.date,
//       items: this.items.map((i) => ({
//         productId: i.productId,
//         packets: Number(i.packets) || 1,
//         groupId: i.groupId || '',
//       })),
//       groups: this.groups.map((g) => ({
//         groupId: g.groupId,
//         personName: g.personName.trim(),
//       })),
//       discount: Number(this.discount) || 0,
//       deliveryCharges: Number(this.deliveryCharges) || 0,
//       rentCharges: Number(this.rentCharges) || 0,
//       extraCharges: Number(this.extraCharges) || 0,
//       advanceUsed: Number(this.advanceUsed) || 0,
//       receivedAmount: Number(this.receivedAmount) || 0,
//       receivedDate: this.receivedDate || localTodayIso(),
//       paymentMethod: this.paymentMethod,
//       remarks: this.remarks,
//       ...(this.editMode ? {} : { clientRequestId: this.requestId }),
//     };
//     const request =
//       this.editMode && this.editingBillId
//         ? this.billService.update(this.editingBillId, payload)
//         : this.billService.create(payload);
//     request.subscribe({
//       next: (res) => {
//         this.saving = false;
//         this.toast.success(
//           this.editMode
//             ? 'Bill updated successfully.'
//             : 'Bill saved successfully.',
//         );
//         this.savedBill = this.withSubmittedPersons(res.data, payload);
//         if (!this.editMode) this.requestId = newRequestId();
//       },
//       error: (err) => {
//         this.saving = false;
//         this.toast.error(
//           err?.error?.message ||
//             'Could not save this bill. Please check the details and try again.',
//         );
//       },
//     });
//   }

//   /**
//    * The invoice image is drawn from the bill returned by the server. If that
//    * response comes back without the person groups (e.g. an older backend that
//    * does not store them), fill in exactly the names/groupIds that were just
//    * submitted so the invoice and saved image still show the Person column.
//    * A response that already carries the groups is returned untouched, so
//    * names are never duplicated.
//    */
//   private withSubmittedPersons(
//     bill: Bill,
//     payload: {
//       items: { groupId: string }[];
//       groups: { groupId: string; personName: string }[];
//     },
//   ): Bill {
//     if (!bill || !payload.groups.length) return bill;
//     if ((bill.groups || []).length) return bill;
//     const items = (bill.items || []).map((it, idx) => ({
//       ...it,
//       groupId: it.groupId || payload.items[idx]?.groupId || '',
//     }));
//     return { ...bill, items, groups: payload.groups.map((g) => ({ ...g })) };
//   }

//   onInvoiceClosed(): void {
//     this.savedBill = null;
//     if (this.editMode) this.router.navigate(['/billinghistory']);
//     else this.resetAll();
//   }

//   cancel(): void {
//     if (this.editMode) this.router.navigate(['/billinghistory']);
//     else this.resetAll();
//   }

//   resetAll(): void {
//     this.step = 1;
//     this.customerId = '';
//     this.biltiNumber = '';
//     this.driverName = '';
//     this.driverPhone = '';
//     this.date = todayIso();
//     this.items = [];
//     this.groups = [];
//     this.requestId = newRequestId();
//     this.discount = 0;
//     this.deliveryCharges = 0;
//     this.rentCharges = 0;
//     this.extraCharges = 0;
//     this.advanceUsed = 0;
//     this.receivedAmount = 0;
//     this.receivedDate = localTodayIso();
//     this.paymentMethod = 'Bank Transfer';
//     this.remarks = '';
//     this.previousArrears = 0;
//     this.advanceCredit = 0;
//   }
// }

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin, Subscription } from 'rxjs';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { ProductService } from '../../services/product.service';
import { BillService } from '../../services/bill.service';
import { PaymentService } from '../../services/payment.service';
import { ToastService } from '../../services/toast.service';
import { Customer, Product, Bill, BillItem, BillGroup } from '../../models';
import { fmtMoney, todayIso } from '../../shared/format.util';
import { InvoicePreviewComponent } from '../../components/invoice-preview/invoice-preview.component';
import { ProductSelectComponent } from '../../components/product-select/product-select.component';
import { calcTotalQty, fmtQty } from '../../shared/bill-groups.util';

/** Today's date (YYYY-MM-DD) in the user's own timezone, for the Received Date picker. */
function localTodayIso(): string {
  return new Date().toLocaleDateString('en-CA');
}

interface DraftItem {
  rowId: string;
  productId: string;
  packets: number;
  groupId: string;
  savedSnapshot?: {
    productName: string;
    qtyPerPacket: string;
    type: string;
    unitPrice: number;
  };
}

function newRequestId(): string {
  const c: any = (globalThis as any).crypto;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  return (
    'req-' +
    Date.now().toString(36) +
    '-' +
    Math.random().toString(36).slice(2, 10)
  );
}

@Component({
  selector: 'app-new-bill',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    InvoicePreviewComponent,
    ProductSelectComponent,
    CustomerSelectComponent,
  ],
  styles: [
    `
      /* Arrears / Advance Amount cards: identical size, spacing and alignment */
      .bal-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
        margin-top: 8px;
        max-width: 640px;
      }
      .bal-card {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-height: 132px;
        padding: 14px 16px;
        border: 1.5px solid var(--line);
        border-left-width: 4px;
        border-radius: var(--radius);
        background: var(--white);
        box-shadow: var(--shadow);
        min-width: 0;
      }
      .bal-card.arrears {
        border-left-color: var(--rust);
      }
      .bal-card.advance {
        border-left-color: var(--green);
      }
      .bal-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--ink-soft);
      }
      .bal-value {
        font-family: var(--font-mono);
        font-size: 22px;
        font-weight: 700;
        line-height: 1.2;
        color: var(--ink);
      }
      .bal-card.arrears .bal-value.has {
        color: var(--rust);
      }
      .bal-card.advance .bal-value.has {
        color: var(--green);
      }
      .bal-break {
        margin-top: auto;
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 12px;
        color: var(--ink-soft);
      }
      .bal-break > div {
        display: flex;
        justify-content: space-between;
        gap: 10px;
      }
      .bal-break b {
        font-family: var(--font-mono);
        font-weight: 600;
        color: var(--ink);
      }
      .bal-hint {
        margin-top: auto;
        font-size: 11.5px;
        color: var(--ink-faint);
        line-height: 1.35;
      }
      .bal-retry {
        background: none;
        border: none;
        padding: 0;
        color: var(--amber-deep);
        font-weight: 600;
        text-decoration: underline;
        cursor: pointer;
        font-size: 11.5px;
        text-transform: none;
        letter-spacing: 0;
      }
      @media (max-width: 560px) {
        .bal-grid {
          grid-template-columns: 1fr;
        }
        .bal-card {
          min-height: 0;
        }
      }
    `,
  ],
  template: `
    <div *ngIf="loadingBill" class="empty-state">
      <div class="ic"><i class="fa-solid fa-spinner fa-spin"></i></div>
      Loading bill…
    </div>

    <ng-container *ngIf="!loadingBill">
      <div class="steps">
        <div class="step" [class.active]="step === 1" [class.done]="step > 1">
          <span class="n">1</span>Order Header
        </div>
        <div class="step" [class.active]="step === 2" [class.done]="step > 2">
          <span class="n">2</span>Products
        </div>
        <div class="step" [class.active]="step === 3">
          <span class="n">3</span>Billing Summary
        </div>
      </div>

      <!-- STEP 1: ORDER HEADER -->
      <ng-container *ngIf="step === 1">
        <div class="panel">
          <div class="panel-head"><h3>Order Header</h3></div>
          <div class="panel-body pad">
            <div class="form-grid">
              <div class="field full">
                <label>Select Customer</label>
                <app-customer-select
                  [(ngModel)]="customerId"
                  (ngModelChange)="onCustomerChange()"
                  [disabled]="editMode"
                  [block]="true"
                  placeholder="— Search customer by name, city or phone —"
                ></app-customer-select>
              </div>
            </div>
            <div class="grid-3" style="margin-top:4px;">
              <div class="field">
                <label>Customer Name</label
                ><input disabled [value]="selectedCustomer()?.fullName || ''" />
              </div>
              <div class="field">
                <label>Phone Number</label
                ><input disabled [value]="selectedCustomer()?.phone || ''" />
              </div>
              <div class="field">
                <label>City</label
                ><input disabled [value]="selectedCustomer()?.city || ''" />
              </div>
            </div>
            <div class="bal-grid" *ngIf="customerId">
              <div class="bal-card arrears">
                <div class="bal-head">
                  <span>Existing Arrears</span>
                  <span class="badge badge-due" *ngIf="loadingArrears"
                    >checking…</span
                  >
                  <button
                    type="button"
                    class="bal-retry"
                    *ngIf="balancesError && !loadingArrears"
                    (click)="retryBalances()"
                  >
                    Retry
                  </button>
                </div>
                <div class="bal-value" [class.has]="previousArrears > 0">
                  {{ fmtMoney(previousArrears) }}
                </div>
                <div class="bal-hint">
                  Unpaid balance from this customer's earlier bills and manual
                  arrears — carried forward into this bill's summary.
                </div>
              </div>
              <div class="bal-card advance">
                <div class="bal-head">
                  <span>Advance Amount</span>
                  <span class="badge badge-due" *ngIf="loadingArrears"
                    >checking…</span
                  >
                </div>
                <div
                  class="bal-value"
                  [class.has]="advanceCredit + availableAdvance > 0"
                >
                  {{ fmtMoney(advanceCredit + availableAdvance) }}
                </div>
                <div class="bal-break">
                  <div>
                    <span>Excess paid (auto-deducted)</span
                    ><b>{{ fmtMoney(advanceCredit) }}</b>
                  </div>
                  <div>
                    <span>Deposits (use at billing step)</span
                    ><b>{{ fmtMoney(availableAdvance) }}</b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="panel">
          <div class="panel-head"><h3>Delivery Information</h3></div>
          <div class="panel-body pad">
            <div class="grid-3">
              <div class="field">
                <label>Bilti Number</label
                ><input [(ngModel)]="biltiNumber" placeholder="e.g. BL-4471" />
              </div>
              <div class="field">
                <label>Driver Name</label
                ><input
                  [(ngModel)]="driverName"
                  placeholder="e.g. Naseer Ahmed"
                />
              </div>
              <div class="field">
                <label>Driver Phone Number</label
                ><input [(ngModel)]="driverPhone" placeholder="03xx-xxxxxxx" />
              </div>
            </div>
            <div class="field" style="margin-top:14px;max-width:220px;">
              <label>Bill Date</label><input type="date" [(ngModel)]="date" />
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button class="btn btn-outline" (click)="cancel()">Cancel</button>
          <button class="btn btn-primary" (click)="goToItems()">
            Next: Add Products&nbsp;<i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </ng-container>

      <!-- STEP 2: PRODUCTS -->
      <ng-container *ngIf="step === 2">
        <ng-template #rowsTpl let-gid="gid">
          <div
            class="item-row"
            *ngFor="
              let item of rowsOf(gid);
              let idx = index;
              trackBy: trackByRowId
            "
          >
            <div class="num muted">{{ idx + 1 }}</div>
            <app-product-select
              [products]="products"
              [customerId]="customerId"
              [value]="item.productId"
              (valueChange)="onProductPicked(item, $event)"
            ></app-product-select>
            <input disabled [value]="fmtMoney(unitPriceOf(item))" />
            <input
              type="number"
              min="1"
              step="1"
              placeholder="Enter qty"
              autocomplete="off"
              [(ngModel)]="item.packets"
              (ngModelChange)="onPacketsChange(item)"
              (focus)="selectOnFocus($event)"
            />
            <div class="right num">{{ fmtMoney(lineTotal(item)) }}</div>
            <button
              class="icon-btn danger"
              title="Remove row"
              (click)="removeRow(item.rowId)"
            >
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </ng-template>

        <div class="panel">
          <div class="panel-head"><h3>Bill Items</h3></div>
          <div class="panel-body pad">
            <div class="table-wrap">
              <div class="item-row head">
                <div>#</div>
                <div>Product</div>
                <div>Unit Price</div>
                <div>Packets</div>
                <div class="right">Total</div>
                <div></div>
              </div>
              <div
                *ngIf="!items.length && !groups.length"
                class="empty-state"
                style="padding:26px;"
              >
                <div class="ic"><i class="fa-solid fa-table-list"></i></div>
                Click "Add Row" to select products for this bill.
              </div>
              <ng-container
                *ngTemplateOutlet="rowsTpl; context: { gid: '' }"
              ></ng-container>
            </div>

            <div
              class="group-block"
              *ngFor="let g of groups; let gi = index; trackBy: trackByGroupId"
            >
              <div class="group-head">
                <i class="fa-solid fa-user muted"></i>
                <input
                  class="group-name"
                  [(ngModel)]="g.personName"
                  maxlength="100"
                  placeholder="Person name (e.g. Ahmed)"
                  autocomplete="off"
                />
                <button
                  class="icon-btn danger"
                  title="Remove this person and their rows"
                  (click)="removeGroup(g.groupId)"
                >
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
              <div class="table-wrap">
                <div class="item-row head">
                  <div>#</div>
                  <div>Product</div>
                  <div>Unit Price</div>
                  <div>Packets</div>
                  <div class="right">Total</div>
                  <div></div>
                </div>
                <div
                  *ngIf="!rowsOf(g.groupId).length"
                  class="empty-state"
                  style="padding:14px;"
                >
                  No rows yet for this person.
                </div>
                <ng-container
                  *ngTemplateOutlet="rowsTpl; context: { gid: g.groupId }"
                ></ng-container>
              </div>
              <div class="group-foot">
                <button
                  class="btn btn-sm btn-outline"
                  (click)="addRow(g.groupId)"
                >
                  <i class="fa-solid fa-plus"></i>&nbsp;Add Row
                </button>
                <div>
                  Total{{
                    g.personName.trim() ? ' — ' + g.personName.trim() : ''
                  }}:
                  <strong class="num">{{
                    fmtMoney(groupTotal(g.groupId))
                  }}</strong>
                </div>
              </div>
            </div>

            <div class="bill-items-actions" style="margin-top:14px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-sm btn-dark" (click)="addRow('')">
                  <i class="fa-solid fa-plus"></i>&nbsp;Add Row
                </button>
                <button class="btn btn-sm btn-outline" (click)="addGroup()">
                  <i class="fa-solid fa-user-plus"></i>&nbsp;Add Person Name
                </button>
              </div>
              <div style="font-size:15px;">
                Items Subtotal:
                <strong class="num">{{ fmtMoney(itemsSubtotal()) }}</strong>
              </div>
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;gap:10px;">
          <button class="btn btn-outline" (click)="step = 1">
            <i class="fa-solid fa-arrow-left"></i>&nbsp;Back
          </button>
          <button class="btn btn-primary" (click)="goToSummary()">
            Next: Billing Summary&nbsp;<i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </ng-container>

      <!-- STEP 3: BILLING SUMMARY -->
      <ng-container *ngIf="step === 3">
        <div class="grid-2">
          <div class="panel">
            <div class="panel-head">
              <h3>Billing Summary — {{ selectedCustomer()?.fullName }}</h3>
            </div>
            <div class="panel-body pad">
              <div class="summary-line">
                <span>Subtotal</span
                ><span class="v">{{ fmtMoney(itemsSubtotal()) }}</span>
              </div>
              <div class="summary-line">
                <span>Discount</span
                ><input
                  type="number"
                  autocomplete="off"
                  [(ngModel)]="discount"
                  (ngModelChange)="recalc()"
                  (focus)="selectOnFocus($event)"
                />
              </div>
              <div class="summary-line">
                <span>Delivery Charges</span
                ><input
                  type="number"
                  autocomplete="off"
                  [(ngModel)]="deliveryCharges"
                  (ngModelChange)="recalc()"
                  (focus)="selectOnFocus($event)"
                />
              </div>
              <div class="summary-line">
                <span>Rent Charges</span
                ><input
                  type="number"
                  autocomplete="off"
                  [(ngModel)]="rentCharges"
                  (ngModelChange)="recalc()"
                  (focus)="selectOnFocus($event)"
                />
              </div>
              <div class="summary-line">
                <span>Extra Charges</span
                ><input
                  type="number"
                  autocomplete="off"
                  [(ngModel)]="extraCharges"
                  (ngModelChange)="recalc()"
                  (focus)="selectOnFocus($event)"
                />
              </div>
              <div class="summary-line">
                <span
                  >Previous Arrears
                  <span class="badge badge-due" *ngIf="previousArrears > 0"
                    >auto</span
                  ></span
                ><span class="v">{{ fmtMoney(previousArrears) }}</span>
              </div>
              <div class="summary-line" *ngIf="advanceCredit > 0">
                <span
                  >Advance Payment
                  <span class="badge badge-paid">auto</span></span
                ><span class="v">- {{ fmtMoney(advanceCredit) }}</span>
              </div>
              <div class="summary-line">
                <span
                  >Advance Adjustment
                  <span class="muted"
                    >(available {{ fmtMoney(availableAdvance) }})</span
                  ></span
                >
                <input
                  type="number"
                  autocomplete="off"
                  [(ngModel)]="advanceUsed"
                  [max]="availableAdvance"
                  (ngModelChange)="recalc()"
                  (focus)="selectOnFocus($event)"
                />
              </div>
              <div class="summary-line total">
                <span>Grand Total</span
                ><span class="v">{{ fmtMoney(grandTotal) }}</span>
              </div>
              <div
                class="summary-line"
                style="margin-top:10px;flex-wrap:wrap;gap:6px;"
              >
                <span>Received Amount</span>
                <div
                  style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;"
                >
                  <input
                    #rcvDate
                    type="date"
                    title="Date this amount was received"
                    aria-label="Received date"
                    [(ngModel)]="receivedDate"
                    (click)="openDatePicker(rcvDate)"
                    style="width:150px;text-align:left;cursor:pointer;"
                  />
                  <button
                    type="button"
                    class="btn btn-sm btn-outline"
                    title="Open calendar"
                    aria-label="Open calendar to choose received date"
                    (click)="openDatePicker(rcvDate)"
                  >
                    <i class="fa-solid fa-calendar-days"></i>
                  </button>
                  <input
                    type="number"
                    autocomplete="off"
                    [(ngModel)]="receivedAmount"
                    (ngModelChange)="recalc()"
                    (focus)="selectOnFocus($event)"
                  />
                </div>
              </div>
              <div class="summary-line">
                <span>Payment Method</span>
                <select
                  [(ngModel)]="paymentMethod"
                  style="padding:6px 8px;border:1.5px solid var(--line);border-radius:var(--radius);"
                >
                  <option>Bank Transfer</option>
                  <option>Cash</option>
                  <option>Cheque</option>
                  <option>Online</option>
                </select>
              </div>
              <div class="summary-line total" style="border-top:none;">
                <span>Remaining Balance</span>
                <span
                  class="v"
                  [style.color]="remaining > 0 ? 'var(--rust)' : 'var(--green)'"
                  >{{ fmtMoney(remaining) }}</span
                >
              </div>
              <div class="field" style="margin-top:14px;">
                <label>Remarks</label>
                <textarea
                  rows="2"
                  [(ngModel)]="remarks"
                  placeholder="Optional notes for this bill"
                ></textarea>
              </div>
            </div>
          </div>
          <div class="panel">
            <div class="panel-head"><h3>Items in this Bill</h3></div>
            <div class="panel-body pad">
              <div class="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Product</th>
                      <th class="right">Packets</th>
                      <th class="right">Rate</th>
                      <th class="right">Total</th>
                      <th *ngIf="hasPersonColumn()">Person</th>
                    </tr>
                  </thead>
                  <tbody *ngFor="let sec of draftSections()">
                    <tr *ngFor="let i of sec.rows; let idx = index">
                      <td class="num muted">{{ idx + 1 }}</td>
                      <td>{{ productNameOf(i) }}</td>
                      <td class="right num">{{ i.packets }}</td>
                      <td class="right num">{{ fmtMoney(unitPriceOf(i)) }}</td>
                      <td class="right num">{{ fmtMoney(lineTotal(i)) }}</td>
                      <td *ngIf="hasPersonColumn()" style="font-weight: 600;">
                        {{ idx === 0 ? sec.personName : '' }}
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr class="total-row">
                      <td
                        colspan="2"
                        style="vertical-align: top; padding: 8px 16px;"
                      >
                        Total
                      </td>
                      <td
                        class="right num"
                        style="vertical-align: top; padding: 8px 16px;"
                      >
                        {{ totalPackets() }}
                      </td>
                      <td style="padding: 8px 16px;"></td>
                      <td
                        class="right num"
                        style="vertical-align: top; padding: 8px 16px;"
                      >
                        {{ fmtMoney(itemsSubtotal()) }}
                      </td>
                      <td
                        *ngIf="hasPersonColumn()"
                        style="vertical-align: top; padding: 8px 16px;"
                      >
                        <div
                          *ngFor="let p of namedPersons()"
                          style="font-size: 11px; font-weight: normal; color: var(--ink-faint);"
                        >
                          {{ p.name }}: {{ fmtMoney(p.total) }}
                        </div>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;gap:10px;">
          <button class="btn btn-outline" (click)="step = 2">
            <i class="fa-solid fa-arrow-left"></i>&nbsp;Back
          </button>
          <button
            class="btn btn-primary"
            [disabled]="saving"
            (click)="submitBill()"
          >
            <i class="fa-solid fa-check"></i>&nbsp;{{
              editMode ? 'Save Changes' : 'Save & Generate Invoice'
            }}
          </button>
        </div>
      </ng-container>
    </ng-container>

    <app-invoice-preview
      [bill]="savedBill"
      (close)="onInvoiceClosed()"
    ></app-invoice-preview>
  `,
})
export class NewBillComponent implements OnInit {
  step = 1;
  customers: Customer[] = [];
  products: Product[] = [];
  customerId = '';
  biltiNumber = '';
  driverName = '';
  driverPhone = '';
  date = todayIso();
  items: DraftItem[] = [];
  groups: { groupId: string; personName: string }[] = [];
  private requestId = newRequestId();
  private rowSeq = 0;
  discount = 0;
  deliveryCharges = 0;
  rentCharges = 0;
  extraCharges = 0;
  advanceUsed = 0;
  receivedAmount = 0;
  /** Date the received amount was actually received (YYYY-MM-DD). */
  receivedDate = localTodayIso();
  paymentMethod = 'Bank Transfer';
  remarks = '';
  previousArrears = 0;
  advanceCredit = 0;
  loadingArrears = false;
  balancesError = false;
  private contextSub?: Subscription;
  availableAdvance = 0;
  grandTotal = 0;
  remaining = 0;
  saving = false;
  savedBill: Bill | null = null;
  editMode = false;
  editingBillId: string | null = null;
  loadingBill = false;
  fmtMoney = fmtMoney;

  constructor(
    private customerService: CustomerService,
    private productService: ProductService,
    private billService: BillService,
    private paymentService: PaymentService,
    private toast: ToastService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.customerService.all().subscribe({
      next: (res) => (this.customers = res.data),
      error: () => this.toast.error('Could not load the customer list.'),
    });
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editMode = true;
      this.editingBillId = id;
      this.loadBillForEdit(id);
    }
  }

  private loadBillForEdit(id: string): void {
    this.loadingBill = true;
    this.loadingArrears = true;
    this.billService.get(id).subscribe({
      next: (res) => {
        const bill = res.data;
        const customer = bill.customerId as Customer;
        this.customerId =
          typeof customer === 'string' ? customer : customer?._id || '';
        this.biltiNumber = bill.biltiNumber || '';
        this.driverName = bill.driverName || '';
        this.driverPhone = bill.driverPhone || '';
        this.date = (bill.date || '').slice(0, 10) || todayIso();
        const billItems = bill.items || [];
        this.groups = (bill.groups || []).map((g: BillGroup) => ({
          groupId: g.groupId,
          personName: g.personName,
        }));
        const knownGroups = new Set(this.groups.map((g) => g.groupId));
        this.items = billItems.map((i) => ({
          rowId: this.nextRowId(),
          groupId: i.groupId && knownGroups.has(i.groupId) ? i.groupId : '',
          productId:
            typeof i.productId === 'string' ? i.productId : String(i.productId),
          packets: Number(i.packets) || 1,
          savedSnapshot: {
            productName: i.productName || '',
            qtyPerPacket: i.qtyPerPacket || '',
            type: i.type || '',
            unitPrice: Number(i.unitPrice) || 0,
          },
        }));
        this.discount = Number(bill.discount) || 0;
        this.deliveryCharges = Number(bill.deliveryCharges) || 0;
        this.rentCharges = Number(bill.rentCharges) || 0;
        this.extraCharges = Number(bill.extraCharges) || 0;
        this.advanceUsed = Number(bill.advanceUsed) || 0;
        this.advanceCredit = Number(bill.advanceCredit) || 0;
        this.receivedAmount = Number(bill.receivedAmount) || 0;
        this.loadReceivedDate(bill._id);
        this.paymentMethod = bill.paymentMethod || 'Bank Transfer';
        this.remarks = bill.remarks || '';
        if (!this.customerId) {
          this.loadingBill = false;
          this.loadingArrears = false;
          this.toast.error(
            'This bill has no valid customer on record and cannot be edited.',
          );
          this.router.navigate(['/billinghistory']);
          return;
        }
        forkJoin({
          products: this.productService.list(this.customerId),
          context: this.billService.getBillingContext(
            this.customerId,
            this.editingBillId || undefined,
          ),
        }).subscribe({
          next: ({ products, context }) => {
            this.products = this.withMissingBillProducts(
              products.data,
              billItems,
            );
            this.previousArrears = context.data.previousArrears;
            this.advanceCredit = context.data.advanceCredit || 0;
            this.availableAdvance = context.data.availableAdvance;
            this.loadingBill = false;
            this.loadingArrears = false;
          },
          error: () => {
            this.loadingBill = false;
            this.loadingArrears = false;
            this.toast.error(
              "Bill loaded, but this customer's product catalogue or arrears could not be loaded.",
            );
          },
        });
      },
      error: (err) => {
        this.loadingBill = false;
        this.loadingArrears = false;
        this.toast.error(
          err?.error?.message || 'Could not load this bill for editing.',
        );
        this.router.navigate(['/billinghistory']);
      },
    });
  }

  private withMissingBillProducts(
    liveProducts: Product[],
    billItems: BillItem[],
  ): Product[] {
    const known = new Set(liveProducts.map((p) => p._id));
    const synthesized: Product[] = [];
    const seen = new Set<string>();
    for (const i of billItems) {
      const id =
        typeof i.productId === 'string' ? i.productId : String(i.productId);
      if (!id || known.has(id) || seen.has(id)) continue;
      seen.add(id);
      synthesized.push({
        _id: id,
        customerId: this.customerId,
        countNumber: '',
        type: i.type || '',
        description: i.productName
          ? `${i.productName} (no longer in catalogue)`
          : 'Unavailable product',
        qtyPerPacket: i.qtyPerPacket || '',
        rate: Number(i.unitPrice) || 0,
        createdAt: '',
      });
    }
    return synthesized.length
      ? [...liveProducts, ...synthesized]
      : liveProducts;
  }

  selectedCustomer(): Customer | undefined {
    return this.customers.find((c) => c._id === this.customerId);
  }

  onCustomerChange(): void {
    if (this.editMode) return;
    this.products = [];
    this.items = [];
    this.groups = [];
    this.previousArrears = 0;
    this.advanceCredit = 0;
    this.availableAdvance = 0;
    this.advanceUsed = 0;
    this.balancesError = false;
    this.contextSub?.unsubscribe();
    if (this.customerId) this.fetchArrearsPreview(this.customerId);
    else this.loadingArrears = false;
  }

  retryBalances(): void {
    if (this.customerId) this.fetchArrearsPreview(this.customerId);
  }

  /**
   * Loads this customer's arrears / advance from the database. A newer request
   * cancels the previous one, so quickly switching customers can never leave
   * the previous customer's amounts on screen.
   */
  private fetchArrearsPreview(customerId: string): void {
    this.loadingArrears = true;
    this.balancesError = false;
    this.contextSub?.unsubscribe();
    this.contextSub = this.billService
      .getBillingContext(
        customerId,
        this.editMode ? this.editingBillId || undefined : undefined,
      )
      .subscribe({
        next: (res) => {
          this.previousArrears = Number(res.data.previousArrears) || 0;
          this.advanceCredit = Number(res.data.advanceCredit) || 0;
          this.availableAdvance = Number(res.data.availableAdvance) || 0;
          this.loadingArrears = false;
        },
        error: () => {
          this.loadingArrears = false;
          this.balancesError = true;
          this.toast.error(
            "Could not load this customer's arrears / advance. Please retry.",
          );
        },
      });
  }

  goToItems(): void {
    if (!this.customerId) {
      this.toast.error('Please select a customer first.');
      return;
    }
    this.productService.list(this.customerId).subscribe({
      next: (res) => {
        this.products = res.data;
        this.step = 2;
      },
      error: () =>
        this.toast.error(
          "Could not load this customer's products. Please try again.",
        ),
    });
  }

  private nextRowId(): string {
    this.rowSeq += 1;
    return 'row-' + this.rowSeq;
  }
  trackByRowId(_index: number, item: DraftItem): string {
    return item.rowId;
  }
  addRow(groupId = ''): void {
    if (!this.products.length) {
      this.toast.error(
        'This customer has no products yet — add their catalogue in Products & Price first.',
      );
      return;
    }
    this.items.push({
      rowId: this.nextRowId(),
      productId: '',
      packets: 1,
      groupId,
    });
  }
  removeRow(rowId: string): void {
    this.items = this.items.filter((i) => i.rowId !== rowId);
  }
  rowsOf(groupId: string): DraftItem[] {
    return this.items.filter((i) => (i.groupId || '') === groupId);
  }
  trackByGroupId(_index: number, g: { groupId: string }): string {
    return g.groupId;
  }
  addGroup(): void {
    if (!this.products.length) {
      this.toast.error(
        'This customer has no products yet — add their catalogue in Products & Price first.',
      );
      return;
    }
    this.rowSeq += 1;
    const groupId = 'grp-' + Date.now().toString(36) + '-' + this.rowSeq;
    this.groups.push({ groupId, personName: '' });
    this.addRow(groupId);
  }
  removeGroup(groupId: string): void {
    const rows = this.rowsOf(groupId).length;
    if (rows && !confirm(`Remove this person and their ${rows} row(s)?`))
      return;
    this.items = this.items.filter((i) => i.groupId !== groupId);
    this.groups = this.groups.filter((g) => g.groupId !== groupId);
  }
  groupTotal(groupId: string): number {
    return this.rowsOf(groupId).reduce((s, i) => s + this.lineTotal(i), 0);
  }
  onProductPicked(item: DraftItem, productId: string): void {
    item.productId = productId;
    this.onProductChange(item);
  }
  onProductChange(item: DraftItem): void {
    item.packets = 1;
  }
  onPacketsChange(item: DraftItem): void {
    const n = Number(item.packets);
    item.packets = !n || n < 1 ? 1 : Math.floor(n);
  }
  productOf(item: DraftItem): Product | undefined {
    return this.products.find((p) => p._id === item.productId);
  }

  unitPriceOf(item: DraftItem): number {
    const live = this.productOf(item)?.rate;
    if (live !== undefined) return live;
    return item.savedSnapshot?.unitPrice ?? 0;
  }
  qtyPerPacketOf(item: DraftItem): string {
    const live = this.productOf(item)?.qtyPerPacket;
    if (live !== undefined) return live;
    return item.savedSnapshot?.qtyPerPacket || '—';
  }
  totalQtyNum(item: DraftItem): number {
    const q = this.qtyPerPacketOf(item);
    return calcTotalQty(q === '—' ? '' : q, Number(item.packets) || 0);
  }
  qtyText(n: number): string {
    return fmtQty(n);
  }
  totalPackets(): number {
    return this.items.reduce((s, i) => s + (Number(i.packets) || 0), 0);
  }
  totalQtyAll(): number {
    return this.items.reduce((s, i) => s + this.totalQtyNum(i), 0);
  }

  // yahan personName.trim() use kiya hai taake type karte waqt hi read ho jaye
  draftSections(): {
    groupId: string;
    personName: string;
    rows: DraftItem[];
    packets: number;
    totalQty: number;
    total: number;
  }[] {
    const make = (groupId: string, personName: string) => {
      const rows = this.rowsOf(groupId);
      return {
        groupId,
        personName,
        rows,
        packets: rows.reduce((s, i) => s + (Number(i.packets) || 0), 0),
        totalQty: rows.reduce((s, i) => s + this.totalQtyNum(i), 0),
        total: rows.reduce((s, i) => s + this.lineTotal(i), 0),
      };
    };
    const out = [];
    const main = make('', '');
    if (main.rows.length) out.push(main);
    for (const g of this.groups) {
      const sec = make(g.groupId, g.personName.trim());
      if (sec.rows.length) out.push(sec);
    }
    return out;
  }
  productNameOf(item: DraftItem): string {
    const live = this.productOf(item)?.description;
    if (live) return live;
    return item.savedSnapshot?.productName || '—';
  }
  lineTotal(item: DraftItem): number {
    return this.unitPriceOf(item) * (Number(item.packets) || 0);
  }
  itemsSubtotal(): number {
    return this.items.reduce((s, i) => s + this.lineTotal(i), 0);
  }

  /** The Person column exists only when Add Person Name was used and a name is entered. */
  hasPersonColumn(): boolean {
    return this.groups.some(
      (g) => g.personName.trim() && this.rowsOf(g.groupId).length,
    );
  }

  namedPersons(): { name: string; total: number }[] {
    return this.groups
      .filter((g) => g.personName.trim())
      .map((g) => ({
        name: g.personName.trim(),
        total: this.groupTotal(g.groupId),
      }))
      .filter((p) => p.total > 0);
  }

  private itemsProblem(): string {
    if (!this.items.length || this.items.some((i) => !i.productId))
      return 'Add at least one product row and select a product for each.';
    for (const g of this.groups) {
      if (!g.personName.trim())
        return 'Enter a name for every person you added (or remove the empty one).';
      if (!this.rowsOf(g.groupId).length)
        return `Add at least one product row for ${g.personName.trim()}, or remove that person.`;
    }
    return '';
  }

  goToSummary(): void {
    const problem = this.itemsProblem();
    if (problem) {
      this.toast.error(problem);
      return;
    }
    this.billService
      .getBillingContext(
        this.customerId,
        this.editMode ? this.editingBillId || undefined : undefined,
      )
      .subscribe({
        next: (res) => {
          this.previousArrears = res.data.previousArrears;
          this.advanceCredit = res.data.advanceCredit || 0;
          this.availableAdvance = res.data.availableAdvance;
          if (!this.editMode) {
            this.advanceUsed = 0;
            this.receivedAmount = 0;
            this.receivedDate = localTodayIso();
          }
          this.step = 3;
          this.recalc();
        },
        error: () =>
          this.toast.error(
            'Could not calculate arrears/advance for this customer. Please try again.',
          ),
      });
  }

  /** Edit mode: show the date the bill's own received amount was recorded on. */
  private loadReceivedDate(billId: string): void {
    this.paymentService.list({ billId }).subscribe({
      next: (res) => {
        const own = (res.data || []).find(
          (p: any) =>
            p.source === 'bill' || p.remarks === 'Payment at bill creation',
        );
        if (own?.paymentDate) {
          this.receivedDate = new Date(own.paymentDate).toLocaleDateString(
            'en-CA',
          );
        }
      },
      error: () => {},
    });
  }

  /** Opens the browser's calendar so any (previous or later) received date can be picked. */
  openDatePicker(input: HTMLInputElement): void {
    try {
      (input as any).showPicker?.();
    } catch {
      input.focus();
    }
  }

  selectOnFocus(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.select();
  }

  recalc(): void {
    const subtotal = this.itemsSubtotal();
    const advanceUsed = Math.max(
      0,
      Math.min(Number(this.advanceUsed) || 0, this.availableAdvance),
    );
    this.grandTotal =
      subtotal -
      (Number(this.discount) || 0) +
      (Number(this.deliveryCharges) || 0) +
      (Number(this.rentCharges) || 0) +
      (Number(this.extraCharges) || 0) +
      this.previousArrears -
      this.advanceCredit -
      advanceUsed;
    this.remaining = this.grandTotal - (Number(this.receivedAmount) || 0);
  }

  submitBill(): void {
    if (this.saving) return;
    const problem = this.itemsProblem();
    if (problem) {
      this.toast.error(problem);
      return;
    }
    this.recalc();
    this.saving = true;
    const payload = {
      customerId: this.customerId,
      biltiNumber: this.biltiNumber,
      driverName: this.driverName,
      driverPhone: this.driverPhone,
      date: this.date,
      items: this.items.map((i) => ({
        productId: i.productId,
        packets: Number(i.packets) || 1,
        groupId: i.groupId || '',
      })),
      groups: this.groups.map((g) => ({
        groupId: g.groupId,
        personName: g.personName.trim(),
      })),
      discount: Number(this.discount) || 0,
      deliveryCharges: Number(this.deliveryCharges) || 0,
      rentCharges: Number(this.rentCharges) || 0,
      extraCharges: Number(this.extraCharges) || 0,
      advanceUsed: Number(this.advanceUsed) || 0,
      receivedAmount: Number(this.receivedAmount) || 0,
      receivedDate: this.receivedDate || localTodayIso(),
      paymentMethod: this.paymentMethod,
      remarks: this.remarks,
      ...(this.editMode ? {} : { clientRequestId: this.requestId }),
    };
    const request =
      this.editMode && this.editingBillId
        ? this.billService.update(this.editingBillId, payload)
        : this.billService.create(payload);
    request.subscribe({
      next: (res) => {
        this.saving = false;
        this.toast.success(
          this.editMode
            ? 'Bill updated successfully.'
            : 'Bill saved successfully.',
        );
        this.savedBill = this.withSubmittedPersons(res.data, payload);
        if (!this.editMode) this.requestId = newRequestId();
      },
      error: (err) => {
        this.saving = false;
        this.toast.error(
          err?.error?.message ||
            'Could not save this bill. Please check the details and try again.',
        );
      },
    });
  }

  /**
   * The invoice image is drawn from the bill returned by the server. If that
   * response comes back without the person groups (e.g. an older backend that
   * does not store them), fill in exactly the names/groupIds that were just
   * submitted so the invoice and saved image still show the Person column.
   * A response that already carries the groups is returned untouched, so
   * names are never duplicated.
   */
  private withSubmittedPersons(
    bill: Bill,
    payload: {
      items: { groupId: string }[];
      groups: { groupId: string; personName: string }[];
    },
  ): Bill {
    if (!bill || !payload.groups.length) return bill;
    if ((bill.groups || []).length) return bill;
    const items = (bill.items || []).map((it, idx) => ({
      ...it,
      groupId: it.groupId || payload.items[idx]?.groupId || '',
    }));
    return { ...bill, items, groups: payload.groups.map((g) => ({ ...g })) };
  }

  onInvoiceClosed(): void {
    this.savedBill = null;
    if (this.editMode) this.router.navigate(['/billinghistory']);
    else this.resetAll();
  }

  cancel(): void {
    if (this.editMode) this.router.navigate(['/billinghistory']);
    else this.resetAll();
  }

  resetAll(): void {
    this.step = 1;
    this.customerId = '';
    this.biltiNumber = '';
    this.driverName = '';
    this.driverPhone = '';
    this.date = todayIso();
    this.items = [];
    this.groups = [];
    this.requestId = newRequestId();
    this.discount = 0;
    this.deliveryCharges = 0;
    this.rentCharges = 0;
    this.extraCharges = 0;
    this.advanceUsed = 0;
    this.receivedAmount = 0;
    this.receivedDate = localTodayIso();
    this.paymentMethod = 'Bank Transfer';
    this.remarks = '';
    this.previousArrears = 0;
    this.advanceCredit = 0;
  }
}
