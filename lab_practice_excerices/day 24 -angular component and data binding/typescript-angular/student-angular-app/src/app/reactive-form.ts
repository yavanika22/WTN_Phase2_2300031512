import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiStudent, StudentApiService } from './student-api.service';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  template: `
    <h2>Reactive Form</h2>
    <form [formGroup]="form" (ngSubmit)="save()">
      <p><input formControlName="studentName" placeholder="Name" />
        @if (bad('studentName')) { <small style="color:red">Name is required (at least 3 characters)</small> }</p>
      <p><input formControlName="department" placeholder="Department (CSE)" />
        @if (bad('department')) { <small style="color:red">Use 2 to 5 capital letters</small> }</p>
      <p><input formControlName="email" placeholder="Email" />
        @if (bad('email')) { <small style="color:red">Enter a valid email</small> }</p>
      <p><input type="number" formControlName="marks" placeholder="Marks" />
        @if (bad('marks')) { <small style="color:red">Marks must be 0 to 100</small> }</p>
      <button>Register</button>
    </form>
    <p>{{ message() }}</p>
  `,
})
export class ReactiveForm {
  private api = inject(StudentApiService);
  message = signal('');
  form = inject(FormBuilder).group({
    studentName: ['', [Validators.required, Validators.minLength(3)]],
    department: ['', [Validators.required, Validators.pattern('[A-Z]{2,5}')]],
    email: ['', [Validators.required, Validators.email]],
    marks: [null as number | null, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  bad(name: string) {
    const c = this.form.get(name)!;
    return c.touched && c.invalid;
  }

  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.api.add(this.form.value as ApiStudent).subscribe({
      next: (s) => { this.message.set('Saved with ID ' + s.studentId); this.form.reset(); },
      error: (err) => this.message.set(err.status === 409 ? 'Email already exists' : 'Could not save'),
    });
  }
}
