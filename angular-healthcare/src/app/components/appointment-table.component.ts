import { Component, Input } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-appointment-table',
  standalone: true,
  imports: [NgFor],
  template: `
    <div class="appt-table">
      <div class="appt-table__header">
        <h3 class="appt-table__title">Upcoming Appointments</h3>
        <button class="appt-table__add">+ New Appointment</button>
      </div>
      <table class="appt-table__table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Department</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let appt of appointments">
            <td>
              <div class="appt-patient">
                <span class="appt-patient__avatar">{{ appt.patient[0] }}</span>
                {{ appt.patient }}
              </div>
            </td>
            <td>{{ appt.doctor }}</td>
            <td>{{ appt.department }}</td>
            <td>{{ appt.date }}</td>
            <td>
              <span class="appt-status" [attr.data-status]="appt.status">
                {{ appt.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .appt-table {
      background: #fff; border-radius: 16px; padding: 24px;
      box-shadow: 0 2px 12px rgba(0,0,0,0.05);
    }
    .appt-table__header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
    .appt-table__title { font-size: 1.1rem; font-weight: 700; color: #0f172a; margin: 0; }
    .appt-table__add {
      background: linear-gradient(135deg, #10b981, #059669);
      color: #fff; border: none; padding: 8px 18px; border-radius: 8px;
      font-weight: 600; font-size: 0.85rem; cursor: pointer;
    }
    .appt-table__table { width: 100%; border-collapse: collapse; }
    th { text-align: left; color: #94a3b8; font-size: 0.8rem; font-weight: 600; text-transform: uppercase; padding: 12px 16px; border-bottom: 2px solid #f1f5f9; }
    td { padding: 14px 16px; border-bottom: 1px solid #f8fafc; color: #334155; font-size: 0.9rem; }
    .appt-patient { display: flex; align-items: center; gap: 10px; }
    .appt-patient__avatar {
      width: 34px; height: 34px; border-radius: 10px;
      background: linear-gradient(135deg, #6366f1, #8b5cf6);
      color: #fff; display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-size: 0.85rem;
    }
    .appt-status {
      padding: 4px 12px; border-radius: 20px; font-size: 0.75rem; font-weight: 600;
    }
    [data-status="Confirmed"] { background: #dcfce7; color: #16a34a; }
    [data-status="Pending"] { background: #fef3c7; color: #d97706; }
    [data-status="Cancelled"] { background: #fee2e2; color: #dc2626; }
  `]
})
export class AppointmentTableComponent {
  @Input() appointments: any[] = [];
}
