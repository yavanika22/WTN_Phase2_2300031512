package com.example.studentmanagement;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class StudentControllerTest {
    @Autowired MockMvc mvc;

    @Test void createsStudent() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentName\":\"Ravi\",\"email\":\"ravi@example.com\",\"marks\":70}"))
           .andExpect(status().isCreated());
    }
    @Test void rejectsInvalidInput() throws Exception {
        mvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                .content("{\"studentName\":\"\",\"email\":\"bad\",\"marks\":150}"))
           .andExpect(status().isBadRequest());
    }
    @Test void missingStudentIs404() throws Exception {
        mvc.perform(get("/students/999")).andExpect(status().isNotFound());
    }
    @Test void deletingMissingStudentIs404() throws Exception {
        mvc.perform(delete("/students/999")).andExpect(status().isNotFound());
    }
}
