package com.example.marksservice;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class MarksService {
    private final MarksRepository repo;

    public MarksService(MarksRepository repo) {
        this.repo = repo;
    }

    public List<Marks> findAll() { return repo.findAll(); }

    public Marks find(Long id) {
        return repo.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Marks not found: " + id));
    }

    public Marks save(Marks item) {
        item.id = null;
        return repo.save(item);
    }
}
