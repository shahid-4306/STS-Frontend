// // import { Component, OnInit } from '@angular/core';
// // import { CommonModule } from '@angular/common';
// // import { FormsModule } from '@angular/forms';
// // import { ProductService } from '../../services/product.service';
// // import { CustomerService } from '../../services/customer.service';
// // import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// // import { ToastService } from '../../services/toast.service';
// // import { Product, Customer } from '../../models';
// // import { fmtMoney } from '../../shared/format.util';

// // @Component({
// //   selector: 'app-products',
// //   standalone: true,
// //   imports: [CommonModule, FormsModule, CustomerSelectComponent],
// //   template: `
// //     <div class="toolbar">
// //       <div class="left">
// //         <app-customer-select
// //           [(ngModel)]="customerId"
// //           (ngModelChange)="onCustomerChange()"
// //           placeholder="— Choose customer —"
// //         ></app-customer-select>
// //         <input
// //           type="text"
// //           [(ngModel)]="search"
// //           (ngModelChange)="onSearch()"
// //           placeholder="Search by description or type…"
// //           style="width:260px;"
// //           [disabled]="!customerId"
// //         />
// //       </div>
// //       <button
// //         class="btn btn-primary"
// //         (click)="openAdd()"
// //         [disabled]="!customerId"
// //       >
// //         + Add Product
// //       </button>
// //     </div>

// //     <div class="panel" *ngIf="!customerId">
// //       <div class="empty-state">
// //         <div class="ic"><i class="fa-solid fa-box"></i></div>
// //         <h4>Select a customer first</h4>
// //         Every customer has their own product catalogue and pricing — choose a
// //         customer above to view or add their products.
// //       </div>
// //     </div>

// //     <div class="panel" *ngIf="customerId">
// //       <div class="panel-body">
// //         <div class="table-wrap">
// //           <table>
// //             <thead>
// //               <tr>
// //                 <th>Count #</th>
// //                 <th>Description</th>
// //                 <th>Type</th>
// //                 <th>Qty / Packet</th>
// //                 <th class="right">Rate</th>
// //                 <th></th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               <tr *ngFor="let p of products; trackBy: trackById">
// //                 <td class="num muted">{{ p.countNumber }}</td>
// //                 <td>
// //                   <strong>{{ p.description }}</strong>
// //                 </td>
// //                 <td>{{ p.type }}</td>
// //                 <td>{{ p.qtyPerPacket }}</td>
// //                 <td class="right num">{{ fmtMoney(p.rate) }}</td>
// //                 <td>
// //                   <div class="row-actions">
// //                     <button class="icon-btn" title="Edit" (click)="openEdit(p)">
// //                       <i class="fa-solid fa-pen"></i>
// //                     </button>
// //                     <button
// //                       class="icon-btn danger"
// //                       title="Delete"
// //                       (click)="remove(p)"
// //                     >
// //                       <i class="fa-solid fa-trash"></i>
// //                     </button>
// //                   </div>
// //                 </td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="!products.length && !loading">
// //                 <td colspan="6">
// //                   No products yet for this customer — add their catalogue.
// //                 </td>
// //               </tr>
// //               <tr class="empty-row" *ngIf="loading">
// //                 <td colspan="6">Loading…</td>
// //               </tr>
// //             </tbody>
// //           </table>
// //         </div>
// //       </div>
// //     </div>

// //     <div
// //       class="modal-backdrop"
// //       *ngIf="showModal"
// //       (click)="closeOnBackdrop($event)"
// //     >
// //       <div class="modal">
// //         <div class="modal-head">
// //           <h3>
// //             {{ editing ? 'Edit Product' : 'Add Product' }} —
// //             {{ selectedCustomer()?.fullName }}
// //           </h3>
// //           <button class="modal-close" (click)="showModal = false">
// //             <i class="fa-solid fa-xmark"></i>
// //           </button>
// //         </div>
// //         <div class="modal-body">
// //           <div class="form-grid">
// //             <div class="field">
// //               <label>Product / Count Number</label>
// //               <input [(ngModel)]="form.countNumber" placeholder="e.g. 01" />
// //             </div>
// //             <div class="field">
// //               <label>Product Type</label>
// //               <input [(ngModel)]="form.type" placeholder="e.g. ABC" />
// //             </div>
// //             <div class="field full">
// //               <label>Product Description</label>
// //               <input
// //                 [(ngModel)]="form.description"
// //                 placeholder="e.g. Premium Rice"
// //               />
// //             </div>
// //             <div class="field">
// //               <label>Quantity per Packet</label>
// //               <input
// //                 [(ngModel)]="form.qtyPerPacket"
// //                 placeholder="e.g. 50 per packet"
// //               />
// //             </div>
// //             <div class="field">
// //               <label>Unit Price (Rate)</label>
// //               <input
// //                 type="number"
// //                 [(ngModel)]="form.rate"
// //                 placeholder="e.g. 1000"
// //               />
// //             </div>
// //           </div>
// //           <div class="field hint" style="margin-top:6px;">
// //             This product and price only apply to
// //             <strong>{{ selectedCustomer()?.fullName }}</strong
// //             >. Other customers keep their own separate catalogue.
// //           </div>
// //           <div class="field hint" style="margin-top:6px;" *ngIf="editing">
// //             Price changes only apply to bills created after saving — existing
// //             bills keep their original price.
// //           </div>
// //         </div>
// //         <div class="modal-foot">
// //           <button class="btn btn-outline" (click)="showModal = false">
// //             Cancel
// //           </button>
// //           <button class="btn btn-primary" [disabled]="saving" (click)="save()">
// //             {{ editing ? 'Save Changes' : 'Add Product' }}
// //           </button>
// //         </div>
// //       </div>
// //     </div>
// //   `,
// // })
// // export class ProductsComponent implements OnInit {
// //   customers: Customer[] = [];
// //   customerId = '';
// //   products: Product[] = [];
// //   search = '';
// //   loading = false;
// //   saving = false;
// //   showModal = false;
// //   editing: Product | null = null;
// //   form: {
// //     countNumber: string;
// //     type: string;
// //     description: string;
// //     qtyPerPacket: string;
// //     rate: number | null;
// //   } = {
// //     countNumber: '',
// //     type: '',
// //     description: '',
// //     qtyPerPacket: '',
// //     rate: null,
// //   };
// //   private searchTimeout: any;
// //   fmtMoney = fmtMoney;

// //   constructor(
// //     private productService: ProductService,
// //     private customerService: CustomerService,
// //     private toast: ToastService,
// //   ) {}

// //   ngOnInit(): void {
// //     this.customerService.all().subscribe((res) => {
// //       this.customers = res.data;
// //     });
// //   }

// //   selectedCustomer(): Customer | undefined {
// //     return this.customers.find((c) => c._id === this.customerId);
// //   }

// //   onCustomerChange(): void {
// //     this.search = '';
// //     if (this.customerId) {
// //       this.load();
// //     } else {
// //       this.products = [];
// //     }
// //   }

// //   trackById(_i: number, p: { _id: string }): string {
// //     return p._id;
// //   }

// //   load(): void {
// //     if (!this.customerId) return;
// //     this.loading = true;
// //     this.productService.list(this.customerId, this.search).subscribe({
// //       next: (res) => {
// //         this.products = res.data;
// //         this.loading = false;
// //       },
// //       error: () => (this.loading = false),
// //     });
// //   }

// //   onSearch(): void {
// //     clearTimeout(this.searchTimeout);
// //     this.searchTimeout = setTimeout(() => this.load(), 300);
// //   }

// //   openAdd(): void {
// //     if (!this.customerId) {
// //       this.toast.error('Select a customer first.');
// //       return;
// //     }
// //     this.editing = null;
// //     this.form = {
// //       countNumber: '',
// //       type: '',
// //       description: '',
// //       qtyPerPacket: '',
// //       rate: null,
// //     };
// //     this.showModal = true;
// //   }

// //   openEdit(p: Product): void {
// //     this.editing = p;
// //     this.form = {
// //       countNumber: p.countNumber,
// //       type: p.type,
// //       description: p.description,
// //       qtyPerPacket: p.qtyPerPacket,
// //       rate: p.rate,
// //     };
// //     this.showModal = true;
// //   }

// //   save(): void {
// //     const { countNumber, type, description, qtyPerPacket, rate } = this.form;
// //     if (
// //       !countNumber.trim() ||
// //       !type.trim() ||
// //       !description.trim() ||
// //       !qtyPerPacket.trim() ||
// //       rate === null ||
// //       isNaN(rate)
// //     ) {
// //       this.toast.error('Please fill in all fields correctly.');
// //       return;
// //     }
// //     this.saving = true;
// //     const payload = {
// //       ...this.form,
// //       rate: Number(rate),
// //       customerId: this.customerId,
// //     };
// //     const obs = this.editing
// //       ? this.productService.update(this.editing._id, payload)
// //       : this.productService.create(payload);

// //     obs.subscribe({
// //       next: () => {
// //         this.saving = false;
// //         this.showModal = false;
// //         this.toast.success(
// //           this.editing ? 'Product updated.' : 'Product added.',
// //         );
// //         this.load();
// //       },
// //       error: () => (this.saving = false),
// //     });
// //   }

// //   remove(p: Product): void {
// //     if (
// //       !confirm(
// //         'Delete this product? It will no longer be selectable in new bills.',
// //       )
// //     )
// //       return;
// //     this.productService.delete(p._id).subscribe({
// //       next: () => {
// //         this.toast.success('Product deleted.');
// //         this.load();
// //       },
// //     });
// //   }

// //   closeOnBackdrop(e: MouseEvent): void {
// //     if ((e.target as HTMLElement).classList.contains('modal-backdrop'))
// //       this.showModal = false;
// //   }
// // }
// import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { ProductService } from '../../services/product.service';
// import { CustomerService } from '../../services/customer.service';
// import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
// import { ToastService } from '../../services/toast.service';
// import { Product, Customer } from '../../models';
// import { fmtMoney } from '../../shared/format.util';

// type SortKey = 'countNumber' | 'description' | 'type' | 'rate';

// @Component({
//   selector: 'app-products',
//   standalone: true,
//   imports: [CommonModule, FormsModule, CustomerSelectComponent],
//   styles: [
//     `
//       :host {
//         display: block;
//         /* STS logo colours. Rule: every element uses ONE colour (plus white / grey neutrals). */
//         --blue: #0b63c9;
//         --blue-deep: #0a4fa3;
//         --blue-tint: rgba(11, 99, 201, 0.1);
//         --orange: #ff6a00;
//         --orange-deep: #e05a00;
//         --orange-tint: rgba(255, 106, 0, 0.12);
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

//       /* ---------- header banner (solid blue) ---------- */
//       .head {
//         display: flex;
//         align-items: center;
//         gap: 16px;
//         flex-wrap: wrap;
//         padding: 20px 24px;
//         margin-bottom: 18px;
//         border-radius: 12px;
//         color: #fff;
//         background: var(--blue-deep);
//         box-shadow: var(--t-shadow);
//       }
//       .head .ico {
//         width: 46px;
//         height: 46px;
//         border-radius: 12px;
//         display: grid;
//         place-items: center;
//         font-size: 20px;
//         background: rgba(255, 255, 255, 0.16);
//         color: #fff;
//       }
//       .head h2 {
//         margin: 0;
//         font-size: 22px;
//         color: #fff;
//       }
//       .head p {
//         margin: 2px 0 0;
//         font-size: 13px;
//         color: rgba(255, 255, 255, 0.78);
//       }
//       .head .push {
//         margin-left: auto;
//       }

//       /* ---------- buttons (orange = main action) ---------- */
//       .btn-add {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         display: inline-flex;
//         align-items: center;
//         gap: 8px;
//         padding: 10px 18px;
//         border-radius: 9px;
//         font-weight: 700;
//         font-size: 14px;
//         color: #fff;
//         background: var(--orange);
//         transition:
//           background 0.15s,
//           transform 0.15s,
//           opacity 0.15s;
//       }
//       .btn-add:hover:not([disabled]) {
//         background: var(--orange-deep);
//         transform: translateY(-1px);
//       }
//       .btn-add[disabled] {
//         opacity: 0.45;
//         cursor: not-allowed;
//       }
//       .btn-add:focus-visible {
//         outline: 2px solid var(--blue);
//         outline-offset: 2px;
//       }

//       /* ---------- toolbar ---------- */
//       .bar {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         flex-wrap: wrap;
//         padding: 14px 18px;
//         margin-bottom: 18px;
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//       }
//       .bar .cs {
//         flex: 0 1 320px;
//         min-width: 220px;
//       }
//       .search {
//         position: relative;
//         flex: 1 1 260px;
//         max-width: 380px;
//       }
//       .search > i.lens {
//         position: absolute;
//         left: 12px;
//         top: 50%;
//         transform: translateY(-50%);
//         font-size: 13px;
//         color: var(--t-faint);
//       }
//       .search input {
//         width: 100%;
//         box-sizing: border-box;
//         padding: 10px 34px;
//         border: 1.5px solid var(--t-line);
//         border-radius: 9px;
//         background: var(--t-paper);
//         transition:
//           border-color 0.15s,
//           box-shadow 0.15s,
//           background 0.15s;
//       }
//       .search input:focus {
//         outline: none;
//         background: #fff;
//         border-color: var(--blue);
//         box-shadow: 0 0 0 3px var(--blue-tint);
//       }
//       .search input[disabled] {
//         opacity: 0.55;
//         cursor: not-allowed;
//       }
//       .search .clear {
//         all: unset;
//         cursor: pointer;
//         position: absolute;
//         right: 6px;
//         top: 50%;
//         transform: translateY(-50%);
//         width: 24px;
//         height: 24px;
//         border-radius: 50%;
//         display: grid;
//         place-items: center;
//         font-size: 12px;
//         color: var(--t-faint);
//       }
//       .search .clear:hover {
//         background: var(--t-paper2);
//         color: var(--t-ink);
//       }
//       .bar .push {
//         margin-left: auto;
//       }

//       /* ---------- customer strip ---------- */
//       .who {
//         display: flex;
//         align-items: center;
//         gap: 14px;
//         flex-wrap: wrap;
//         padding: 14px 18px;
//         margin-bottom: 14px;
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-left: 4px solid var(--blue);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//       }
//       .avatar {
//         width: 42px;
//         height: 42px;
//         border-radius: 50%;
//         display: grid;
//         place-items: center;
//         flex: none;
//         font-weight: 700;
//         font-size: 14px;
//         color: #fff;
//         background: var(--blue);
//       }
//       .who .nm {
//         font-weight: 700;
//         font-size: 16px;
//         color: var(--t-ink);
//       }
//       .who .meta {
//         font-size: 12.5px;
//         color: var(--t-soft);
//       }
//       .who .meta i {
//         margin-right: 5px;
//         color: var(--t-faint);
//       }

//       /* ---------- stat cards (one colour each) ---------- */
//       .stats {
//         display: grid;
//         grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
//         gap: 14px;
//         margin-bottom: 14px;
//       }
//       .stat {
//         position: relative;
//         display: flex;
//         flex-direction: column;
//         gap: 3px;
//         padding: 14px 16px 13px;
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//         overflow: hidden;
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
//       .stat.blue {
//         --tone: var(--blue);
//       }
//       .stat.orange {
//         --tone: var(--orange);
//       }
//       .stat .lbl {
//         font-size: 11.5px;
//         font-weight: 700;
//         letter-spacing: 0.6px;
//         text-transform: uppercase;
//         color: var(--t-soft);
//         display: flex;
//         align-items: center;
//         gap: 7px;
//       }
//       .stat .lbl i {
//         color: var(--tone);
//       }
//       .stat .val {
//         font-family: var(--font-mono);
//         font-size: 23px;
//         font-weight: 700;
//         color: var(--t-ink);
//         line-height: 1.25;
//       }
//       .stat .sub {
//         font-size: 12px;
//         color: var(--t-faint);
//       }

//       /* ---------- filter chips ---------- */
//       .chips {
//         display: flex;
//         gap: 6px;
//         flex-wrap: wrap;
//         padding: 12px 18px;
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-bottom: none;
//         border-radius: 10px 10px 0 0;
//         align-items: center;
//       }
//       .chips .tag {
//         font-size: 11.5px;
//         font-weight: 700;
//         letter-spacing: 0.5px;
//         text-transform: uppercase;
//         color: var(--t-faint);
//         margin-right: 4px;
//       }
//       .chip {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         padding: 6px 13px;
//         border-radius: 99px;
//         font-size: 12.5px;
//         font-weight: 600;
//         color: var(--t-soft);
//         background: #fff;
//         border: 1px solid var(--t-line);
//         transition: all 0.15s;
//       }
//       .chip:hover {
//         border-color: var(--blue);
//         color: var(--blue);
//       }
//       .chip:focus-visible {
//         outline: 2px solid var(--orange);
//         outline-offset: 2px;
//       }
//       .chip.on {
//         background: var(--blue);
//         border-color: var(--blue);
//         color: #fff;
//       }
//       .chip em {
//         font-style: normal;
//         margin-left: 6px;
//         font-size: 11px;
//         opacity: 0.75;
//       }

//       /* ---------- table ---------- */
//       .card {
//         background: #fff;
//         border: 1px solid var(--t-line);
//         border-radius: 10px;
//         box-shadow: var(--t-shadow);
//         overflow: hidden;
//       }
//       .card.joined {
//         border-radius: 0 0 10px 10px;
//         box-shadow: none;
//       }
//       table {
//         width: 100%;
//         border-collapse: collapse;
//       }
//       thead th {
//         background: var(--t-paper);
//         color: var(--t-soft);
//         font-size: 11.5px;
//         text-transform: uppercase;
//         letter-spacing: 0.5px;
//         white-space: nowrap;
//         border-bottom: 2px solid var(--t-line);
//       }
//       .th-btn {
//         all: unset;
//         cursor: pointer;
//         display: inline-flex;
//         align-items: center;
//         gap: 6px;
//       }
//       .th-btn:hover {
//         color: var(--blue);
//       }
//       .th-btn:focus-visible {
//         outline: 2px solid var(--orange);
//         outline-offset: 2px;
//         border-radius: 3px;
//       }
//       .th-btn i {
//         font-size: 10.5px;
//         opacity: 0.45;
//       }
//       .th-btn i.act {
//         opacity: 1;
//         color: var(--blue);
//       }
//       tbody tr.row {
//         transition: background 0.12s;
//       }
//       tbody tr.row:hover {
//         background: var(--t-paper);
//       }
//       tbody td {
//         border-bottom: 1px solid var(--t-line-soft);
//       }
//       .cn {
//         display: inline-block;
//         min-width: 34px;
//         padding: 3px 9px;
//         border-radius: 7px;
//         text-align: center;
//         font-family: var(--font-mono);
//         font-size: 12.5px;
//         font-weight: 700;
//         color: var(--t-soft);
//         background: var(--t-paper2);
//       }
//       .desc {
//         font-weight: 700;
//         color: var(--t-ink);
//       }
//       .pill {
//         display: inline-block;
//         padding: 3px 11px;
//         border-radius: 99px;
//         font-size: 12px;
//         font-weight: 700;
//         color: var(--blue-deep);
//         background: var(--blue-tint);
//       }
//       .rate {
//         font-family: var(--font-mono);
//         font-weight: 700;
//         color: var(--t-ink);
//       }
//       .acts {
//         display: flex;
//         gap: 6px;
//         justify-content: flex-end;
//         opacity: 0.55;
//         transition: opacity 0.15s;
//       }
//       tr.row:hover .acts,
//       .acts:focus-within {
//         opacity: 1;
//       }
//       .ibtn {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         width: 32px;
//         height: 32px;
//         border-radius: 8px;
//         display: grid;
//         place-items: center;
//         font-size: 13px;
//         color: var(--blue);
//         background: var(--blue-tint);
//         transition: all 0.15s;
//       }
//       .ibtn:hover {
//         background: var(--blue);
//         color: #fff;
//       }
//       .ibtn.del {
//         color: var(--orange-deep);
//         background: var(--orange-tint);
//       }
//       .ibtn.del:hover {
//         background: var(--orange-deep);
//         color: #fff;
//       }
//       .ibtn:focus-visible {
//         outline: 2px solid var(--t-ink);
//         outline-offset: 2px;
//       }
//       .dim {
//         opacity: 0.55;
//         transition: opacity 0.15s;
//       }
//       .foot {
//         padding: 11px 20px;
//         font-size: 12px;
//         color: var(--t-faint);
//         background: var(--t-paper);
//         border-top: 1px solid var(--t-line-soft);
//         display: flex;
//         justify-content: space-between;
//         gap: 10px;
//         flex-wrap: wrap;
//       }

//       /* ---------- skeleton / empty ---------- */
//       .skel {
//         height: 14px;
//         border-radius: 6px;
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
//       .none {
//         padding: 44px 24px;
//         text-align: center;
//         color: var(--t-soft);
//         font-size: 14px;
//         line-height: 1.5;
//       }
//       .none i {
//         display: block;
//         font-size: 34px;
//         margin-bottom: 12px;
//         color: var(--blue);
//         opacity: 0.8;
//       }
//       .none h4 {
//         margin: 0 0 4px;
//         font-size: 17px;
//         color: var(--t-ink);
//       }
//       .none button {
//         all: unset;
//         cursor: pointer;
//         margin-top: 10px;
//         font-weight: 700;
//         color: var(--blue);
//         text-decoration: underline;
//       }

//       /* ---------- modal ---------- */
//       .backdrop {
//         position: fixed;
//         inset: 0;
//         z-index: 1000;
//         display: grid;
//         place-items: center;
//         padding: 16px;
//         background: rgba(11, 42, 85, 0.55);
//         backdrop-filter: blur(3px);
//         animation: fade 0.15s ease-out;
//       }
//       @keyframes fade {
//         from {
//           opacity: 0;
//         }
//         to {
//           opacity: 1;
//         }
//       }
//       .dlg {
//         width: 100%;
//         max-width: 560px;
//         max-height: 94vh;
//         overflow: auto;
//         background: #fff;
//         border-radius: 14px;
//         box-shadow: 0 24px 60px rgba(11, 42, 85, 0.35);
//         animation: pop 0.2s ease-out;
//       }
//       @keyframes pop {
//         from {
//           opacity: 0;
//           transform: translateY(10px) scale(0.98);
//         }
//         to {
//           opacity: 1;
//           transform: none;
//         }
//       }
//       .dlg-head {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         padding: 16px 20px;
//         color: #fff;
//         background: var(--blue-deep);
//       }
//       .dlg-head .ico {
//         width: 38px;
//         height: 38px;
//         border-radius: 10px;
//         display: grid;
//         place-items: center;
//         background: rgba(255, 255, 255, 0.16);
//         color: #fff;
//       }
//       .dlg-head h3 {
//         margin: 0;
//         font-size: 17px;
//         color: #fff;
//       }
//       .dlg-head p {
//         margin: 1px 0 0;
//         font-size: 12px;
//         color: rgba(255, 255, 255, 0.78);
//       }
//       .dlg-head .x {
//         all: unset;
//         cursor: pointer;
//         margin-left: auto;
//         width: 32px;
//         height: 32px;
//         border-radius: 8px;
//         display: grid;
//         place-items: center;
//         color: #fff;
//       }
//       .dlg-head .x:hover {
//         background: rgba(255, 255, 255, 0.2);
//       }
//       .dlg-body {
//         padding: 20px;
//         display: grid;
//         grid-template-columns: 1fr 1fr;
//         gap: 14px;
//       }
//       .dlg-body .full {
//         grid-column: 1 / -1;
//       }
//       .dlg-body label {
//         display: block;
//         font-size: 12px;
//         font-weight: 700;
//         letter-spacing: 0.3px;
//         color: var(--t-soft);
//         margin-bottom: 6px;
//       }
//       .dlg-body label b {
//         color: var(--t-faint);
//       }
//       .dlg-body input {
//         width: 100%;
//         box-sizing: border-box;
//         padding: 10px 12px;
//         border: 1.5px solid var(--t-line);
//         border-radius: 9px;
//         background: #fff;
//         transition:
//           border-color 0.15s,
//           box-shadow 0.15s;
//       }
//       .dlg-body input:focus {
//         outline: none;
//         border-color: var(--blue);
//         box-shadow: 0 0 0 3px var(--blue-tint);
//       }
//       .dlg-body input.bad {
//         border-color: var(--orange);
//         box-shadow: 0 0 0 3px var(--orange-tint);
//       }
//       .dlg-body .msg {
//         margin-top: 5px;
//         font-size: 11.5px;
//         color: var(--orange-deep);
//       }
//       .dlg-body .preview {
//         margin-top: 5px;
//         font-size: 12px;
//         font-family: var(--font-mono);
//         color: var(--t-soft);
//       }
//       .note {
//         display: flex;
//         gap: 10px;
//         align-items: flex-start;
//         padding: 10px 12px;
//         border-radius: 9px;
//         font-size: 12.5px;
//         line-height: 1.45;
//         color: var(--t-soft);
//         background: var(--t-paper);
//         border: 1px solid var(--t-line-soft);
//       }
//       .note i {
//         margin-top: 2px;
//         color: var(--t-faint);
//       }
//       .dlg-foot {
//         display: flex;
//         justify-content: flex-end;
//         gap: 10px;
//         padding: 14px 20px;
//         background: var(--t-paper);
//         border-top: 1px solid var(--t-line-soft);
//       }
//       .b {
//         all: unset;
//         box-sizing: border-box;
//         cursor: pointer;
//         padding: 10px 20px;
//         border-radius: 9px;
//         font-weight: 700;
//         font-size: 14px;
//         transition: all 0.15s;
//       }
//       .b.ghost {
//         color: var(--t-soft);
//         border: 1.5px solid var(--t-line);
//         background: #fff;
//       }
//       .b.ghost:hover {
//         border-color: var(--blue);
//         color: var(--blue);
//       }
//       .b.go {
//         color: #fff;
//         background: var(--orange);
//       }
//       .b.go:hover {
//         background: var(--orange-deep);
//       }
//       .b[disabled] {
//         opacity: 0.6;
//         cursor: progress;
//       }
//       .b:focus-visible {
//         outline: 2px solid var(--blue);
//         outline-offset: 2px;
//       }

//       @media (max-width: 800px) {
//         .head .push {
//           margin-left: 0;
//           width: 100%;
//         }
//         .btn-add {
//           width: 100%;
//           justify-content: center;
//         }
//         .bar .push {
//           margin-left: 0;
//           width: 100%;
//         }
//         .bar .cs,
//         .search {
//           flex: 1 1 100%;
//           max-width: none;
//         }
//         .col-hide {
//           display: none;
//         }
//         .dlg-body {
//           grid-template-columns: 1fr;
//         }
//       }
//     `,
//   ],
//   template: `
//     <!-- ============ HEADER ============ -->
//     <section class="head">
//       <span class="ico"><i class="fa-solid fa-boxes-stacked"></i></span>
//       <div>
//         <h2>Products &amp; Price</h2>
//         <p>Each customer has their own product catalogue and rates.</p>
//       </div>
//     </section>

//     <!-- ============ TOOLBAR ============ -->
//     <div class="bar">
//       <div class="cs">
//         <app-customer-select
//           [(ngModel)]="customerId"
//           (ngModelChange)="onCustomerChange()"
//           placeholder="— Choose customer —"
//         ></app-customer-select>
//       </div>
//       <label class="search">
//         <i class="fa-solid fa-magnifying-glass lens"></i>
//         <input
//           type="text"
//           [(ngModel)]="search"
//           (ngModelChange)="onSearch()"
//           placeholder="Search by description or type…"
//           aria-label="Search products"
//           [disabled]="!customerId"
//         />
//         <button
//           type="button"
//           class="clear"
//           *ngIf="search && customerId"
//           title="Clear search"
//           aria-label="Clear search"
//           (click)="clearSearch()"
//         >
//           <i class="fa-solid fa-xmark"></i>
//         </button>
//       </label>
//       <span class="push">
//         <button
//           type="button"
//           class="btn-add"
//           (click)="openAdd()"
//           [disabled]="!customerId"
//         >
//           <i class="fa-solid fa-plus"></i> Add Product
//         </button>
//       </span>
//     </div>

//     <!-- ============ NO CUSTOMER YET ============ -->
//     <div class="card" *ngIf="!customerId">
//       <div class="none">
//         <i class="fa-solid fa-user-tag"></i>
//         <h4>Select a customer first</h4>
//         Every customer has their own product catalogue and pricing — choose a
//         customer above to view or add their products.
//       </div>
//     </div>

//     <ng-container *ngIf="customerId">
//       <!-- ============ CUSTOMER STRIP ============ -->
//       <div class="who" *ngIf="selectedCustomer() as cu">
//         <span class="avatar">{{ initials(cu.fullName) }}</span>
//         <div>
//           <div class="nm">{{ cu.fullName }}</div>
//           <div class="meta">
//             <i class="fa-solid fa-location-dot"></i>{{ cu.city }} &nbsp;&nbsp;<i
//               class="fa-solid fa-phone"
//             ></i
//             >{{ cu.phone }}
//           </div>
//         </div>
//       </div>

//       <!-- ============ STATS ============ -->
//       <div class="stats" *ngIf="products.length">
//         <div class="stat blue">
//           <span class="lbl"><i class="fa-solid fa-box"></i> Products</span>
//           <span class="val">{{ products.length }}</span>
//           <span class="sub">{{
//             search.trim() ? 'matching your search' : 'in this catalogue'
//           }}</span>
//         </div>
//         <div class="stat orange">
//           <span class="lbl"
//             ><i class="fa-solid fa-arrow-trend-up"></i> Highest Rate</span
//           >
//           <span class="val">{{ fmtMoney(stats.max) }}</span>
//           <span class="sub">per packet</span>
//         </div>
//         <div class="stat blue">
//           <span class="lbl"
//             ><i class="fa-solid fa-arrow-trend-down"></i> Lowest Rate</span
//           >
//           <span class="val">{{ fmtMoney(stats.min) }}</span>
//           <span class="sub">per packet</span>
//         </div>
//         <div class="stat blue">
//           <span class="lbl"
//             ><i class="fa-solid fa-scale-balanced"></i> Average Rate</span
//           >
//           <span class="val">{{ fmtMoney(stats.avg) }}</span>
//           <span class="sub"
//             >across {{ products.length }} product{{
//               products.length === 1 ? '' : 's'
//             }}</span
//           >
//         </div>
//       </div>

//       <!-- ============ TYPE FILTER ============ -->
//       <div class="chips" *ngIf="types.length > 1">
//         <span class="tag">Type</span>
//         <button
//           type="button"
//           class="chip"
//           [class.on]="!typeFilter"
//           (click)="setType('')"
//         >
//           All<em>{{ products.length }}</em>
//         </button>
//         <button
//           type="button"
//           class="chip"
//           *ngFor="let t of types"
//           [class.on]="typeFilter === t"
//           (click)="setType(t)"
//         >
//           {{ t }}<em>{{ typeCounts[t] }}</em>
//         </button>
//       </div>

//       <!-- ============ TABLE ============ -->
//       <div class="card" [class.joined]="types.length > 1">
//         <div class="table-wrap" [class.dim]="loading && products.length">
//           <table>
//             <thead>
//               <tr>
//                 <th>
//                   <button
//                     type="button"
//                     class="th-btn"
//                     (click)="sortBy('countNumber')"
//                   >
//                     Count #
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('countNumber')"
//                       [class.act]="sortKey === 'countNumber'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th>
//                   <button
//                     type="button"
//                     class="th-btn"
//                     (click)="sortBy('description')"
//                   >
//                     Description
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('description')"
//                       [class.act]="sortKey === 'description'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th>
//                   <button type="button" class="th-btn" (click)="sortBy('type')">
//                     Type
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('type')"
//                       [class.act]="sortKey === 'type'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th class="col-hide">Qty / Packet</th>
//                 <th class="right">
//                   <button type="button" class="th-btn" (click)="sortBy('rate')">
//                     Rate
//                     <i
//                       class="fa-solid"
//                       [ngClass]="sortIcon('rate')"
//                       [class.act]="sortKey === 'rate'"
//                     ></i>
//                   </button>
//                 </th>
//                 <th></th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr class="row" *ngFor="let p of visible; trackBy: trackById">
//                 <td>
//                   <span class="cn">{{ p.countNumber }}</span>
//                 </td>
//                 <td class="desc">{{ p.description }}</td>
//                 <td>
//                   <span class="pill">{{ p.type }}</span>
//                 </td>
//                 <td class="col-hide">{{ p.qtyPerPacket }}</td>
//                 <td class="right rate">{{ fmtMoney(p.rate) }}</td>
//                 <td>
//                   <div class="acts">
//                     <button
//                       type="button"
//                       class="ibtn"
//                       title="Edit"
//                       aria-label="Edit product"
//                       (click)="openEdit(p)"
//                     >
//                       <i class="fa-solid fa-pen"></i>
//                     </button>
//                     <button
//                       type="button"
//                       class="ibtn del"
//                       title="Delete"
//                       aria-label="Delete product"
//                       (click)="remove(p)"
//                     >
//                       <i class="fa-solid fa-trash"></i>
//                     </button>
//                   </div>
//                 </td>
//               </tr>

//               <!-- loading skeleton (first load of a catalogue) -->
//               <ng-container *ngIf="loading && !products.length">
//                 <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
//                   <td><div class="skel" style="width:40px"></div></td>
//                   <td><div class="skel" style="width:75%"></div></td>
//                   <td><div class="skel" style="width:60px"></div></td>
//                   <td class="col-hide">
//                     <div class="skel" style="width:60%"></div>
//                   </td>
//                   <td>
//                     <div class="skel" style="width:50%;margin-left:auto"></div>
//                   </td>
//                   <td></td>
//                 </tr>
//               </ng-container>
//             </tbody>
//           </table>

//           <div class="none" *ngIf="!products.length && !loading">
//             <i class="fa-solid fa-box-open"></i>
//             <h4>
//               {{
//                 search.trim()
//                   ? 'No products match your search'
//                   : 'No products yet'
//               }}
//             </h4>
//             {{
//               search.trim()
//                 ? 'Try a different word.'
//                 : 'No products yet for this customer — add their catalogue.'
//             }}<br />
//             <button type="button" *ngIf="search.trim()" (click)="clearSearch()">
//               Clear search
//             </button>
//             <button type="button" *ngIf="!search.trim()" (click)="openAdd()">
//               + Add the first product
//             </button>
//           </div>
//           <div
//             class="none"
//             *ngIf="!loading && products.length && !visible.length"
//           >
//             <i class="fa-solid fa-filter-circle-xmark"></i>
//             No products of this type.<br />
//             <button type="button" (click)="setType('')">Show all types</button>
//           </div>
//         </div>
//         <div class="foot" *ngIf="products.length">
//           <span
//             >Showing {{ visible.length }} of
//             {{ products.length }} products</span
//           >
//           <span *ngIf="sortKey"
//             >Sorted by {{ sortLabel() }} ({{
//               sortDir === 'asc' ? 'low → high' : 'high → low'
//             }})</span
//           >
//         </div>
//       </div>
//     </ng-container>

//     <!-- ============ ADD / EDIT MODAL ============ -->
//     <div class="backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
//       <div
//         class="dlg"
//         role="dialog"
//         aria-modal="true"
//         [attr.aria-label]="editing ? 'Edit Product' : 'Add Product'"
//       >
//         <div class="dlg-head">
//           <span class="ico"
//             ><i
//               class="fa-solid"
//               [ngClass]="editing ? 'fa-pen-to-square' : 'fa-box-open'"
//             ></i
//           ></span>
//           <div>
//             <h3>{{ editing ? 'Edit Product' : 'Add Product' }}</h3>
//             <p>{{ selectedCustomer()?.fullName }}</p>
//           </div>
//           <button
//             type="button"
//             class="x"
//             aria-label="Close"
//             (click)="showModal = false"
//           >
//             <i class="fa-solid fa-xmark"></i>
//           </button>
//         </div>
//         <div class="dlg-body">
//           <div>
//             <label>Product / Count Number <b>*</b></label>
//             <input
//               [(ngModel)]="form.countNumber"
//               [class.bad]="tried && !form.countNumber.trim()"
//               placeholder="e.g. 01"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && !form.countNumber.trim()">
//               Enter the count number.
//             </div>
//           </div>
//           <div>
//             <label>Product Type <b>*</b></label>
//             <input
//               [(ngModel)]="form.type"
//               [class.bad]="tried && !form.type.trim()"
//               placeholder="e.g. ABC"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && !form.type.trim()">
//               Enter the product type.
//             </div>
//           </div>
//           <div class="full">
//             <label>Product Description <b>*</b></label>
//             <input
//               [(ngModel)]="form.description"
//               [class.bad]="tried && !form.description.trim()"
//               placeholder="e.g. Premium Rice"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && !form.description.trim()">
//               Enter the description.
//             </div>
//           </div>
//           <div>
//             <label>Quantity per Packet <b>*</b></label>
//             <input
//               [(ngModel)]="form.qtyPerPacket"
//               [class.bad]="tried && !form.qtyPerPacket.trim()"
//               placeholder="e.g. 50 per packet"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && !form.qtyPerPacket.trim()">
//               Enter the quantity per packet.
//             </div>
//           </div>
//           <div>
//             <label>Unit Price (Rate) <b>*</b></label>
//             <input
//               type="number"
//               [(ngModel)]="form.rate"
//               [class.bad]="tried && rateInvalid()"
//               placeholder="e.g. 1000"
//               (keydown.enter)="save()"
//             />
//             <div class="msg" *ngIf="tried && rateInvalid()">
//               Enter a valid rate.
//             </div>
//             <div class="preview" *ngIf="!rateInvalid()">
//               = {{ fmtMoney(form.rate) }}
//             </div>
//           </div>
//           <div class="full note">
//             <i class="fa-solid fa-circle-info"></i>
//             <span>
//               This product and price only apply to
//               <strong>{{ selectedCustomer()?.fullName }}</strong
//               >. Other customers keep their own separate catalogue.
//               <ng-container *ngIf="editing">
//                 <br />Price changes only apply to bills created after saving —
//                 existing bills keep their original price.
//               </ng-container>
//             </span>
//           </div>
//         </div>
//         <div class="dlg-foot">
//           <button type="button" class="b ghost" (click)="showModal = false">
//             Cancel
//           </button>
//           <button
//             type="button"
//             class="b go"
//             [disabled]="saving"
//             (click)="save()"
//           >
//             {{ saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Product' }}
//           </button>
//         </div>
//       </div>
//     </div>
//   `,
// })
// export class ProductsComponent implements OnInit, OnDestroy {
//   customers: Customer[] = [];
//   customerId = '';
//   products: Product[] = [];
//   search = '';
//   loading = false;
//   saving = false;
//   showModal = false;
//   editing: Product | null = null;
//   form: {
//     countNumber: string;
//     type: string;
//     description: string;
//     qtyPerPacket: string;
//     rate: number | null;
//   } = {
//     countNumber: '',
//     type: '',
//     description: '',
//     qtyPerPacket: '',
//     rate: null,
//   };
//   private searchTimeout: any;
//   fmtMoney = fmtMoney;

//   /* ---- view state (client-side filter / sort over the loaded catalogue) ---- */
//   typeFilter = '';
//   sortKey: SortKey | '' = '';
//   sortDir: 'asc' | 'desc' = 'asc';
//   visible: Product[] = [];
//   types: string[] = [];
//   typeCounts: Record<string, number> = {};
//   stats = { min: 0, max: 0, avg: 0 };
//   /** true after a failed Save attempt, so empty fields are highlighted */
//   tried = false;

//   constructor(
//     private productService: ProductService,
//     private customerService: CustomerService,
//     private toast: ToastService,
//   ) {}

//   ngOnInit(): void {
//     this.customerService.all().subscribe((res) => {
//       this.customers = res.data;
//     });
//   }

//   ngOnDestroy(): void {
//     clearTimeout(this.searchTimeout);
//   }

//   selectedCustomer(): Customer | undefined {
//     return this.customers.find((c) => c._id === this.customerId);
//   }

//   onCustomerChange(): void {
//     this.search = '';
//     this.typeFilter = '';
//     this.sortKey = '';
//     this.sortDir = 'asc';
//     if (this.customerId) {
//       this.load();
//     } else {
//       this.products = [];
//       this.refreshView();
//     }
//   }

//   trackById(_i: number, p: { _id: string }): string {
//     return p._id;
//   }

//   load(): void {
//     if (!this.customerId) return;
//     this.loading = true;
//     this.productService.list(this.customerId, this.search).subscribe({
//       next: (res) => {
//         this.products = res.data;
//         this.loading = false;
//         this.refreshView();
//       },
//       error: () => (this.loading = false),
//     });
//   }

//   onSearch(): void {
//     clearTimeout(this.searchTimeout);
//     this.searchTimeout = setTimeout(() => this.load(), 300);
//   }

//   clearSearch(): void {
//     clearTimeout(this.searchTimeout);
//     this.search = '';
//     this.load();
//   }

//   openAdd(): void {
//     if (!this.customerId) {
//       this.toast.error('Select a customer first.');
//       return;
//     }
//     this.editing = null;
//     this.form = {
//       countNumber: '',
//       type: '',
//       description: '',
//       qtyPerPacket: '',
//       rate: null,
//     };
//     this.tried = false;
//     this.showModal = true;
//   }

//   openEdit(p: Product): void {
//     this.editing = p;
//     this.form = {
//       countNumber: p.countNumber,
//       type: p.type,
//       description: p.description,
//       qtyPerPacket: p.qtyPerPacket,
//       rate: p.rate,
//     };
//     this.tried = false;
//     this.showModal = true;
//   }

//   rateInvalid(): boolean {
//     const r = this.form.rate;
//     return r === null || r === undefined || isNaN(r as number);
//   }

//   save(): void {
//     if (this.saving) return;
//     const { countNumber, type, description, qtyPerPacket, rate } = this.form;
//     if (
//       !countNumber.trim() ||
//       !type.trim() ||
//       !description.trim() ||
//       !qtyPerPacket.trim() ||
//       rate === null ||
//       isNaN(rate)
//     ) {
//       this.tried = true;
//       this.toast.error('Please fill in all fields correctly.');
//       return;
//     }
//     this.saving = true;
//     const payload = {
//       ...this.form,
//       rate: Number(rate),
//       customerId: this.customerId,
//     };
//     const obs = this.editing
//       ? this.productService.update(this.editing._id, payload)
//       : this.productService.create(payload);

//     obs.subscribe({
//       next: () => {
//         this.saving = false;
//         this.showModal = false;
//         this.toast.success(
//           this.editing ? 'Product updated.' : 'Product added.',
//         );
//         this.load();
//       },
//       error: () => (this.saving = false),
//     });
//   }

//   remove(p: Product): void {
//     if (
//       !confirm(
//         'Delete this product? It will no longer be selectable in new bills.',
//       )
//     )
//       return;
//     this.productService.delete(p._id).subscribe({
//       next: () => {
//         this.toast.success('Product deleted.');
//         this.load();
//       },
//     });
//   }

//   closeOnBackdrop(e: MouseEvent): void {
//     if ((e.target as HTMLElement).classList.contains('backdrop'))
//       this.showModal = false;
//   }

//   @HostListener('document:keydown.escape')
//   onEscape(): void {
//     if (this.showModal) this.showModal = false;
//   }

//   /* ---------------------------- filter / sort ---------------------------- */
//   setType(t: string): void {
//     this.typeFilter = t;
//     this.refreshView();
//   }

//   /** click a column: ascending -> descending -> back to the server's order */
//   sortBy(k: SortKey): void {
//     if (this.sortKey !== k) {
//       this.sortKey = k;
//       this.sortDir = 'asc';
//     } else if (this.sortDir === 'asc') {
//       this.sortDir = 'desc';
//     } else {
//       this.sortKey = '';
//       this.sortDir = 'asc';
//     }
//     this.refreshView();
//   }

//   sortIcon(k: SortKey): string {
//     if (this.sortKey !== k) return 'fa-sort';
//     return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
//   }

//   sortLabel(): string {
//     return (
//       {
//         countNumber: 'count number',
//         description: 'description',
//         type: 'type',
//         rate: 'rate',
//       }[this.sortKey as SortKey] || ''
//     );
//   }

//   private refreshView(): void {
//     const counts: Record<string, number> = {};
//     for (const p of this.products) {
//       const t = (p.type || '').trim();
//       if (t) counts[t] = (counts[t] || 0) + 1;
//     }
//     this.typeCounts = counts;
//     this.types = Object.keys(counts).sort((a, b) =>
//       a.localeCompare(b, undefined, { sensitivity: 'base' }),
//     );
//     // a type that no longer exists (e.g. after a search) must not leave an empty table
//     if (this.typeFilter && !counts[this.typeFilter]) this.typeFilter = '';

//     const rates = this.products.map((p) => Number(p.rate) || 0);
//     this.stats = rates.length
//       ? {
//           min: Math.min(...rates),
//           max: Math.max(...rates),
//           avg:
//             Math.round(
//               (rates.reduce((s, r) => s + r, 0) / rates.length +
//                 Number.EPSILON) *
//                 100,
//             ) / 100,
//         }
//       : { min: 0, max: 0, avg: 0 };

//     let list = this.products.filter(
//       (p) => !this.typeFilter || (p.type || '').trim() === this.typeFilter,
//     );
//     const k = this.sortKey;
//     if (k) {
//       const dir = this.sortDir === 'asc' ? 1 : -1;
//       list = [...list].sort((a: any, b: any) => {
//         if (k === 'rate')
//           return ((Number(a.rate) || 0) - (Number(b.rate) || 0)) * dir;
//         return (
//           String(a[k] || '').localeCompare(String(b[k] || ''), undefined, {
//             sensitivity: 'base',
//             numeric: true,
//           }) * dir
//         );
//       });
//     }
//     this.visible = list;
//   }

//   initials(name: string): string {
//     const p = String(name || '')
//       .trim()
//       .split(/\s+/)
//       .filter(Boolean);
//     return ((p[0]?.[0] || '') + (p[1]?.[0] || '')).toUpperCase() || '?';
//   }
// }
// STS Frontend - Products & Price. Replace the WHOLE file with this content (Ctrl+A, then paste).
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CustomerService } from '../../services/customer.service';
import { CustomerSelectComponent } from '../../components/customer-select/customer-select.component';
import { ToastService } from '../../services/toast.service';
import { Product, Customer } from '../../models';
import { fmtMoney } from '../../shared/format.util';

type SortKey = 'countNumber' | 'description' | 'type' | 'rate';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, CustomerSelectComponent],
  styles: [
    `
      :host {
        display: block;
        /* STS logo colours. Rule: every element uses ONE colour (plus white / grey neutrals). */
        --blue: #0b63c9;
        --blue-deep: #0a4fa3;
        --blue-tint: rgba(11, 99, 201, 0.1);
        --orange: #ff6a00;
        --orange-deep: #e05a00;
        --orange-tint: rgba(255, 106, 0, 0.12);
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

      /* ---------- header banner (solid blue) ---------- */
      .head {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        padding: 20px 24px;
        margin-bottom: 18px;
        border-radius: 12px;
        color: #fff;
        background: var(--blue-deep);
        box-shadow: var(--t-shadow);
      }
      .head .ico {
        width: 46px;
        height: 46px;
        border-radius: 12px;
        display: grid;
        place-items: center;
        font-size: 20px;
        background: rgba(255, 255, 255, 0.16);
        color: #fff;
      }
      .head h2 {
        margin: 0;
        font-size: 22px;
        color: #fff;
      }
      .head p {
        margin: 2px 0 0;
        font-size: 13px;
        color: rgba(255, 255, 255, 0.78);
      }
      .head .push {
        margin-left: auto;
      }

      /* ---------- buttons (orange = main action) ---------- */
      .btn-add {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 10px 18px;
        border-radius: 9px;
        font-weight: 700;
        font-size: 14px;
        color: #fff;
        background: var(--orange);
        transition:
          background 0.15s,
          transform 0.15s,
          opacity 0.15s;
      }
      .btn-add:hover:not([disabled]) {
        background: var(--orange-deep);
        transform: translateY(-1px);
      }
      .btn-add[disabled] {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .btn-add:focus-visible {
        outline: 2px solid var(--blue);
        outline-offset: 2px;
      }

      /* ---------- toolbar ---------- */
      .bar {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-wrap: wrap;
        padding: 14px 18px;
        margin-bottom: 18px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
      }
      .bar .cs {
        flex: 0 1 320px;
        min-width: 220px;
      }
      .search {
        position: relative;
        flex: 1 1 260px;
        max-width: 380px;
      }
      .search > i.lens {
        position: absolute;
        left: 12px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 13px;
        color: var(--t-faint);
      }
      .search input {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 34px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: var(--t-paper);
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background 0.15s;
      }
      .search input:focus {
        outline: none;
        background: #fff;
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-tint);
      }
      .search input[disabled] {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .search .clear {
        all: unset;
        cursor: pointer;
        position: absolute;
        right: 6px;
        top: 50%;
        transform: translateY(-50%);
        width: 24px;
        height: 24px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-size: 12px;
        color: var(--t-faint);
      }
      .search .clear:hover {
        background: var(--t-paper2);
        color: var(--t-ink);
      }
      .bar .push {
        margin-left: auto;
      }

      /* ---------- customer strip ---------- */
      .who {
        display: flex;
        align-items: center;
        gap: 14px;
        flex-wrap: wrap;
        padding: 14px 18px;
        margin-bottom: 14px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-left: 4px solid var(--blue);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
      }
      .avatar {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        flex: none;
        font-weight: 700;
        font-size: 14px;
        color: #fff;
        background: var(--blue);
      }
      .who .nm {
        font-weight: 700;
        font-size: 16px;
        color: var(--t-ink);
      }
      .who .meta {
        font-size: 12.5px;
        color: var(--t-soft);
      }
      .who .meta i {
        margin-right: 5px;
        color: var(--t-faint);
      }

      /* ---------- stat cards (one colour each) ---------- */
      .stats {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 14px;
        margin-bottom: 14px;
      }
      .stat {
        position: relative;
        display: flex;
        flex-direction: column;
        gap: 3px;
        padding: 14px 16px 13px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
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
      .stat.blue {
        --tone: var(--blue);
      }
      .stat.orange {
        --tone: var(--orange);
      }
      .stat .lbl {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.6px;
        text-transform: uppercase;
        color: var(--t-soft);
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .stat .lbl i {
        color: var(--tone);
      }
      .stat .val {
        font-family: var(--font-mono);
        font-size: 23px;
        font-weight: 700;
        color: var(--t-ink);
        line-height: 1.25;
      }
      .stat .sub {
        font-size: 12px;
        color: var(--t-faint);
      }

      /* ---------- filter chips ---------- */
      .chips {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
        padding: 12px 18px;
        background: #fff;
        border: 1px solid var(--t-line);
        border-bottom: none;
        border-radius: 10px 10px 0 0;
        align-items: center;
      }
      .chips .tag {
        font-size: 11.5px;
        font-weight: 700;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        color: var(--t-faint);
        margin-right: 4px;
      }
      .chip {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        padding: 6px 13px;
        border-radius: 99px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--t-soft);
        background: #fff;
        border: 1px solid var(--t-line);
        transition: all 0.15s;
      }
      .chip:hover {
        border-color: var(--blue);
        color: var(--blue);
      }
      .chip:focus-visible {
        outline: 2px solid var(--orange);
        outline-offset: 2px;
      }
      .chip.on {
        background: var(--blue);
        border-color: var(--blue);
        color: #fff;
      }
      .chip em {
        font-style: normal;
        margin-left: 6px;
        font-size: 11px;
        opacity: 0.75;
      }

      /* ---------- table ---------- */
      .card {
        background: #fff;
        border: 1px solid var(--t-line);
        border-radius: 10px;
        box-shadow: var(--t-shadow);
        overflow: hidden;
      }
      .card.joined {
        border-radius: 0 0 10px 10px;
        box-shadow: none;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      thead th {
        background: var(--t-paper);
        color: var(--t-soft);
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        white-space: nowrap;
        border-bottom: 2px solid var(--t-line);
      }
      .th-btn {
        all: unset;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .th-btn:hover {
        color: var(--blue);
      }
      .th-btn:focus-visible {
        outline: 2px solid var(--orange);
        outline-offset: 2px;
        border-radius: 3px;
      }
      .th-btn i {
        font-size: 10.5px;
        opacity: 0.45;
      }
      .th-btn i.act {
        opacity: 1;
        color: var(--blue);
      }
      tbody tr.row {
        transition: background 0.12s;
      }
      tbody tr.row:hover {
        background: var(--t-paper);
      }
      tbody td {
        border-bottom: 1px solid var(--t-line-soft);
      }
      .cn {
        display: inline-block;
        min-width: 34px;
        padding: 3px 9px;
        border-radius: 7px;
        text-align: center;
        font-family: var(--font-mono);
        font-size: 12.5px;
        font-weight: 700;
        color: var(--t-soft);
        background: var(--t-paper2);
      }
      .desc {
        font-weight: 700;
        color: var(--t-ink);
      }
      .pill {
        display: inline-block;
        padding: 3px 11px;
        border-radius: 99px;
        font-size: 12px;
        font-weight: 700;
        color: var(--blue-deep);
        background: var(--blue-tint);
      }
      .rate {
        font-family: var(--font-mono);
        font-weight: 700;
        color: var(--t-ink);
      }
      .acts {
        display: flex;
        gap: 6px;
        justify-content: flex-end;
        opacity: 0.55;
        transition: opacity 0.15s;
      }
      tr.row:hover .acts,
      .acts:focus-within {
        opacity: 1;
      }
      .ibtn {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        display: grid;
        place-items: center;
        font-size: 13px;
        color: var(--blue);
        background: var(--blue-tint);
        transition: all 0.15s;
      }
      .ibtn:hover {
        background: var(--blue);
        color: #fff;
      }
      .ibtn.del {
        color: var(--orange-deep);
        background: var(--orange-tint);
      }
      .ibtn.del:hover {
        background: var(--orange-deep);
        color: #fff;
      }
      .ibtn:focus-visible {
        outline: 2px solid var(--t-ink);
        outline-offset: 2px;
      }
      .dim {
        opacity: 0.55;
        transition: opacity 0.15s;
      }
      .foot {
        padding: 11px 20px;
        font-size: 12px;
        color: var(--t-faint);
        background: var(--t-paper);
        border-top: 1px solid var(--t-line-soft);
        display: flex;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
      }

      /* ---------- skeleton / empty ---------- */
      .skel {
        height: 14px;
        border-radius: 6px;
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
      .none {
        padding: 44px 24px;
        text-align: center;
        color: var(--t-soft);
        font-size: 14px;
        line-height: 1.5;
      }
      .none i {
        display: block;
        font-size: 34px;
        margin-bottom: 12px;
        color: var(--blue);
        opacity: 0.8;
      }
      .none h4 {
        margin: 0 0 4px;
        font-size: 17px;
        color: var(--t-ink);
      }
      .none button {
        all: unset;
        cursor: pointer;
        margin-top: 10px;
        font-weight: 700;
        color: var(--blue);
        text-decoration: underline;
      }

      /* ---------- modal ---------- */
      .backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: grid;
        place-items: center;
        padding: 16px;
        background: rgba(11, 42, 85, 0.55);
        backdrop-filter: blur(3px);
        animation: fade 0.15s ease-out;
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      .dlg {
        width: 100%;
        max-width: 560px;
        max-height: 94vh;
        overflow: auto;
        background: #fff;
        border-radius: 14px;
        box-shadow: 0 24px 60px rgba(11, 42, 85, 0.35);
        animation: pop 0.2s ease-out;
      }
      @keyframes pop {
        from {
          opacity: 0;
          transform: translateY(10px) scale(0.98);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }
      .dlg-head {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
        color: #fff;
        background: var(--blue-deep);
      }
      .dlg-head .ico {
        width: 38px;
        height: 38px;
        border-radius: 10px;
        display: grid;
        place-items: center;
        background: rgba(255, 255, 255, 0.16);
        color: #fff;
      }
      .dlg-head h3 {
        margin: 0;
        font-size: 17px;
        color: #fff;
      }
      .dlg-head p {
        margin: 1px 0 0;
        font-size: 12px;
        color: rgba(255, 255, 255, 0.78);
      }
      .dlg-head .x {
        all: unset;
        cursor: pointer;
        margin-left: auto;
        width: 32px;
        height: 32px;
        border-radius: 8px;
        display: grid;
        place-items: center;
        color: #fff;
      }
      .dlg-head .x:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      .dlg-body {
        padding: 20px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;
      }
      .dlg-body .full {
        grid-column: 1 / -1;
      }
      .dlg-body label {
        display: block;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.3px;
        color: var(--t-soft);
        margin-bottom: 6px;
      }
      .dlg-body label b {
        color: var(--t-faint);
      }
      .dlg-body input {
        width: 100%;
        box-sizing: border-box;
        padding: 10px 12px;
        border: 1.5px solid var(--t-line);
        border-radius: 9px;
        background: #fff;
        transition:
          border-color 0.15s,
          box-shadow 0.15s;
      }
      .dlg-body input:focus {
        outline: none;
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-tint);
      }
      .dlg-body input.bad {
        border-color: var(--orange);
        box-shadow: 0 0 0 3px var(--orange-tint);
      }
      .dlg-body .msg {
        margin-top: 5px;
        font-size: 11.5px;
        color: var(--orange-deep);
      }
      .dlg-body .preview {
        margin-top: 5px;
        font-size: 12px;
        font-family: var(--font-mono);
        color: var(--t-soft);
      }
      .note {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        padding: 10px 12px;
        border-radius: 9px;
        font-size: 12.5px;
        line-height: 1.45;
        color: var(--t-soft);
        background: var(--t-paper);
        border: 1px solid var(--t-line-soft);
      }
      .note i {
        margin-top: 2px;
        color: var(--t-faint);
      }
      .dlg-foot {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        padding: 14px 20px;
        background: var(--t-paper);
        border-top: 1px solid var(--t-line-soft);
      }
      .b {
        all: unset;
        box-sizing: border-box;
        cursor: pointer;
        padding: 10px 20px;
        border-radius: 9px;
        font-weight: 700;
        font-size: 14px;
        transition: all 0.15s;
      }
      .b.ghost {
        color: var(--t-soft);
        border: 1.5px solid var(--t-line);
        background: #fff;
      }
      .b.ghost:hover {
        border-color: var(--blue);
        color: var(--blue);
      }
      .b.go {
        color: #fff;
        background: var(--orange);
      }
      .b.go:hover {
        background: var(--orange-deep);
      }
      .b[disabled] {
        opacity: 0.6;
        cursor: progress;
      }
      .b:focus-visible {
        outline: 2px solid var(--blue);
        outline-offset: 2px;
      }

      /* ---------- customer search box (logo blue; one colour per element) ---------- */
      .cs-brand ::ng-deep app-customer-select {
        width: 100%;
      }
      .cs-brand ::ng-deep .cs-input {
        min-height: 44px;
        padding: 10px 40px 10px 42px;
        font-size: 14px;
        font-weight: 500;
        color: var(--t-ink);
        border: 1.5px solid var(--t-line);
        border-radius: 10px;
        background-color: var(--t-paper);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237b8aa0' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: 14px center;
        background-size: 17px 17px;
        transition:
          border-color 0.15s,
          box-shadow 0.15s,
          background-color 0.15s;
      }
      .cs-brand ::ng-deep .cs-input::placeholder {
        color: var(--t-faint);
        font-weight: 400;
      }
      .cs-brand ::ng-deep .cs-input:hover:not(:disabled) {
        border-color: var(--blue);
      }
      .cs-brand ::ng-deep .cs-input:focus,
      .cs-brand ::ng-deep .cs-input.open {
        background-color: #fff;
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-tint);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b63c9' stroke-width='2.4' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");
      }
      .cs-brand ::ng-deep .cs-input:disabled {
        background-color: var(--t-paper2);
        color: var(--t-soft);
      }
      .cs-brand ::ng-deep .cs-caret {
        right: 15px;
        font-size: 11px;
        color: var(--blue);
        transition: transform 0.15s;
      }
      .cs-brand ::ng-deep .cs-input.open ~ .cs-caret {
        transform: translateY(-50%) rotate(180deg);
      }
      .cs-brand ::ng-deep .cs-list {
        padding: 5px;
        border: 1.5px solid var(--blue);
        border-radius: 12px;
        box-shadow: 0 14px 32px rgba(11, 42, 85, 0.18);
      }
      .cs-brand ::ng-deep .cs-opt {
        padding: 9px 12px;
        border-bottom: none;
        border-radius: 8px;
        font-size: 14px;
        color: var(--t-ink);
      }
      .cs-brand ::ng-deep .cs-opt.active,
      .cs-brand ::ng-deep .cs-opt:hover {
        background: var(--t-paper2);
      }
      .cs-brand ::ng-deep .cs-opt.selected,
      .cs-brand ::ng-deep .cs-opt.selected.active {
        background: var(--blue-tint);
      }
      .cs-brand ::ng-deep .cs-opt.selected .cs-name {
        font-weight: 700;
        color: var(--blue-deep);
      }
      .cs-brand ::ng-deep .cs-opt.clear {
        font-style: normal;
        font-weight: 600;
        color: var(--t-soft);
        margin-bottom: 3px;
      }
      .cs-brand ::ng-deep .cs-sub {
        font-size: 12px;
        color: var(--t-faint);
      }
      .cs-brand ::ng-deep .cs-msg {
        color: var(--t-soft);
      }
      .cs-brand ::ng-deep .cs-msg button {
        color: var(--blue);
      }

      @media (max-width: 800px) {
        .head .push {
          margin-left: 0;
          width: 100%;
        }
        .btn-add {
          width: 100%;
          justify-content: center;
        }
        .bar .push {
          margin-left: 0;
          width: 100%;
        }
        .bar .cs,
        .search {
          flex: 1 1 100%;
          max-width: none;
        }
        .col-hide {
          display: none;
        }
        .dlg-body {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
  template: `
    <!-- ============ HEADER ============ -->
    <section class="head">
      <span class="ico"><i class="fa-solid fa-boxes-stacked"></i></span>
      <div>
        <h2>Products &amp; Price</h2>
        <p>Each customer has their own product catalogue and rates.</p>
      </div>
    </section>

    <!-- ============ TOOLBAR ============ -->
    <div class="bar">
      <div class="cs cs-brand">
        <app-customer-select
          [(ngModel)]="customerId"
          (ngModelChange)="onCustomerChange()"
          placeholder="— Choose customer —"
        ></app-customer-select>
      </div>
      <label class="search">
        <i class="fa-solid fa-magnifying-glass lens"></i>
        <input
          type="text"
          [(ngModel)]="search"
          (ngModelChange)="onSearch()"
          placeholder="Search by description or type…"
          aria-label="Search products"
          [disabled]="!customerId"
        />
        <button
          type="button"
          class="clear"
          *ngIf="search && customerId"
          title="Clear search"
          aria-label="Clear search"
          (click)="clearSearch()"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </label>
      <span class="push">
        <button
          type="button"
          class="btn-add"
          (click)="openAdd()"
          [disabled]="!customerId"
        >
          <i class="fa-solid fa-plus"></i> Add Product
        </button>
      </span>
    </div>

    <!-- ============ NO CUSTOMER YET ============ -->
    <div class="card" *ngIf="!customerId">
      <div class="none">
        <i class="fa-solid fa-user-tag"></i>
        <h4>Select a customer first</h4>
        Every customer has their own product catalogue and pricing — choose a
        customer above to view or add their products.
      </div>
    </div>

    <ng-container *ngIf="customerId">
      <!-- ============ CUSTOMER STRIP ============ -->
      <div class="who" *ngIf="selectedCustomer() as cu">
        <span class="avatar">{{ initials(cu.fullName) }}</span>
        <div>
          <div class="nm">{{ cu.fullName }}</div>
          <div class="meta">
            <i class="fa-solid fa-location-dot"></i>{{ cu.city }} &nbsp;&nbsp;<i
              class="fa-solid fa-phone"
            ></i
            >{{ cu.phone }}
          </div>
        </div>
      </div>

      <!-- ============ STATS ============ -->
      <div class="stats" *ngIf="products.length">
        <div class="stat blue">
          <span class="lbl"><i class="fa-solid fa-box"></i> Products</span>
          <span class="val">{{ products.length }}</span>
          <span class="sub">{{
            search.trim() ? 'matching your search' : 'in this catalogue'
          }}</span>
        </div>
        <div class="stat orange">
          <span class="lbl"
            ><i class="fa-solid fa-arrow-trend-up"></i> Highest Rate</span
          >
          <span class="val">{{ fmtMoney(stats.max) }}</span>
          <span class="sub">per packet</span>
        </div>
        <div class="stat blue">
          <span class="lbl"
            ><i class="fa-solid fa-arrow-trend-down"></i> Lowest Rate</span
          >
          <span class="val">{{ fmtMoney(stats.min) }}</span>
          <span class="sub">per packet</span>
        </div>
        <div class="stat blue">
          <span class="lbl"
            ><i class="fa-solid fa-scale-balanced"></i> Average Rate</span
          >
          <span class="val">{{ fmtMoney(stats.avg) }}</span>
          <span class="sub"
            >across {{ products.length }} product{{
              products.length === 1 ? '' : 's'
            }}</span
          >
        </div>
      </div>

      <!-- ============ TYPE FILTER ============ -->
      <div class="chips" *ngIf="types.length > 1">
        <span class="tag">Type</span>
        <button
          type="button"
          class="chip"
          [class.on]="!typeFilter"
          (click)="setType('')"
        >
          All<em>{{ products.length }}</em>
        </button>
        <button
          type="button"
          class="chip"
          *ngFor="let t of types"
          [class.on]="typeFilter === t"
          (click)="setType(t)"
        >
          {{ t }}<em>{{ typeCounts[t] }}</em>
        </button>
      </div>

      <!-- ============ TABLE ============ -->
      <div class="card" [class.joined]="types.length > 1">
        <div class="table-wrap" [class.dim]="loading && products.length">
          <table>
            <thead>
              <tr>
                <th>
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('countNumber')"
                  >
                    Count #
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('countNumber')"
                      [class.act]="sortKey === 'countNumber'"
                    ></i>
                  </button>
                </th>
                <th>
                  <button
                    type="button"
                    class="th-btn"
                    (click)="sortBy('description')"
                  >
                    Description
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('description')"
                      [class.act]="sortKey === 'description'"
                    ></i>
                  </button>
                </th>
                <th>
                  <button type="button" class="th-btn" (click)="sortBy('type')">
                    Type
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('type')"
                      [class.act]="sortKey === 'type'"
                    ></i>
                  </button>
                </th>
                <th class="col-hide">Qty / Packet</th>
                <th class="right">
                  <button type="button" class="th-btn" (click)="sortBy('rate')">
                    Rate
                    <i
                      class="fa-solid"
                      [ngClass]="sortIcon('rate')"
                      [class.act]="sortKey === 'rate'"
                    ></i>
                  </button>
                </th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr class="row" *ngFor="let p of visible; trackBy: trackById">
                <td>
                  <span class="cn">{{ p.countNumber }}</span>
                </td>
                <td class="desc">{{ p.description }}</td>
                <td>
                  <span class="pill">{{ p.type }}</span>
                </td>
                <td class="col-hide">{{ p.qtyPerPacket }}</td>
                <td class="right rate">{{ fmtMoney(p.rate) }}</td>
                <td>
                  <div class="acts">
                    <button
                      type="button"
                      class="ibtn"
                      title="Edit"
                      aria-label="Edit product"
                      (click)="openEdit(p)"
                    >
                      <i class="fa-solid fa-pen"></i>
                    </button>
                    <button
                      type="button"
                      class="ibtn del"
                      title="Delete"
                      aria-label="Delete product"
                      (click)="remove(p)"
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>

              <!-- loading skeleton (first load of a catalogue) -->
              <ng-container *ngIf="loading && !products.length">
                <tr *ngFor="let _ of [1, 2, 3, 4, 5]">
                  <td><div class="skel" style="width:40px"></div></td>
                  <td><div class="skel" style="width:75%"></div></td>
                  <td><div class="skel" style="width:60px"></div></td>
                  <td class="col-hide">
                    <div class="skel" style="width:60%"></div>
                  </td>
                  <td>
                    <div class="skel" style="width:50%;margin-left:auto"></div>
                  </td>
                  <td></td>
                </tr>
              </ng-container>
            </tbody>
          </table>

          <div class="none" *ngIf="!products.length && !loading">
            <i class="fa-solid fa-box-open"></i>
            <h4>
              {{
                search.trim()
                  ? 'No products match your search'
                  : 'No products yet'
              }}
            </h4>
            {{
              search.trim()
                ? 'Try a different word.'
                : 'No products yet for this customer — add their catalogue.'
            }}<br />
            <button type="button" *ngIf="search.trim()" (click)="clearSearch()">
              Clear search
            </button>
            <button type="button" *ngIf="!search.trim()" (click)="openAdd()">
              + Add the first product
            </button>
          </div>
          <div
            class="none"
            *ngIf="!loading && products.length && !visible.length"
          >
            <i class="fa-solid fa-filter-circle-xmark"></i>
            No products of this type.<br />
            <button type="button" (click)="setType('')">Show all types</button>
          </div>
        </div>
        <div class="foot" *ngIf="products.length">
          <span
            >Showing {{ visible.length }} of
            {{ products.length }} products</span
          >
          <span *ngIf="sortKey"
            >Sorted by {{ sortLabel() }} ({{
              sortDir === 'asc' ? 'low → high' : 'high → low'
            }})</span
          >
        </div>
      </div>
    </ng-container>

    <!-- ============ ADD / EDIT MODAL ============ -->
    <div class="backdrop" *ngIf="showModal" (click)="closeOnBackdrop($event)">
      <div
        class="dlg"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="editing ? 'Edit Product' : 'Add Product'"
      >
        <div class="dlg-head">
          <span class="ico"
            ><i
              class="fa-solid"
              [ngClass]="editing ? 'fa-pen-to-square' : 'fa-box-open'"
            ></i
          ></span>
          <div>
            <h3>{{ editing ? 'Edit Product' : 'Add Product' }}</h3>
            <p>{{ selectedCustomer()?.fullName }}</p>
          </div>
          <button
            type="button"
            class="x"
            aria-label="Close"
            (click)="showModal = false"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="dlg-body">
          <div>
            <label>Product / Count Number <b>*</b></label>
            <input
              [(ngModel)]="form.countNumber"
              [class.bad]="tried && !form.countNumber.trim()"
              placeholder="e.g. 01"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !form.countNumber.trim()">
              Enter the count number.
            </div>
          </div>
          <div>
            <label>Product Type <b>*</b></label>
            <input
              [(ngModel)]="form.type"
              [class.bad]="tried && !form.type.trim()"
              placeholder="e.g. ABC"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !form.type.trim()">
              Enter the product type.
            </div>
          </div>
          <div class="full">
            <label>Product Description <b>*</b></label>
            <input
              [(ngModel)]="form.description"
              [class.bad]="tried && !form.description.trim()"
              placeholder="e.g. Premium Rice"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !form.description.trim()">
              Enter the description.
            </div>
          </div>
          <div>
            <label>Quantity per Packet <b>*</b></label>
            <input
              [(ngModel)]="form.qtyPerPacket"
              [class.bad]="tried && !form.qtyPerPacket.trim()"
              placeholder="e.g. 50 per packet"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && !form.qtyPerPacket.trim()">
              Enter the quantity per packet.
            </div>
          </div>
          <div>
            <label>Unit Price (Rate) <b>*</b></label>
            <input
              type="number"
              [(ngModel)]="form.rate"
              [class.bad]="tried && rateInvalid()"
              placeholder="e.g. 1000"
              (keydown.enter)="save()"
            />
            <div class="msg" *ngIf="tried && rateInvalid()">
              Enter a valid rate.
            </div>
            <div class="preview" *ngIf="!rateInvalid()">
              = {{ fmtMoney(form.rate) }}
            </div>
          </div>
          <div class="full note">
            <i class="fa-solid fa-circle-info"></i>
            <span>
              This product and price only apply to
              <strong>{{ selectedCustomer()?.fullName }}</strong
              >. Other customers keep their own separate catalogue.
              <ng-container *ngIf="editing">
                <br />Price changes only apply to bills created after saving —
                existing bills keep their original price.
              </ng-container>
            </span>
          </div>
        </div>
        <div class="dlg-foot">
          <button type="button" class="b ghost" (click)="showModal = false">
            Cancel
          </button>
          <button
            type="button"
            class="b go"
            [disabled]="saving"
            (click)="save()"
          >
            {{ saving ? 'Saving…' : editing ? 'Save Changes' : 'Add Product' }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class ProductsComponent implements OnInit, OnDestroy {
  customers: Customer[] = [];
  customerId = '';
  products: Product[] = [];
  search = '';
  loading = false;
  saving = false;
  showModal = false;
  editing: Product | null = null;
  form: {
    countNumber: string;
    type: string;
    description: string;
    qtyPerPacket: string;
    rate: number | null;
  } = {
    countNumber: '',
    type: '',
    description: '',
    qtyPerPacket: '',
    rate: null,
  };
  private searchTimeout: any;
  fmtMoney = fmtMoney;

  /* ---- view state (client-side filter / sort over the loaded catalogue) ---- */
  typeFilter = '';
  sortKey: SortKey | '' = '';
  sortDir: 'asc' | 'desc' = 'asc';
  visible: Product[] = [];
  types: string[] = [];
  typeCounts: Record<string, number> = {};
  stats = { min: 0, max: 0, avg: 0 };
  /** true after a failed Save attempt, so empty fields are highlighted */
  tried = false;

  constructor(
    private productService: ProductService,
    private customerService: CustomerService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.customerService.all().subscribe((res) => {
      this.customers = res.data;
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.searchTimeout);
  }

  selectedCustomer(): Customer | undefined {
    return this.customers.find((c) => c._id === this.customerId);
  }

  onCustomerChange(): void {
    this.search = '';
    this.typeFilter = '';
    this.sortKey = '';
    this.sortDir = 'asc';
    if (this.customerId) {
      this.load();
    } else {
      this.products = [];
      this.refreshView();
    }
  }

  trackById(_i: number, p: { _id: string }): string {
    return p._id;
  }

  load(): void {
    if (!this.customerId) return;
    this.loading = true;
    this.productService.list(this.customerId, this.search).subscribe({
      next: (res) => {
        this.products = res.data;
        this.loading = false;
        this.refreshView();
      },
      error: () => (this.loading = false),
    });
  }

  onSearch(): void {
    clearTimeout(this.searchTimeout);
    this.searchTimeout = setTimeout(() => this.load(), 300);
  }

  clearSearch(): void {
    clearTimeout(this.searchTimeout);
    this.search = '';
    this.load();
  }

  openAdd(): void {
    if (!this.customerId) {
      this.toast.error('Select a customer first.');
      return;
    }
    this.editing = null;
    this.form = {
      countNumber: '',
      type: '',
      description: '',
      qtyPerPacket: '',
      rate: null,
    };
    this.tried = false;
    this.showModal = true;
  }

  openEdit(p: Product): void {
    this.editing = p;
    this.form = {
      countNumber: p.countNumber,
      type: p.type,
      description: p.description,
      qtyPerPacket: p.qtyPerPacket,
      rate: p.rate,
    };
    this.tried = false;
    this.showModal = true;
  }

  rateInvalid(): boolean {
    const r = this.form.rate;
    return r === null || r === undefined || isNaN(r as number);
  }

  save(): void {
    if (this.saving) return;
    const { countNumber, type, description, qtyPerPacket, rate } = this.form;
    if (
      !countNumber.trim() ||
      !type.trim() ||
      !description.trim() ||
      !qtyPerPacket.trim() ||
      rate === null ||
      isNaN(rate)
    ) {
      this.tried = true;
      this.toast.error('Please fill in all fields correctly.');
      return;
    }
    this.saving = true;
    const payload = {
      ...this.form,
      rate: Number(rate),
      customerId: this.customerId,
    };
    const obs = this.editing
      ? this.productService.update(this.editing._id, payload)
      : this.productService.create(payload);

    obs.subscribe({
      next: () => {
        this.saving = false;
        this.showModal = false;
        this.toast.success(
          this.editing ? 'Product updated.' : 'Product added.',
        );
        this.load();
      },
      error: () => (this.saving = false),
    });
  }

  remove(p: Product): void {
    if (
      !confirm(
        'Delete this product? It will no longer be selectable in new bills.',
      )
    )
      return;
    this.productService.delete(p._id).subscribe({
      next: () => {
        this.toast.success('Product deleted.');
        this.load();
      },
    });
  }

  closeOnBackdrop(e: MouseEvent): void {
    if ((e.target as HTMLElement).classList.contains('backdrop'))
      this.showModal = false;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.showModal) this.showModal = false;
  }

  /* ---------------------------- filter / sort ---------------------------- */
  setType(t: string): void {
    this.typeFilter = t;
    this.refreshView();
  }

  /** click a column: ascending -> descending -> back to the server's order */
  sortBy(k: SortKey): void {
    if (this.sortKey !== k) {
      this.sortKey = k;
      this.sortDir = 'asc';
    } else if (this.sortDir === 'asc') {
      this.sortDir = 'desc';
    } else {
      this.sortKey = '';
      this.sortDir = 'asc';
    }
    this.refreshView();
  }

  sortIcon(k: SortKey): string {
    if (this.sortKey !== k) return 'fa-sort';
    return this.sortDir === 'asc' ? 'fa-sort-up' : 'fa-sort-down';
  }

  sortLabel(): string {
    return (
      {
        countNumber: 'count number',
        description: 'description',
        type: 'type',
        rate: 'rate',
      }[this.sortKey as SortKey] || ''
    );
  }

  private refreshView(): void {
    const counts: Record<string, number> = {};
    for (const p of this.products) {
      const t = (p.type || '').trim();
      if (t) counts[t] = (counts[t] || 0) + 1;
    }
    this.typeCounts = counts;
    this.types = Object.keys(counts).sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: 'base' }),
    );
    // a type that no longer exists (e.g. after a search) must not leave an empty table
    if (this.typeFilter && !counts[this.typeFilter]) this.typeFilter = '';

    const rates = this.products.map((p) => Number(p.rate) || 0);
    this.stats = rates.length
      ? {
          min: Math.min(...rates),
          max: Math.max(...rates),
          avg:
            Math.round(
              (rates.reduce((s, r) => s + r, 0) / rates.length +
                Number.EPSILON) *
                100,
            ) / 100,
        }
      : { min: 0, max: 0, avg: 0 };

    let list = this.products.filter(
      (p) => !this.typeFilter || (p.type || '').trim() === this.typeFilter,
    );
    const k = this.sortKey;
    if (k) {
      const dir = this.sortDir === 'asc' ? 1 : -1;
      list = [...list].sort((a: any, b: any) => {
        if (k === 'rate')
          return ((Number(a.rate) || 0) - (Number(b.rate) || 0)) * dir;
        return (
          String(a[k] || '').localeCompare(String(b[k] || ''), undefined, {
            sensitivity: 'base',
            numeric: true,
          }) * dir
        );
      });
    }
    this.visible = list;
  }

  initials(name: string): string {
    const p = String(name || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    return ((p[0]?.[0] || '') + (p[1]?.[0] || '')).toUpperCase() || '?';
  }
}
