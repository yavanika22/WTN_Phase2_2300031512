package com.example.studentmanagement;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentRepository repo;

    public StudentController(StudentRepository repo) { this.repo = repo; }

    // Exercise 1: save, findAll, findById, deleteById
    @PostMapping
    public Student save(@RequestBody Student student) {
        student.setStudentId(null);
        return repo.save(student);
    }

    @GetMapping
    public List<Student> findAll() { return repo.findAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<Student> findById(@PathVariable Long id) {
        return ResponseEntity.of(repo.findById(id));
    }

    @DeleteMapping("/{id}")
    public void deleteById(@PathVariable Long id) { repo.deleteById(id); }

    // Exercise 2: custom methods
    @GetMapping("/department/{department}")
    public List<Student> byDepartment(@PathVariable String department) {
        return repo.findByDepartment(department);
    }

    @GetMapping("/name/{name}")
    public List<Student> byName(@PathVariable String name) { return repo.findByStudentName(name); }

    @GetMapping("/marks/{marks}")
    public List<Student> byMarks(@PathVariable int marks) { return repo.findByMarksGreaterThan(marks); }
}
