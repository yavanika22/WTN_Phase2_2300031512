package com.example.studentservice;

import java.util.*;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

@FeignClient(name = "course-service")
public interface CourseClient {
    @GetMapping("/courses")
    List<Map<String, Object>> findAll();
}
