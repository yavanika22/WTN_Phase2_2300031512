package com.example.studentmanagement;

import org.springframework.stereotype.Service;

@Service
public class StudentService {
    private final StudentRepository repo;

    public StudentService(StudentRepository repo) { this.repo = repo; }

    public Student create(Student s) {
        if (repo.existsByEmail(s.getEmail())) throw new DuplicateStudentException(s.getEmail());
        s.setStudentId(null);
        return repo.save(s);
    }

    public Student findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }

    public void delete(Long id) {
        findById(id);
        repo.deleteById(id);
    }
}
