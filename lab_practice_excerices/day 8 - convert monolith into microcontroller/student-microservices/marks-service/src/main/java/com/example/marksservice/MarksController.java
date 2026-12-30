package com.example.marksservice;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/marks")
public class MarksController {
    private final MarksService service;

    public MarksController(MarksService service) { this.service = service; }

    @GetMapping
    public List<Marks> all() { return service.findAll(); }

    @GetMapping("/{id}")
    public Marks one(@PathVariable Long id) { return service.find(id); }

    @PostMapping
    public Marks create(@RequestBody Marks item) { return service.save(item); }
}
