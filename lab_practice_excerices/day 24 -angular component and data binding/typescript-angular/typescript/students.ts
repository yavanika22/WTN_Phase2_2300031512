// Exercise 5: interface
interface Printable {
  display(): void;
}

// Exercise 3: class with properties, constructor and methods
class Student implements Printable {
  constructor(public id: number, public name: string, public department: string) {}

  display(): void {
    console.log(`${this.id} ${this.name} (${this.department})`);
  }
}

// Exercise 4: inheritance
class GraduateStudent extends Student {
  constructor(id: number, name: string, department: string, public project: string) {
    super(id, name, department);
  }

  override display(): void {
    super.display();
    console.log(`  Project: ${this.project}`);
  }
}

// Exercise 6: array of Student objects
const students: Student[] = [
  new Student(1, "Asha", "CSE"),
  new Student(2, "Ravi", "ECE"),
  new GraduateStudent(3, "Kiran", "CSE", "Chatbot"),
];
students.forEach((s) => s.display());
