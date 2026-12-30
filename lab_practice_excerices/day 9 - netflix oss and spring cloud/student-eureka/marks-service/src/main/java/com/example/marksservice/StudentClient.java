package com.example.marksservice;

import java.util.Map;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

// "student-service" is looked up in Eureka; LoadBalancer picks an instance
@FeignClient(name = "student-service")
public interface StudentClient {
    @GetMapping("/students/{id}")
    Map<String, Object> find(@PathVariable("id") Long id);
}
