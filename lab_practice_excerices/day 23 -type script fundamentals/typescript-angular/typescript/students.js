"use strict";
// Exercise 3: class with properties, constructor and methods
class Student {
    id;
    name;
    department;
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }
    display() {
        console.log(`${this.id} ${this.name} (${this.department})`);
    }
}
// Exercise 4: inheritance
class GraduateStudent extends Student {
    project;
    constructor(id, name, department, project) {
        super(id, name, department);
        this.project = project;
    }
    display() {
        super.display();
        console.log(`  Project: ${this.project}`);
    }
}
// Exercise 6: array of Student objects
const students = [
    new Student(1, "Asha", "CSE"),
    new Student(2, "Ravi", "ECE"),
    new GraduateStudent(3, "Kiran", "CSE", "Chatbot"),
];
students.forEach((s) => s.display());
