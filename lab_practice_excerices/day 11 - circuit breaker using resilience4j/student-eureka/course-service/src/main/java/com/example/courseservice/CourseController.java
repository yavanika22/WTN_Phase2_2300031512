package com.example.courseservice;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/courses")
public class CourseController {
    private final CourseService service;

    public CourseController(CourseService service) { this.service = service; }

    @GetMapping
    public List<Course> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public Course one(@PathVariable Long id) { return service.find(id); }

    @PostMapping
    public Course create(@RequestBody Course item) { return service.save(item); }
}
