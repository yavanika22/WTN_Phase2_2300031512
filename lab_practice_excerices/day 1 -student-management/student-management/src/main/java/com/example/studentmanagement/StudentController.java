
package com.example.studentmanagement;

import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/students")
public class StudentController {

    private List<Student> students = new ArrayList<>();

    // GET all students
    @GetMapping
    public List<Student> getAllStudents() {
        return students;
    }

    // GET student by ID
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable int id) {
        return students.stream()
                .filter(s -> s.getStudentId() == id)
                .findFirst()
                .orElse(null);
    }

    // POST add student
    @PostMapping
    public Student addStudent(@RequestBody Student student) {
        students.add(student);
        return student;
    }

    // PUT update student
    @PutMapping("/{id}")
    public Student updateStudent(@PathVariable int id,
                                 @RequestBody Student updatedStudent) {
        for (Student student : students) {
            if (student.getStudentId() == id) {
                student.setStudentName(updatedStudent.getStudentName());
                student.setDepartment(updatedStudent.getDepartment());
                student.setEmail(updatedStudent.getEmail());
                student.setMarks(updatedStudent.getMarks());
                return student;
            }
        }
        return null;
    }

    // DELETE student
    @DeleteMapping("/{id}")
    public String deleteStudent(@PathVariable int id) {
        boolean removed = students.removeIf(
                s -> s.getStudentId() == id);

        if (removed) {
            return "Student deleted successfully";
        }
        return "Student not found";
    }
}
