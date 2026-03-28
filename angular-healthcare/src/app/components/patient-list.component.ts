import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [NgFor],
  template: `
    <div class="patient-list">
      <h3 class="patient-list__title">Recent Patients</h3>
      <div class="patient-list__items">
        <div class="patient-item" *ngFor="let p of patients">
          <div class="patient-item__avatar" [style.background]="p.color">{{ p.name[0] }}</div>
          <div class="patient-item__info">
            <span class="patient-item__name">{{ p.name }}</span>
            <span class="patient-item__condition">{{ p.condition }}</span>
          </div>
          <span class="patient-item__age">{{ p.age }} yrs</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .patient-list {
      background: #fff; border-radius: 16px; padding: 24px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
    }
    .patient-list__title { font-size: 1.1rem; font-weight: 700; color: #0f172a; margin: 0 0 20px; }
    .patient-list__items { display: flex; flex-direction: column; gap: 12px; }
    .patient-item { display: flex; align-items: center; gap: 12px; padding: 12px; border-radius: 12px; transition: background 0.2s; }
    .patient-item:hover { background: #f8fafc; }
    .patient-item__avatar {
      width: 42px; height: 42px; border-radius: 12px;
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-weight: 700; font-size: 1rem; flex-shrink: 0;
    }
    .patient-item__info { flex: 1; display: flex; flex-direction: column; }
    .patient-item__name { font-weight: 600; color: #0f172a; font-size: 0.9rem; }
    .patient-item__condition { color: #94a3b8; font-size: 0.8rem; }
    .patient-item__age { color: #64748b; font-size: 0.85rem; font-weight: 500; }
  `]
})
export class PatientListComponent {
  @Input() patients: any[] = [];
}
