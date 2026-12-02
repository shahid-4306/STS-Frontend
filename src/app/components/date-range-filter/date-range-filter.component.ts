import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  DateRange,
  RangePreset,
  describeRange,
  presetRange,
} from '../../shared/date-range.util';

/**
 * Period selector + From Date / To Date for the reports.
 * Picking Daily / Weekly / Monthly / Yearly / All Time fills the two date
 * fields with the real dates it stands for; changing a date switches to a
 * custom range. A range is only emitted when it is valid (From is not after To).
 */
@Component({
  selector: 'app-date-range-filter',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [
    `
      :host {
        display: block;
        margin-bottom: 14px;
      }
      .drf {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 12px 18px;
        padding: 12px 14px;
        background: var(--white);
        border: 1.5px solid var(--line);
        border-radius: var(--radius);
        box-shadow: var(--shadow);
      }
      .seg {
        display: inline-flex;
        flex-wrap: wrap;
        gap: 4px;
        padding: 3px;
        background: var(--paper-2, #f4f1ea);
        border-radius: 8px;
      }
      .seg button {
        border: none;
        background: transparent;
        padding: 7px 14px;
        border-radius: 6px;
        font-size: 12.5px;
        font-weight: 600;
        color: var(--ink-soft);
        cursor: pointer;
        white-space: nowrap;
        transition:
          background 0.15s,
          color 0.15s;
      }
      .seg button:hover {
        background: rgba(0, 0, 0, 0.05);
      }
      .seg button.active {
        background: var(--navy);
        color: var(--paper);
      }
      .dates {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
      }
      .dates label {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.4px;
        text-transform: uppercase;
        color: var(--ink-faint);
      }
      .dates input {
        min-height: 38px;
        box-sizing: border-box;
        padding: 7px 10px;
        border: 1.5px solid var(--line);
        border-radius: var(--radius);
        background: var(--white);
        font-size: 13px;
        color: var(--ink);
        min-width: 150px;
        outline: none;
      }
      .dates input:focus {
        border-color: var(--amber);
      }
      .dates input.bad {
        border-color: var(--rust);
      }
      .info {
        flex: 1 1 220px;
        min-width: 0;
        align-self: center;
        font-size: 12.5px;
        color: var(--ink-soft);
      }
      .info strong {
        color: var(--ink);
      }
      .info .err {
        color: var(--rust);
        font-weight: 600;
      }
      @media (max-width: 640px) {
        .drf {
          padding: 10px;
        }
        .seg {
          width: 100%;
        }
        .seg button {
          flex: 1 1 30%;
          padding: 8px 6px;
        }
        .dates {
          width: 100%;
        }
        .dates label {
          flex: 1 1 140px;
        }
        .dates input {
          width: 100%;
          min-width: 0;
        }
      }
    `,
  ],
  template: `
    <div class="drf">
      <div class="seg" role="group" aria-label="Period">
        <button
          type="button"
          *ngFor="let p of presets"
          [class.active]="range.preset === p.key"
          (click)="choose(p.key)"
        >
          {{ p.label }}
        </button>
      </div>

      <div class="dates">
        <label>
          From Date
          <input
            type="date"
            [class.bad]="invalid"
            [ngModel]="range.from"
            [max]="range.to || null"
            (ngModelChange)="onDate('from', $event)"
          />
        </label>
        <label>
          To Date
          <input
            type="date"
            [class.bad]="invalid"
            [ngModel]="range.to"
            [min]="range.from || null"
            (ngModelChange)="onDate('to', $event)"
          />
        </label>
      </div>

      <div class="info">
        <span class="err" *ngIf="invalid"
          >From date cannot be after To date.</span
        >
        <span *ngIf="!invalid"
          >Showing: <strong>{{ summary }}</strong></span
        >
      </div>
    </div>
  `,
})
export class DateRangeFilterComponent {
  @Input() range: DateRange = presetRange('monthly');
  @Output() rangeChange = new EventEmitter<DateRange>();

  presets: { key: RangePreset; label: string }[] = [
    { key: 'daily', label: 'Daily' },
    { key: 'weekly', label: 'Weekly' },
    { key: 'monthly', label: 'Monthly' },
    { key: 'yearly', label: 'Yearly' },
    { key: 'all', label: 'All Time' },
  ];

  invalid = false;

  get summary(): string {
    return describeRange(this.range);
  }

  choose(preset: RangePreset): void {
    this.invalid = false;
    this.range = presetRange(preset);
    this.rangeChange.emit(this.range);
  }

  onDate(which: 'from' | 'to', value: string | null): void {
    const next: DateRange = {
      ...this.range,
      preset: 'custom',
      [which]: value || '',
    };
    this.range = next;
    this.invalid = !!(next.from && next.to && next.from > next.to);
    if (this.invalid) return;
    // clearing both dates is the same as "All Time"
    if (!next.from && !next.to) next.preset = 'all';
    this.rangeChange.emit(next);
  }
}
