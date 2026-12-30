package com.example.studentservice;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class StudentService {
    private final StudentRepository repo;
    private final KafkaTemplate<String, String> kafka;

    public StudentService(StudentRepository repo, KafkaTemplate<String, String> kafka) {
        this.repo = repo;
        this.kafka = kafka;
    }

    public List<Student> findAll() { return repo.findAll(); }

    public Student find(Long id) {
        return repo.findById(id).orElseThrow(
            () -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
    }

    public Student save(Student item) {
        item.id = null;
        Student saved = repo.save(item);
        // Producer: publish the registration event
        String event = "Student registered: id=" + saved.id + ", name=" + saved.name;
        kafka.send("student-events", String.valueOf(saved.id), event);
        System.out.println("SENT -> " + event);
        return saved;
    }
}
