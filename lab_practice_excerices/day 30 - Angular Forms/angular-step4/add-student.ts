import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ApiStudent, StudentApiService } from './student-api.service';

@Component({
  selector: 'app-add-student',
  imports: [FormsModule],
  template: `
    <h2>Template-Driven Form</h2>
    <form #f="ngForm" (ngSubmit)="save(f)">
      <p><input name="studentName" ngModel required minlength="3" #n="ngModel" placeholder="Name" />
        @if (n.touched && n.invalid) { <small style="color:red">Name is required (at least 3 characters)</small> }</p>
      <p><input name="department" ngModel required pattern="[A-Z]{2,5}" #d="ngModel" placeholder="Department (CSE)" />
        @if (d.touched && d.invalid) { <small style="color:red">Use 2 to 5 capital letters</small> }</p>
      <p><input name="email" ngModel required email #e="ngModel" placeholder="Email" />
        @if (e.touched && e.invalid) { <small style="color:red">Enter a valid email</small> }</p>
      <p><input type="number" name="marks" ngModel required min="0" max="100" #m="ngModel" placeholder="Marks" />
        @if (m.touched && m.invalid) { <small style="color:red">Marks must be 0 to 100</small> }</p>
      <button [disabled]="f.invalid">Register</button>
    </form>
    <p>{{ message() }}</p>
  `,
})
export class AddStudent {
  private api = inject(StudentApiService);
  message = signal('');

  save(form: NgForm) {
    this.api.add(form.value as ApiStudent).subscribe({
      next: (s) => { this.message.set('Saved with ID ' + s.studentId); form.resetForm(); },
      error: (err) => this.message.set(err.status === 409 ? 'Email already exists' : 'Could not save'),
    });
  }
}
