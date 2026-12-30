package com.example.studentmanagement;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentRepository repo;

    public StudentController(StudentRepository repo) { this.repo = repo; }

    @PostMapping
    public Student create(@Valid @RequestBody Student s) {
        if (repo.existsByEmail(s.getEmail())) throw new DuplicateStudentException(s.getEmail());
        s.setStudentId(null);
        return repo.save(s);
    }

    @GetMapping("/{id}")
    public Student find(@PathVariable Long id) {
        return repo.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }

    @PatchMapping("/{id}/marks")
    public Student updateMarks(@PathVariable Long id, @RequestParam int value) {
        if (value < 0 || value > 100) throw new InvalidMarksException();
        Student s = find(id);
        s.setMarks(value);
        return repo.save(s);
    }
}
