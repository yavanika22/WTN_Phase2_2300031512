package com.example.monolith;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/departments")
public class DepartmentController {
    private final DepartmentService service;

    public DepartmentController(DepartmentService service) { this.service = service; }

    @GetMapping
    public List<Department> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public Department one(@PathVariable Long id) { return service.find(id); }

    @PostMapping
    public Department create(@RequestBody Department item) { return service.save(item); }
}
