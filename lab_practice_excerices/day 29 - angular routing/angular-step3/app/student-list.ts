import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiStudent, StudentApiService } from './student-api.service';

@Component({
  selector: 'app-student-list',
  imports: [RouterLink],
  template: `
    <h2>Students</h2>
    @if (loading()) { <p>Loading...</p> }
    @if (error()) { <p style="color: red">{{ error() }}</p> }
    @for (s of students(); track s.studentId) {
      <p><a [routerLink]="['/students', s.studentId]">{{ s.studentName }}</a> - {{ s.department }} - {{ s.marks }}</p>
    } @empty {
      @if (!loading() && !error()) { <p>No students yet.</p> }
    }
  `,
})
export class StudentList {
  students = signal<ApiStudent[]>([]);
  loading = signal(true);
  error = signal('');

  constructor() {
    inject(StudentApiService).getAll().subscribe({
      next: (data) => { this.students.set(data); this.loading.set(false); },
      error: () => { this.error.set('Could not load students. Is the backend running?'); this.loading.set(false); },
    });
  }
}
