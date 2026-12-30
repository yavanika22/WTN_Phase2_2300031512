import { Injectable } from '@angular/core';

export interface Student {
  id: number;
  name: string;
  department: string;
  marks: number;
}

// One shared instance is created and injected by Angular (dependency injection)
@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 1, name: 'Asha', department: 'CSE', marks: 85 },
    { id: 2, name: 'Ravi', department: 'ECE', marks: 42 },
    { id: 3, name: 'Kiran', department: 'CSE', marks: 91 },
  ];

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.id === id);
  }

  addStudent(student: Omit<Student, 'id'>): void {
    const id = Math.max(0, ...this.students.map((s) => s.id)) + 1;
    this.students.push({ ...student, id });
  }

  updateStudent(student: Student): void {
    this.students = this.students.map((s) => (s.id === student.id ? student : s));
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter((s) => s.id !== id);
  }
}
