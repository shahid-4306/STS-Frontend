// import {
//   Component,
//   ElementRef,
//   EventEmitter,
//   HostBinding,
//   HostListener,
//   Input,
//   OnDestroy,
//   OnInit,
//   Output,
//   ViewChild,
//   forwardRef,
// } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import {
//   FormsModule,
//   NG_VALUE_ACCESSOR,
//   ControlValueAccessor,
// } from '@angular/forms';
// import { Subscription } from 'rxjs';
// import { Customer } from '../../models';
// import { CustomerService } from '../../services/customer.service';

// /** The list renders at most this many rows; typing narrows it further. */
// const MAX_ROWS = 200;

// /**
//  * Searchable customer dropdown used everywhere a customer has to be picked.
//  *
//  * - Drop-in replacement for `<select [(ngModel)]="customerId">`: it works with
//  *   ngModel / ngModelChange and its value is the customer's `_id` ('' = none).
//  * - The customer list comes from the shared, cached `CustomerService.all()`,
//  *   so opening the dropdown never fires a request of its own and searching is
//  *   instant (it filters the already-loaded list in the browser).
//  * - Search matches name, city, phone (digits only, so "0300-123" or "0300123"
//  *   both work) and customer id. Every typed word has to match.
//  * - Duplicate records (same `_id`) are removed and the list is sorted by name.
//  */
// @Component({
//   selector: 'app-customer-select',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   providers: [
//     {
//       provide: NG_VALUE_ACCESSOR,
//       useExisting: forwardRef(() => CustomerSelectComponent),
//       multi: true,
//     },
//   ],
//   styles: [
//     `
//       :host {
//         display: block;
//         position: relative;
//         width: 260px;
//         min-width: 200px;
//         max-width: 100%;
//       }
//       :host(.cs-block) {
//         width: 100%;
//       }
//       .cs-input {
//         width: 100%;
//         min-width: 0;
//         min-height: 38px;
//         box-sizing: border-box;
//         padding: 8px 30px 8px 12px;
//         border: 1.5px solid var(--line);
//         border-radius: var(--radius);
//         background: var(--white);
//         color: var(--ink);
//         outline: none;
//         font-size: 13px;
//         text-overflow: ellipsis;
//         transition: border-color 0.15s;
//       }
//       /* inside a form field it matches the other form inputs exactly */
//       :host-context(.field) .cs-input {
//         min-height: 0;
//         padding: 10px 30px 10px 12px;
//         font-size: inherit;
//       }
//       :host-context(.field) .cs-input.open,
//       :host-context(.field) .cs-input:focus {
//         box-shadow: 0 0 0 3px rgba(193, 131, 43, 0.15);
//       }
//       .cs-input:focus,
//       .cs-input.open {
//         border-color: var(--amber);
//       }
//       .cs-input:disabled {
//         background: var(--paper-2);
//         color: var(--ink-soft);
//         cursor: not-allowed;
//       }
//       .cs-caret {
//         position: absolute;
//         right: 11px;
//         top: 50%;
//         transform: translateY(-50%);
//         pointer-events: none;
//         font-size: 10px;
//         color: var(--ink-faint, #888);
//       }
//       .cs-list {
//         position: fixed;
//         z-index: 1000;
//         max-height: 280px;
//         overflow-y: auto;
//         background: var(--white, #fff);
//         border: 1.5px solid var(--line);
//         border-radius: var(--radius);
//         box-shadow: 0 10px 28px rgba(0, 0, 0, 0.16);
//       }
//       .cs-opt {
//         padding: 8px 12px;
//         cursor: pointer;
//         border-bottom: 1px solid var(--line-soft, #eee);
//         font-size: 13px;
//         line-height: 1.3;
//       }
//       .cs-opt:last-child {
//         border-bottom: none;
//       }
//       .cs-opt.active,
//       .cs-opt:hover {
//         background: var(--paper-2, #f4f1ea);
//       }
//       .cs-opt.selected .cs-name {
//         font-weight: 700;
//       }
//       .cs-opt.clear {
//         color: var(--ink-soft);
//         font-style: italic;
//       }
//       .cs-sub {
//         font-size: 11.5px;
//         color: var(--ink-faint, #777);
//         margin-top: 1px;
//       }
//       .cs-msg {
//         padding: 10px 12px;
//         font-size: 12.5px;
//         color: var(--ink-faint, #777);
//       }
//       .cs-msg button {
//         margin-left: 6px;
//         background: none;
//         border: none;
//         color: var(--amber-deep, #8f5f1b);
//         font-weight: 600;
//         text-decoration: underline;
//         cursor: pointer;
//       }
//       @media (max-width: 640px) {
//         :host {
//           width: 100%;
//         }
//       }
//     `,
//   ],
//   template: `
//     <input
//       #box
//       class="cs-input"
//       [class.open]="open"
//       type="text"
//       autocomplete="off"
//       role="combobox"
//       aria-haspopup="listbox"
//       [attr.aria-expanded]="open"
//       [placeholder]="loading ? 'Loading customers…' : placeholder"
//       [disabled]="isDisabled"
//       [ngModel]="open ? query : selectedLabel()"
//       (ngModelChange)="onType($event)"
//       (focus)="openList()"
//       (click)="openList()"
//       (keydown)="onKey($event)"
//     />
//     <i class="fa-solid fa-chevron-down cs-caret"></i>

//     <div
//       *ngIf="open"
//       class="cs-list"
//       role="listbox"
//       [style.top.px]="pos.top"
//       [style.left.px]="pos.left"
//       [style.width.px]="pos.width"
//       (mousedown)="$event.preventDefault()"
//     >
//       <div class="cs-msg" *ngIf="loading">Loading customers…</div>
//       <div class="cs-msg" *ngIf="!loading && loadError">
//         Could not load customers.
//         <button type="button" (click)="reload()">Retry</button>
//       </div>

//       <div
//         class="cs-opt clear"
//         role="option"
//         *ngIf="emptyLabel && !query.trim()"
//         [class.active]="activeIndex === -1"
//         [class.selected]="!value"
//         (mouseenter)="activeIndex = -1"
//         (click)="choose(null)"
//       >
//         {{ emptyLabel }}
//       </div>

//       <div class="cs-msg" *ngIf="!loading && !loadError && !results.length">
//         {{
//           query.trim()
//             ? 'No customer matches “' + query.trim() + '”.'
//             : 'No customers yet — add one first.'
//         }}
//       </div>

//       <div
//         class="cs-opt"
//         role="option"
//         *ngFor="let c of results; let i = index; trackBy: trackById"
//         [class.active]="i === activeIndex"
//         [class.selected]="c._id === value"
//         (mouseenter)="activeIndex = i"
//         (click)="choose(c)"
//       >
//         <div class="cs-name">{{ c.fullName }}</div>
//         <div class="cs-sub">
//           {{ c.city }}<span *ngIf="c.phone"> · {{ c.phone }}</span>
//         </div>
//       </div>

//       <div class="cs-msg" *ngIf="truncated">
//         Showing the first {{ maxRows }} matches — keep typing to narrow the
//         list.
//       </div>
//     </div>
//   `,
// })
// export class CustomerSelectComponent
//   implements OnInit, OnDestroy, ControlValueAccessor
// {
//   @Input() placeholder = ' Search / select customer ';
//   /**
//    * When set, the list starts with this row (e.g. "All Customers") that clears
//    * the selection (value ''), and the closed box shows it while nothing is chosen.
//    */
//   @Input() emptyLabel = '';
//   /** Stretch to the full width of the parent (use inside forms / modals). */
//   @Input() set block(v: boolean | string) {
//     this.isBlock = v === '' || v === true || v === 'true';
//   }
//   /** Also emits the whole customer record (null when cleared). */
//   @Output() customerSelected = new EventEmitter<Customer | null>();

//   @HostBinding('class.cs-block') isBlock = false;
//   @ViewChild('box') box?: ElementRef<HTMLInputElement>;

//   customers: Customer[] = [];
//   results: Customer[] = [];
//   value = '';
//   query = '';
//   open = false;
//   loading = false;
//   loadError = false;
//   isDisabled = false;
//   truncated = false;
//   activeIndex = 0;
//   maxRows = MAX_ROWS;
//   pos = { top: 0, left: 0, width: 260 };

//   private sub?: Subscription;
//   private onChange: (v: string) => void = () => {};
//   private onTouched: () => void = () => {};
//   private scrollHandler = () => {
//     if (this.open) this.place();
//   };

//   constructor(
//     private host: ElementRef<HTMLElement>,
//     private customerService: CustomerService,
//   ) {}

//   ngOnInit(): void {
//     this.load(false);
//   }

//   ngOnDestroy(): void {
//     window.removeEventListener('scroll', this.scrollHandler, true);
//     this.sub?.unsubscribe();
//   }

//   /* ------------------------- data ------------------------- */

//   private load(force: boolean): void {
//     this.loading = true;
//     this.loadError = false;
//     this.sub?.unsubscribe();
//     this.sub = this.customerService.all(force).subscribe({
//       next: (res) => {
//         this.customers = this.normalise(res?.data || []);
//         this.loading = false;
//         if (this.open) this.refilter();
//       },
//       error: () => {
//         this.loading = false;
//         this.loadError = true;
//       },
//     });
//   }

//   reload(): void {
//     this.load(true);
//   }

//   /** Removes duplicate records (same _id) and sorts by name, then city. */
//   private normalise(list: Customer[]): Customer[] {
//     const seen = new Set<string>();
//     const out: Customer[] = [];
//     for (const c of list) {
//       if (!c || !c._id || seen.has(c._id)) continue;
//       seen.add(c._id);
//       out.push(c);
//     }
//     return out.sort(
//       (a, b) =>
//         (a.fullName || '').localeCompare(b.fullName || '', undefined, {
//           sensitivity: 'base',
//         }) || (a.city || '').localeCompare(b.city || ''),
//     );
//   }

//   trackById(_i: number, c: Customer): string {
//     return c._id;
//   }

//   /* ------------------- ControlValueAccessor ------------------- */

//   writeValue(v: string | null): void {
//     this.value = v || '';
//   }
//   registerOnChange(fn: (v: string) => void): void {
//     this.onChange = fn;
//   }
//   registerOnTouched(fn: () => void): void {
//     this.onTouched = fn;
//   }
//   setDisabledState(disabled: boolean): void {
//     this.isDisabled = disabled;
//     if (disabled) this.close();
//   }

//   /* ------------------------- display ------------------------- */

//   selectedLabel(): string {
//     if (!this.value) return this.emptyLabel || '';
//     const c = this.customers.find((x) => x._id === this.value);
//     if (!c) return '';
//     return c.city ? `${c.fullName} — ${c.city}` : c.fullName;
//   }

//   /* ------------------------- search ------------------------- */

//   private refilter(): void {
//     const terms = this.query.toLowerCase().split(/\s+/).filter(Boolean);
//     let list = this.customers;
//     if (terms.length) {
//       const scored: { c: Customer; score: number }[] = [];
//       for (const c of this.customers) {
//         const name = (c.fullName || '').toLowerCase();
//         const hay = [name, c.city, c.phone, c.displayId]
//           .join(' ')
//           .toLowerCase();
//         const digits = (c.phone || '').replace(/\D/g, '');
//         const ok = terms.every((t) => {
//           if (hay.includes(t)) return true;
//           const td = t.replace(/\D/g, '');
//           return td.length >= 3 && digits.includes(td);
//         });
//         if (!ok) continue;
//         // Names that start with the first typed word come first.
//         scored.push({ c, score: name.startsWith(terms[0]) ? 0 : 1 });
//       }
//       scored.sort((a, b) => a.score - b.score);
//       list = scored.map((s) => s.c);
//     }
//     this.truncated = list.length > MAX_ROWS;
//     this.results = this.truncated ? list.slice(0, MAX_ROWS) : list;
//   }

//   onType(text: string): void {
//     if (!this.open) return;
//     this.query = text ?? '';
//     this.refilter();
//     this.activeIndex = this.results.length ? 0 : -1;
//   }

//   /* ------------------------- open / close ------------------------- */

//   openList(): void {
//     if (this.isDisabled || this.open) return;
//     this.open = true;
//     this.query = '';
//     this.refilter();
//     const idx = this.results.findIndex((c) => c._id === this.value);
//     this.activeIndex = idx >= 0 ? idx : this.emptyLabel && !this.value ? -1 : 0;
//     this.place();
//     window.addEventListener('scroll', this.scrollHandler, true);
//     // Select the box text so typing replaces it straight away.
//     setTimeout(() => this.box?.nativeElement.select());
//     // A stale/failed list is refreshed when the user opens the dropdown.
//     if (this.loadError) this.load(true);
//   }

//   close(): void {
//     if (this.open) this.onTouched();
//     window.removeEventListener('scroll', this.scrollHandler, true);
//     this.open = false;
//   }

//   choose(c: Customer | null): void {
//     const next = c ? c._id : '';
//     this.close();
//     if (next !== this.value) {
//       this.value = next;
//       this.onChange(next);
//       this.customerSelected.emit(c);
//     }
//   }

//   onKey(e: KeyboardEvent): void {
//     if (this.isDisabled) return;
//     if (!this.open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
//       this.openList();
//       e.preventDefault();
//       return;
//     }
//     if (!this.open) return;
//     const min = this.emptyLabel && !this.query.trim() ? -1 : 0;
//     if (e.key === 'ArrowDown') {
//       this.activeIndex = Math.min(
//         this.activeIndex + 1,
//         this.results.length - 1,
//       );
//       this.scrollActiveIntoView();
//       e.preventDefault();
//     } else if (e.key === 'ArrowUp') {
//       this.activeIndex = Math.max(this.activeIndex - 1, min);
//       this.scrollActiveIntoView();
//       e.preventDefault();
//     } else if (e.key === 'Enter') {
//       if (this.activeIndex === -1 && min === -1) this.choose(null);
//       else {
//         const c = this.results[this.activeIndex];
//         if (c) this.choose(c);
//       }
//       e.preventDefault();
//     } else if (e.key === 'Escape' || e.key === 'Tab') {
//       this.close();
//     }
//   }

//   private scrollActiveIntoView(): void {
//     setTimeout(() => {
//       const el = this.host.nativeElement.querySelector(
//         '.cs-opt.active',
//       ) as HTMLElement | null;
//       el?.scrollIntoView({ block: 'nearest' });
//     });
//   }

//   /** Positions the (fixed) list under the box so scroll containers / modals can't clip it. */
//   private place(): void {
//     const r = this.host.nativeElement.getBoundingClientRect();
//     const width = Math.max(r.width, 260);
//     const left = Math.min(r.left, Math.max(8, window.innerWidth - width - 8));
//     const below = window.innerHeight - r.bottom;
//     const top =
//       below < 220 && r.top > below ? Math.max(8, r.top - 284) : r.bottom + 2;
//     this.pos = { top, left, width };
//   }

//   @HostListener('document:mousedown', ['$event'])
//   onDocClick(e: MouseEvent): void {
//     if (this.open && !this.host.nativeElement.contains(e.target as Node)) {
//       this.close();
//     }
//   }

//   @HostListener('window:resize')
//   onViewportChange(): void {
//     if (this.open) this.place();
//   }
// }
import {
  Component,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  NG_VALUE_ACCESSOR,
  ControlValueAccessor,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { Customer } from '../../models';
import { CustomerService } from '../../services/customer.service';

/** The list renders at most this many rows; typing narrows it further. */
const MAX_ROWS = 200;

/**
 * Searchable customer dropdown used everywhere a customer has to be picked.
 *
 * - Drop-in replacement for `<select [(ngModel)]="customerId">`: it works with
 *   ngModel / ngModelChange and its value is the customer's `_id` ('' = none).
 * - The customer list comes from the shared, cached `CustomerService.all()`,
 *   so opening the dropdown never fires a request of its own and searching is
 *   instant (it filters the already-loaded list in the browser).
 * - Search matches name, city, phone (digits only, so "0300-123" or "0300123"
 *   both work) and customer id. Every typed word has to match.
 * - Duplicate records (same `_id`) are removed and the list is sorted by name.
 *
 * POSITIONING FIX: the suggestion list is moved to <body> while it is open.
 * Inside a modal, `position: fixed` is measured from the modal (not from the
 * screen) whenever the modal has a transform / animation, which pushed the
 * list to the bottom-right corner and made the modal show a horizontal
 * scrollbar. Rendering it on <body> makes it always open right under the box,
 * never clipped and never changing the modal's size.
 */
@Component({
  selector: 'app-customer-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomerSelectComponent),
      multi: true,
    },
  ],
  styles: [
    `
      :host {
        display: block;
        position: relative;
        width: 260px;
        min-width: 200px;
        max-width: 100%;
      }
      :host(.cs-block) {
        width: 100%;
      }
      .cs-input {
        width: 100%;
        min-width: 0;
        min-height: 38px;
        box-sizing: border-box;
        padding: 8px 30px 8px 12px;
        border: 1.5px solid var(--line);
        border-radius: var(--radius);
        background: var(--white);
        color: var(--ink);
        outline: none;
        font-size: 13px;
        text-overflow: ellipsis;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .cs-input:hover:not(:disabled) {
        border-color: var(--blue-mid);
      }
      /* inside a form field it matches the other form inputs exactly */
      :host-context(.field) .cs-input {
        min-height: 0;
        padding: 10px 30px 10px 12px;
        font-size: inherit;
      }
      .cs-input:focus,
      .cs-input.open {
        border-color: var(--blue);
        box-shadow: 0 0 0 3px var(--blue-soft);
      }
      .cs-input:disabled {
        background: var(--paper-2);
        color: var(--ink-soft);
        cursor: not-allowed;
      }
      .cs-caret {
        position: absolute;
        right: 11px;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        font-size: 10px;
        color: var(--ink-faint);
      }
      /* The list lives on <body> while open (see class comment). */
      .cs-list {
        position: fixed;
        z-index: 2000;
        max-height: 280px;
        overflow-y: auto;
        box-sizing: border-box;
        background: var(--white);
        border: 1.5px solid var(--blue);
        border-radius: var(--radius);
        box-shadow: 0 10px 28px rgba(23, 59, 120, 0.18);
        font-family: var(--font-body);
        color: var(--ink);
      }
      .cs-opt {
        padding: 8px 12px;
        cursor: pointer;
        border-bottom: 1px solid var(--line-soft);
        font-size: 13px;
        line-height: 1.3;
      }
      .cs-opt:last-child {
        border-bottom: none;
      }
      .cs-opt.active,
      .cs-opt:hover {
        background: var(--blue-soft);
      }
      .cs-opt.selected .cs-name {
        font-weight: 700;
        color: var(--blue-dark);
      }
      .cs-opt.clear {
        color: var(--ink-soft);
        font-style: italic;
      }
      .cs-sub {
        font-size: 11.5px;
        color: var(--ink-faint);
        margin-top: 1px;
      }
      .cs-msg {
        padding: 10px 12px;
        font-size: 12.5px;
        color: var(--ink-faint);
      }
      .cs-msg button {
        margin-left: 6px;
        background: none;
        border: none;
        color: var(--blue);
        font-weight: 600;
        text-decoration: underline;
        cursor: pointer;
      }
      @media (max-width: 640px) {
        :host {
          width: 100%;
        }
      }
    `,
  ],
  template: `
    <input
      #box
      class="cs-input"
      [class.open]="open"
      type="text"
      autocomplete="off"
      role="combobox"
      aria-haspopup="listbox"
      [attr.aria-expanded]="open"
      [placeholder]="loading ? 'Loading customers…' : placeholder"
      [disabled]="isDisabled"
      [ngModel]="open ? query : selectedLabel()"
      (ngModelChange)="onType($event)"
      (focus)="openList()"
      (click)="openList()"
      (keydown)="onKey($event)"
    />
    <i class="fa-solid fa-chevron-down cs-caret"></i>

    <div
      *ngIf="open"
      #list
      class="cs-list"
      role="listbox"
      [style.top.px]="pos.top"
      [style.left.px]="pos.left"
      [style.width.px]="pos.width"
      (mousedown)="$event.preventDefault()"
    >
      <div class="cs-msg" *ngIf="loading">Loading customers…</div>
      <div class="cs-msg" *ngIf="!loading && loadError">
        Could not load customers.
        <button type="button" (click)="reload()">Retry</button>
      </div>

      <div
        class="cs-opt clear"
        role="option"
        *ngIf="emptyLabel && !query.trim()"
        [class.active]="activeIndex === -1"
        [class.selected]="!value"
        (mouseenter)="activeIndex = -1"
        (click)="choose(null)"
      >
        {{ emptyLabel }}
      </div>

      <div class="cs-msg" *ngIf="!loading && !loadError && !results.length">
        {{
          query.trim()
            ? 'No customer matches “' + query.trim() + '”.'
            : 'No customers yet — add one first.'
        }}
      </div>

      <div
        class="cs-opt"
        role="option"
        *ngFor="let c of results; let i = index; trackBy: trackById"
        [class.active]="i === activeIndex"
        [class.selected]="c._id === value"
        (mouseenter)="activeIndex = i"
        (click)="choose(c)"
      >
        <div class="cs-name">{{ c.fullName }}</div>
        <div class="cs-sub">
          {{ c.city }}<span *ngIf="c.phone"> · {{ c.phone }}</span>
        </div>
      </div>

      <div class="cs-msg" *ngIf="truncated">
        Showing the first {{ maxRows }} matches — keep typing to narrow the
        list.
      </div>
    </div>
  `,
})
export class CustomerSelectComponent
  implements OnInit, OnDestroy, ControlValueAccessor
{
  @Input() placeholder = ' Search / select customer ';
  /**
   * When set, the list starts with this row (e.g. "All Customers") that clears
   * the selection (value ''), and the closed box shows it while nothing is chosen.
   */
  @Input() emptyLabel = '';
  /** Stretch to the full width of the parent (use inside forms / modals). */
  @Input() set block(v: boolean | string) {
    this.isBlock = v === '' || v === true || v === 'true';
  }
  /** Also emits the whole customer record (null when cleared). */
  @Output() customerSelected = new EventEmitter<Customer | null>();

  @HostBinding('class.cs-block') isBlock = false;
  @ViewChild('box') box?: ElementRef<HTMLInputElement>;

  /**
   * The suggestion list. As soon as it is created it is moved to <body>, so
   * no modal / scroll container / transform can clip or mis-position it.
   */
  @ViewChild('list') set listRef(ref: ElementRef<HTMLElement> | undefined) {
    this.listEl = ref?.nativeElement;
    if (this.listEl && this.listEl.parentNode !== document.body) {
      document.body.appendChild(this.listEl);
    }
  }
  private listEl?: HTMLElement;

  customers: Customer[] = [];
  results: Customer[] = [];
  value = '';
  query = '';
  open = false;
  loading = false;
  loadError = false;
  isDisabled = false;
  truncated = false;
  activeIndex = 0;
  maxRows = MAX_ROWS;
  pos = { top: 0, left: 0, width: 260 };

  private sub?: Subscription;
  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};
  private scrollHandler = (e: Event) => {
    // Scrolling inside the suggestion list itself must not re-position it.
    if (
      this.listEl &&
      e.target instanceof Node &&
      this.listEl.contains(e.target)
    )
      return;
    if (this.open) this.place();
  };

  constructor(
    private host: ElementRef<HTMLElement>,
    private customerService: CustomerService,
  ) {}

  ngOnInit(): void {
    this.load(false);
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.scrollHandler, true);
    this.sub?.unsubscribe();
    // The list was moved to <body>, so Angular won't remove it with the host.
    this.listEl?.remove();
    this.listEl = undefined;
  }

  /* ------------------------- data ------------------------- */

  private load(force: boolean): void {
    this.loading = true;
    this.loadError = false;
    this.sub?.unsubscribe();
    this.sub = this.customerService.all(force).subscribe({
      next: (res) => {
        this.customers = this.normalise(res?.data || []);
        this.loading = false;
        if (this.open) this.refilter();
      },
      error: () => {
        this.loading = false;
        this.loadError = true;
      },
    });
  }

  reload(): void {
    this.load(true);
  }

  /** Removes duplicate records (same _id) and sorts by name, then city. */
  private normalise(list: Customer[]): Customer[] {
    const seen = new Set<string>();
    const out: Customer[] = [];
    for (const c of list) {
      if (!c || !c._id || seen.has(c._id)) continue;
      seen.add(c._id);
      out.push(c);
    }
    return out.sort(
      (a, b) =>
        (a.fullName || '').localeCompare(b.fullName || '', undefined, {
          sensitivity: 'base',
        }) || (a.city || '').localeCompare(b.city || ''),
    );
  }

  trackById(_i: number, c: Customer): string {
    return c._id;
  }

  /* ------------------- ControlValueAccessor ------------------- */

  writeValue(v: string | null): void {
    this.value = v || '';
  }
  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(disabled: boolean): void {
    this.isDisabled = disabled;
    if (disabled) this.close();
  }

  /* ------------------------- display ------------------------- */

  selectedLabel(): string {
    if (!this.value) return this.emptyLabel || '';
    const c = this.customers.find((x) => x._id === this.value);
    if (!c) return '';
    return c.city ? `${c.fullName} — ${c.city}` : c.fullName;
  }

  /* ------------------------- search ------------------------- */

  private refilter(): void {
    const terms = this.query.toLowerCase().split(/\s+/).filter(Boolean);
    let list = this.customers;
    if (terms.length) {
      const scored: { c: Customer; score: number }[] = [];
      for (const c of this.customers) {
        const name = (c.fullName || '').toLowerCase();
        const hay = [name, c.city, c.phone, c.displayId]
          .join(' ')
          .toLowerCase();
        const digits = (c.phone || '').replace(/\D/g, '');
        const ok = terms.every((t) => {
          if (hay.includes(t)) return true;
          const td = t.replace(/\D/g, '');
          return td.length >= 3 && digits.includes(td);
        });
        if (!ok) continue;
        // Names that start with the first typed word come first.
        scored.push({ c, score: name.startsWith(terms[0]) ? 0 : 1 });
      }
      scored.sort((a, b) => a.score - b.score);
      list = scored.map((s) => s.c);
    }
    this.truncated = list.length > MAX_ROWS;
    this.results = this.truncated ? list.slice(0, MAX_ROWS) : list;
  }

  onType(text: string): void {
    if (!this.open) return;
    this.query = text ?? '';
    this.refilter();
    this.activeIndex = this.results.length ? 0 : -1;
  }

  /* ------------------------- open / close ------------------------- */

  openList(): void {
    if (this.isDisabled || this.open) return;
    this.open = true;
    this.query = '';
    this.refilter();
    const idx = this.results.findIndex((c) => c._id === this.value);
    this.activeIndex = idx >= 0 ? idx : this.emptyLabel && !this.value ? -1 : 0;
    this.place();
    window.addEventListener('scroll', this.scrollHandler, true);
    // Select the box text so typing replaces it straight away.
    setTimeout(() => this.box?.nativeElement.select());
    // A stale/failed list is refreshed when the user opens the dropdown.
    if (this.loadError) this.load(true);
  }

  close(): void {
    if (this.open) this.onTouched();
    window.removeEventListener('scroll', this.scrollHandler, true);
    this.open = false;
  }

  choose(c: Customer | null): void {
    const next = c ? c._id : '';
    this.close();
    if (next !== this.value) {
      this.value = next;
      this.onChange(next);
      this.customerSelected.emit(c);
    }
  }

  onKey(e: KeyboardEvent): void {
    if (this.isDisabled) return;
    if (!this.open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      this.openList();
      e.preventDefault();
      return;
    }
    if (!this.open) return;
    const min = this.emptyLabel && !this.query.trim() ? -1 : 0;
    if (e.key === 'ArrowDown') {
      this.activeIndex = Math.min(
        this.activeIndex + 1,
        this.results.length - 1,
      );
      this.scrollActiveIntoView();
      e.preventDefault();
    } else if (e.key === 'ArrowUp') {
      this.activeIndex = Math.max(this.activeIndex - 1, min);
      this.scrollActiveIntoView();
      e.preventDefault();
    } else if (e.key === 'Enter') {
      if (this.activeIndex === -1 && min === -1) this.choose(null);
      else {
        const c = this.results[this.activeIndex];
        if (c) this.choose(c);
      }
      e.preventDefault();
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      this.close();
    }
  }

  private scrollActiveIntoView(): void {
    setTimeout(() => {
      const el = this.listEl?.querySelector(
        '.cs-opt.active',
      ) as HTMLElement | null;
      el?.scrollIntoView({ block: 'nearest' });
    });
  }

  /**
   * Positions the (fixed) list right under the box. Because the list sits on
   * <body>, these viewport coordinates are always correct, also inside modals.
   */
  private place(): void {
    const r = this.host.nativeElement.getBoundingClientRect();
    const width = Math.max(r.width, 260);
    const left = Math.min(r.left, Math.max(8, window.innerWidth - width - 8));
    const below = window.innerHeight - r.bottom;
    const top =
      below < 220 && r.top > below ? Math.max(8, r.top - 284) : r.bottom + 2;
    this.pos = { top, left, width };
  }

  @HostListener('document:mousedown', ['$event'])
  onDocClick(e: MouseEvent): void {
    if (!this.open) return;
    const t = e.target as Node;
    // The list is outside the host element now, so it has to be checked too.
    if (this.host.nativeElement.contains(t)) return;
    if (this.listEl && this.listEl.contains(t)) return;
    this.close();
  }

  @HostListener('window:resize')
  onViewportChange(): void {
    if (this.open) this.place();
  }
}
