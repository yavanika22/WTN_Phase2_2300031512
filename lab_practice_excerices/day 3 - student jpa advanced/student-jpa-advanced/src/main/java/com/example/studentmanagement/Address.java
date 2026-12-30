package com.example.studentmanagement;

import jakarta.persistence.*;

@Entity
public class Address {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    public String street;
    public String city;
}
