import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiStudent, StudentApiService } from './student-api.service';

@Component({
  selector: 'app-student-detail',
  imports: [RouterLink],
  template: `
    <h2>Student Details</h2>
    @if (error()) { <p style="color: red">{{ error() }}</p> }
    @else if (student(); as s) {
      <p>ID: {{ s.studentId }}</p>
      <p>Name: {{ s.studentName }}</p>
      <p>Department: {{ s.department }}</p>
      <p>Email: {{ s.email }}</p>
      <p>Marks: {{ s.marks }}</p>
    } @else { <p>Loading...</p> }
    <a routerLink="/students">Back</a>
  `,
})
export class StudentDetail {
  student = signal<ApiStudent | null>(null);
  error = signal('');

  constructor() {
    const id = inject(ActivatedRoute).snapshot.paramMap.get('id')!;
    inject(StudentApiService).getById(id).subscribe({
      next: (data) => this.student.set(data),
      error: (e) => this.error.set(e.status === 404 ? 'Student not found' : 'Could not load the student'),
    });
  }
}
