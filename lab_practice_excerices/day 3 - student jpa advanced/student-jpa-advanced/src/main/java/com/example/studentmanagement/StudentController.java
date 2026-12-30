package com.example.studentmanagement;

import java.util.List;
import org.springframework.data.domain.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentRepository repo;
    private final DepartmentRepository departments;
    private final CourseRepository courses;

    public StudentController(StudentRepository repo, DepartmentRepository departments, CourseRepository courses) {
        this.repo = repo; this.departments = departments; this.courses = courses;
    }

    @PostMapping
    public Student create(@RequestBody Student s) { s.setStudentId(null); return repo.save(s); }

    // Exercise 1: pagination, sorting, department filter
    @GetMapping("/page")
    public Page<Student> page(@RequestParam(defaultValue = "0") int page,
                              @RequestParam(defaultValue = "2") int size,
                              @RequestParam(defaultValue = "studentName") String sortBy,
                              @RequestParam(defaultValue = "asc") String dir) {
        String field = sortBy.equals("marks") ? "marks" : "studentName";
        return repo.findAll(PageRequest.of(page, size, Sort.by(Sort.Direction.fromString(dir), field)));
    }

    @GetMapping("/department/{name}")
    public List<Student> byDepartment(@PathVariable String name) { return repo.findByDepartment(name); }

    // Exercise 2: relationships
    @PutMapping("/{id}/department/{departmentId}")
    public Student assign(@PathVariable Long id, @PathVariable Long departmentId) {
        Student s = repo.findById(id).orElseThrow();
        s.setDepartmentRef(departments.findById(departmentId).orElseThrow());
        s.setDepartment(s.getDepartmentRef().name);
        return repo.save(s);
    }

    @PostMapping("/{id}/courses/{courseId}")
    public Student enroll(@PathVariable Long id, @PathVariable Long courseId) {
        Student s = repo.findById(id).orElseThrow();
        s.getCourses().add(courses.findById(courseId).orElseThrow());
        return repo.save(s);
    }

    // Exercise 3: JPQL
    @GetMapping("/toppers")
    public List<Student> toppers() { return repo.findToppers(); }

    @GetMapping("/by-city")
    public List<Student> byCity(@RequestParam String city) { return repo.findByCity(city); }

    @GetMapping("/by-course")
    public List<Student> byCourse(@RequestParam String title) { return repo.findByCourseTitle(title); }
}
