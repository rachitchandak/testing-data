import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  template: `
    <div class="stat-card" [style.--accent]="color">
      <div class="stat-card__icon">{{ icon }}</div>
      <div class="stat-card__info">
        <span class="stat-card__label">{{ label }}</span>
        <h3 class="stat-card__value">{{ value }}</h3>
        <span class="stat-card__change" [class.positive]="changePositive">
          {{ changePositive ? '↑' : '↓' }} {{ change }}
        </span>
      </div>
    </div>
  `,
  styles: [`
    .stat-card {
      background: #fff;
      border-radius: 16px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
      border-left: 4px solid var(--accent, #6366f1);
      transition: transform 0.2s;
    }
    .stat-card:hover { transform: translateY(-2px); }
    .stat-card__icon {
      width: 56px; height: 56px;
      background: color-mix(in srgb, var(--accent, #6366f1) 12%, transparent);
      border-radius: 14px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.5rem;
    }
    .stat-card__label { color: #94a3b8; font-size: 0.85rem; display: block; margin-bottom: 4px; }
    .stat-card__value { margin: 0; font-size: 1.6rem; font-weight: 700; color: #0f172a; }
    .stat-card__change { font-size: 0.8rem; font-weight: 600; }
    .positive { color: #22c55e; }
    .stat-card__change:not(.positive) { color: #ef4444; }
  `]
})
export class StatCardComponent {
  @Input() icon = '';
  @Input() label = '';
  @Input() value = '';
  @Input() change = '';
  @Input() changePositive = true;
  @Input() color = '#6366f1';
}
