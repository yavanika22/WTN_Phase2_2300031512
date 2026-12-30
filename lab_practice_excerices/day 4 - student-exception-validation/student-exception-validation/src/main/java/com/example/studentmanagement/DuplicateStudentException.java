package com.example.studentmanagement;

public class DuplicateStudentException extends RuntimeException {
    public DuplicateStudentException(String email) { super("Student already exists: " + email); }
}
