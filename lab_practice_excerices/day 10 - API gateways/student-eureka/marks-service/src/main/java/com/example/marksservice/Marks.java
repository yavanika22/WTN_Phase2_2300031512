package com.example.marksservice;

import jakarta.persistence.*;

@Entity
public class Marks {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public Long studentId;
    public Long courseId;
    public Integer score;
}
