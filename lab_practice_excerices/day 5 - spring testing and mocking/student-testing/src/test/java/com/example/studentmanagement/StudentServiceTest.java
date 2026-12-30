package com.example.studentmanagement;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {
    @Mock StudentRepository repo;
    @InjectMocks StudentService service;
    Student asha = new Student();

    @BeforeEach void setUp() {
        asha.setStudentName("Asha");
        asha.setEmail("asha@example.com");
        asha.setMarks(85);
    }

    @Test void createsStudent() {
        when(repo.save(asha)).thenReturn(asha);
        assertEquals("Asha", service.create(asha).getStudentName());
        verify(repo).save(asha);
    }
    @Test void retrievesStudent() {
        when(repo.findById(1L)).thenReturn(Optional.of(asha));
        assertEquals(85, service.findById(1L).getMarks());
    }
    @Test void studentNotFound() {
        when(repo.findById(9L)).thenReturn(Optional.empty());
        assertThrows(StudentNotFoundException.class, () -> service.findById(9L));
    }
    @Test void deletesStudent() {
        when(repo.findById(1L)).thenReturn(Optional.of(asha));
        service.delete(1L);
        verify(repo).deleteById(1L);
    }
}
