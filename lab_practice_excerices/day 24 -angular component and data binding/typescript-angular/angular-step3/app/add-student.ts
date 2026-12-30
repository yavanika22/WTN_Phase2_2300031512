import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiStudent, StudentApiService } from './student-api.service';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  template: `
    <h2>Add Student</h2>
    <p><input [(ngModel)]="student.studentName" placeholder="Name" /></p>
    <p><input [(ngModel)]="student.department" placeholder="Department" /></p>
    <p><input [(ngModel)]="student.email" placeholder="Email" /></p>
    <p><input type="number" [(ngModel)]="student.marks" placeholder="Marks" /></p>
    <button (click)="save()">Save</button>
    <p style="color: red">{{ error() }}</p>
  `,
})
export class AddStudent {
  private api = inject(StudentApiService);
  private router = inject(Router);
  student: ApiStudent = { studentName: '', department: '', email: '', marks: 0 };
  error = signal('');

  save() {
    this.api.add(this.student).subscribe({
      next: () => this.router.navigate(['/students']),
      error: (e) => this.error.set(e.status === 409 ? 'Email already exists' : e.status === 400 ? 'Check the values entered' : 'Could not save'),
    });
  }
}
