package com.example.monolith;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CourseService {
    private final CourseRepository repo;
    private final DepartmentService departmentService;

    public CourseService(CourseRepository repo, DepartmentService departmentService) {
        this.repo = repo;
        this.departmentService = departmentService;
    }

    public List<Course> findAll() { return repo.findAll(); }

    public Course find(Long id) {
        return repo.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found: " + id));
    }

    public Course save(Course item) {
        departmentService.find(item.departmentId);  // depends on the Department module
        item.id = null;
        return repo.save(item);
    }
}
