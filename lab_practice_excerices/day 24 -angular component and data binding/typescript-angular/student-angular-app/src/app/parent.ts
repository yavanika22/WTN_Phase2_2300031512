import { Component, inject, OnInit } from '@angular/core';
import { StudentCard } from './child';
import { Student, StudentService } from './student.service';

@Component({
  selector: 'app-parent',
  imports: [StudentCard],
  template: `
    <h2>Student Cards (Parent)</h2>
    <button (click)="add()">Add</button>
    <button (click)="show = !show">Show / hide cards</button>
    <p>Selected: {{ selected?.name ?? 'none' }}</p>
    <button (click)="update()" [disabled]="!selected">+1 mark</button>
    <button (click)="remove()" [disabled]="!selected">Delete</button>

    @if (show) {
      @for (s of students; track s.id) {
        <app-student-card [student]="s" (picked)="onPicked($event)" />
      }
    }
  `,
})
export class ParentComponent implements OnInit {
  private service = inject(StudentService);
  students: Student[] = [];
  selected?: Student;
  show = true;

  ngOnInit() { this.load(); }

  load() { this.students = this.service.getStudents(); }

  onPicked(student: Student) { this.selected = this.service.getStudentById(student.id); }

  add() {
    this.service.addStudent({ name: 'New Student', department: 'ECE', marks: 60 });
    this.load();
  }

  update() {
    this.selected = { ...this.selected!, marks: Math.min(100, this.selected!.marks + 1) };
    this.service.updateStudent(this.selected);
    this.load();
  }

  remove() {
    this.service.deleteStudent(this.selected!.id);
    this.selected = undefined;
    this.load();
  }
}
