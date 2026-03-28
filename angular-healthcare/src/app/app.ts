import { Component } from '@angular/core';
import { StatCardComponent } from './components/stat-card.component';
import { AppointmentTableComponent } from './components/appointment-table.component';
import { PatientListComponent } from './components/patient-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StatCardComponent, AppointmentTableComponent, PatientListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  stats = [
    { icon: '🏥', label: 'Total Patients', value: '12,847', change: '+12.3% this month', changePositive: true, color: '#6366f1' },
    { icon: '📅', label: "Today's Appointments", value: '48', change: '+5 from yesterday', changePositive: true, color: '#10b981' },
    { icon: '🩺', label: 'Active Doctors', value: '32', change: '2 on leave', changePositive: false, color: '#f59e0b' },
    { icon: '🛏️', label: 'Bed Occupancy', value: '78%', change: '+3% this week', changePositive: true, color: '#ef4444' },
  ];

  appointments = [
    { patient: 'Alice Johnson', doctor: 'Dr. Smith', department: 'Cardiology', date: 'Mar 28, 10:00 AM', status: 'Confirmed' },
    { patient: 'Bob Williams', doctor: 'Dr. Patel', department: 'Neurology', date: 'Mar 28, 11:30 AM', status: 'Pending' },
    { patient: 'Carol Davis', doctor: 'Dr. Kim', department: 'Orthopedics', date: 'Mar 28, 2:00 PM', status: 'Confirmed' },
    { patient: 'David Brown', doctor: 'Dr. Garcia', department: 'Dermatology', date: 'Mar 28, 3:30 PM', status: 'Cancelled' },
    { patient: 'Eva Martinez', doctor: 'Dr. Chen', department: 'Pediatrics', date: 'Mar 29, 9:00 AM', status: 'Confirmed' },
  ];

  patients = [
    { name: 'Alice Johnson', condition: 'Hypertension', age: 45, color: '#6366f1' },
    { name: 'Bob Williams', condition: 'Migraine', age: 38, color: '#10b981' },
    { name: 'Carol Davis', condition: 'Knee Replacement', age: 62, color: '#f59e0b' },
    { name: 'David Brown', condition: 'Eczema', age: 29, color: '#ef4444' },
    { name: 'Eva Martinez', condition: 'Vaccination', age: 8, color: '#ec4899' },
  ];
}
