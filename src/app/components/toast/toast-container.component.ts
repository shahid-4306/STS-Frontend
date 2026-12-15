// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { ToastService } from '../../services/toast.service';

// @Component({
//   selector: 'app-toast-container',
//   standalone: true,
//   imports: [CommonModule],
//   template: `
//     <div id="toastRoot">
//       <div class="toast" [ngClass]="t.type" *ngFor="let t of toast.toasts()">
//         {{ t.text }}
//       </div>
//     </div>
//   `,
// })
// export class ToastContainerComponent {
//   constructor(public toast: ToastService) {}
// }
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../services/toast.service';

/**
 * Toast notifications, stacked at the top-right of the screen.
 *
 * Colour scheme: STS logo blue for success / info, logo orange for errors and
 * warnings. Each toast uses a single accent colour (no gradients, no
 * mixed-colour parts). Change the --ts-* variables on :host to match the exact
 * logo colours.
 */
@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  styles: [
    `
      :host {
        --ts-blue: #1f4e9c;
        --ts-orange: #f28c1b;
        --ts-orange-ink: #b8600a;
        --ts-text: #1b2433;
        --ts-line: #e3e7ee;
      }

      @keyframes tsIn {
        from {
          opacity: 0;
          transform: translateX(24px);
        }
        to {
          opacity: 1;
          transform: none;
        }
      }

      #toastRoot {
        position: fixed;
        top: 78px;
        right: 20px;
        z-index: 2000;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 10px;
        width: 380px;
        max-width: calc(100vw - 24px);
        pointer-events: none;
      }

      .toast {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        width: 100%;
        padding: 12px 16px;
        font-size: 13.5px;
        font-weight: 500;
        line-height: 1.4;
        color: var(--ts-text);
        background: #fff;
        border: 1px solid var(--ts-line);
        border-left: 4px solid var(--ts-blue);
        border-radius: 10px;
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.18);
        pointer-events: auto;
        animation: tsIn 0.28s ease both;
      }
      .toast .ic {
        flex: 0 0 auto;
        margin-top: 1px;
        font-size: 16px;
        color: var(--ts-blue);
      }
      .toast .txt {
        flex: 1 1 auto;
        min-width: 0;
        overflow-wrap: anywhere;
      }

      .toast.error,
      .toast.warning {
        border-left-color: var(--ts-orange);
      }
      .toast.error .ic,
      .toast.warning .ic {
        color: var(--ts-orange-ink);
      }

      @media (max-width: 640px) {
        #toastRoot {
          top: 66px;
          right: 12px;
          left: 12px;
          width: auto;
          max-width: none;
          align-items: stretch;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .toast {
          animation: none;
        }
      }
    `,
  ],
  template: `
    <div id="toastRoot" aria-live="polite">
      <div class="toast" [ngClass]="t.type" *ngFor="let t of toast.toasts()">
        <i class="ic fa-solid" [ngClass]="icon(t.type)"></i>
        <span class="txt">{{ t.text }}</span>
      </div>
    </div>
  `,
})
export class ToastContainerComponent {
  constructor(public toast: ToastService) {}

  /** Font Awesome icon for each toast type (unknown types fall back to info). */
  icon(type: string | undefined): string {
    switch (type) {
      case 'success':
        return 'fa-circle-check';
      case 'error':
        return 'fa-circle-exclamation';
      case 'warning':
        return 'fa-triangle-exclamation';
      default:
        return 'fa-circle-info';
    }
  }
}
