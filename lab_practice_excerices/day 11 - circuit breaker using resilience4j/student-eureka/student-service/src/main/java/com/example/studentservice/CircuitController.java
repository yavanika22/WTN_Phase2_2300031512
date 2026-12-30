package com.example.studentservice;

import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import io.github.resilience4j.circuitbreaker.annotation.CircuitBreaker;
import java.util.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
public class CircuitController {
    private final CourseClient courses;
    private final CircuitBreakerRegistry registry;

    public CircuitController(CourseClient courses, CircuitBreakerRegistry registry) {
        this.courses = courses; this.registry = registry;
    }

    @GetMapping("/available-courses")
    @CircuitBreaker(name = "courseService", fallbackMethod = "fallback")
    public Object availableCourses() { return courses.findAll(); }

    // runs when the call fails or the circuit is OPEN
    public Object fallback(Throwable error) {
        return Map.of("message", "Course Service is unavailable. Please try again later.",
                      "reason", error.getClass().getSimpleName());
    }

    @GetMapping("/circuit-state")
    public Map<String, String> state() {
        return Map.of("state", registry.circuitBreaker("courseService").getState().name());
    }
}
