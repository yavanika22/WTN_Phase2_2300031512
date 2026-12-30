import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
})
export class StudentComponent {
  today = new Date();
  fee = 45000;
  selected = { name: 'Asha', department: 'CSE', marks: 85.456 };
  filter = 'All';
  message = '';
  editable = true;

  students = [
    { name: 'Asha', department: 'CSE', marks: 85 },
    { name: 'Ravi', department: 'ECE', marks: 42 },
    { name: 'Kiran', department: 'CSE', marks: 91 },
  ];

  get filtered() {
    return this.students.filter((s) => this.filter === 'All' || s.department === this.filter);
  }

  select(student: { name: string; department: string; marks: number }) {
    this.selected = student;
    this.message = student.name + ' selected';
  }
}
