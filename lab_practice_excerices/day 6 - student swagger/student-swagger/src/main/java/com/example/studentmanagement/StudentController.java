package com.example.studentmanagement;

import io.swagger.v3.oas.annotations.*;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
@Tag(name = "Students", description = "Student management APIs")
public class StudentController {
    private final StudentRepository repo;

    public StudentController(StudentRepository repo) { this.repo = repo; }

    @Operation(summary = "Get all students")
    @ApiResponse(responseCode = "200", description = "List returned")
    @GetMapping
    public List<Student> all() { return repo.findAll(); }

    @Operation(summary = "Get a student by ID")
    @ApiResponse(responseCode = "200", description = "Student found")
    @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    @GetMapping("/{id}")
    public Student one(@Parameter(description = "Student ID", example = "1") @PathVariable Long id) {
        return repo.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }

    @Operation(summary = "Create a student")
    @ApiResponse(responseCode = "201", description = "Student created")
    @ApiResponse(responseCode = "400", description = "Validation failed", content = @Content)
    @ApiResponse(responseCode = "409", description = "Email already exists", content = @Content)
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@Valid @RequestBody Student s) {
        if (repo.existsByEmail(s.getEmail())) throw new DuplicateStudentException(s.getEmail());
        s.setStudentId(null);
        return repo.save(s);
    }

    @Operation(summary = "Update a student")
    @ApiResponse(responseCode = "200", description = "Student updated")
    @ApiResponse(responseCode = "400", description = "Validation failed", content = @Content)
    @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    @PutMapping("/{id}")
    public Student update(@Parameter(description = "Student ID", example = "1") @PathVariable Long id,
                          @Valid @RequestBody Student s) {
        one(id);
        s.setStudentId(id);
        return repo.save(s);
    }

    @Operation(summary = "Delete a student")
    @ApiResponse(responseCode = "204", description = "Student deleted")
    @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@Parameter(description = "Student ID", example = "1") @PathVariable Long id) {
        one(id);
        repo.deleteById(id);
    }
}
