package com.example.studentmanagement;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
public class CatalogController {
    private final DepartmentRepository departments;
    private final CourseRepository courses;
    private final StudentRepository students;

    public CatalogController(DepartmentRepository d, CourseRepository c, StudentRepository s) {
        departments = d; courses = c; students = s;
    }

    @PostMapping("/departments")
    public Department addDepartment(@RequestBody Department d) { d.id = null; return departments.save(d); }

    @GetMapping("/departments/{id}/students")
    public List<Student> inDepartment(@PathVariable Long id) { return students.findByDepartmentRefId(id); }

    @PostMapping("/courses")
    public Course addCourse(@RequestBody Course c) { c.id = null; return courses.save(c); }
}
