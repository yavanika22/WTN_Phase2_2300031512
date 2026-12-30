package com.example.marksservice;

import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
public class DetailsController {
    private final MarksService marks;
    private final StudentClient students;
    private final CourseClient courses;

    public DetailsController(MarksService marks, StudentClient students, CourseClient courses) {
        this.marks = marks; this.students = students; this.courses = courses;
    }

    @GetMapping("/marks/{id}/details")
    public Map<String, Object> details(@PathVariable Long id) {
        Marks m = marks.find(id);
        return Map.of("score", m.score,
                      "student", students.find(m.studentId),
                      "course", courses.find(m.courseId));
    }
}
