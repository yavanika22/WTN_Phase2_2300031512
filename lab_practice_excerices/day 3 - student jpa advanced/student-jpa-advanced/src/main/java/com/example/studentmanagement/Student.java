package com.example.studentmanagement;

import com.fasterxml.jackson.annotation.*;
import jakarta.persistence.*;
import java.util.*;

@Entity
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long studentId;

    private String studentName;

    private String department;

    @Column(unique = true)
    private String email;

    private Integer marks;

    // One-to-One
    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    private Address address;

    // Many students -> one Department
    @ManyToOne @JsonIgnore
    private Department departmentRef;

    // Many-to-Many
    @ManyToMany(fetch = FetchType.EAGER)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    private Set<Course> courses = new HashSet<>();

    public Student() {}
    public Student(Long id, String name, String department, String email, Integer marks) {
        this.studentId = id; this.studentName = name; this.department = department;
        this.email = email; this.marks = marks;
    }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long v) { studentId = v; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String v) { studentName = v; }
    public String getDepartment() { return department; }
    public void setDepartment(String v) { department = v; }
    public String getEmail() { return email; }
    public void setEmail(String v) { email = v; }
    public Integer getMarks() { return marks; }
    public void setMarks(Integer v) { marks = v; }
    public Address getAddress() { return address; }
    public void setAddress(Address v) { address = v; }
    public Department getDepartmentRef() { return departmentRef; }
    public void setDepartmentRef(Department v) { departmentRef = v; }
    public Set<Course> getCourses() { return courses; }
}
