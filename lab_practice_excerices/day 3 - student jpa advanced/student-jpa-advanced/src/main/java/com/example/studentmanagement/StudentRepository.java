package com.example.studentmanagement;

import java.util.List;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;

public interface StudentRepository extends JpaRepository<Student, Long> {
    List<Student> findByDepartment(String department);
    List<Student> findByStudentName(String studentName);
    List<Student> findByMarksGreaterThan(Integer marks);
    List<Student> findByDepartmentRefId(Long departmentId);

    @Query("SELECT s FROM Student s WHERE s.marks = (SELECT MAX(x.marks) FROM Student x)")
    List<Student> findToppers();

    @Query("SELECT s FROM Student s WHERE s.address.city = :city")
    List<Student> findByCity(@Param("city") String city);

    @Query("SELECT s FROM Student s JOIN s.courses c WHERE c.title = :title")
    List<Student> findByCourseTitle(@Param("title") String title);
}
