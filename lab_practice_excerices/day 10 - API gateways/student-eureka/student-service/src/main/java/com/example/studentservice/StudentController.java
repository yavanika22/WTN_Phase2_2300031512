package com.example.studentservice;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentService service;

    public StudentController(StudentService service) { this.service = service; }

    @GetMapping
    public List<Student> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public Student one(@PathVariable Long id) { return service.find(id); }

    @PostMapping
    public Student create(@RequestBody Student item) { return service.save(item); }
}
