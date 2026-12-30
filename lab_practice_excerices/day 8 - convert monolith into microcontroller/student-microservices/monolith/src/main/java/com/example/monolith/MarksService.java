package com.example.monolith;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class MarksService {
    private final MarksRepository repo;
    private final StudentService studentService;
    private final CourseService courseService;

    public MarksService(MarksRepository repo, StudentService studentService, CourseService courseService) {
        this.repo = repo;
        this.studentService = studentService;
        this.courseService = courseService;
    }

    public List<Marks> findAll() { return repo.findAll(); }

    public Marks find(Long id) {
        return repo.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks not found: " + id));
    }

    public Marks save(Marks item) {
        studentService.find(item.studentId);  // depends on the Student module
        courseService.find(item.courseId);  // depends on the Course module
        item.id = null;
        return repo.save(item);
    }
}
