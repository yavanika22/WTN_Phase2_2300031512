package com.example.marksservice;

import java.util.Map;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

// "course-service" is looked up in Eureka; LoadBalancer picks an instance
@FeignClient(name = "course-service")
public interface CourseClient {
    @GetMapping("/courses/{id}")
    Map<String, Object> find(@PathVariable("id") Long id);
}
