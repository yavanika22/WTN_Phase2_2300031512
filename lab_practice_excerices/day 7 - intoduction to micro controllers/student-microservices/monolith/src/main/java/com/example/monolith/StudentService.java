package com.example.monolith;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class StudentService {
    private final StudentRepository repo;
    private final DepartmentService departmentService;

    public StudentService(StudentRepository repo, DepartmentService departmentService) {
        this.repo = repo;
        this.departmentService = departmentService;
    }

    public List<Student> findAll() { return repo.findAll(); }

    public Student find(Long id) {
        return repo.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
    }

    public Student save(Student item) {
        departmentService.find(item.departmentId);  // depends on the Department module
        item.id = null;
        return repo.save(item);
    }
}
