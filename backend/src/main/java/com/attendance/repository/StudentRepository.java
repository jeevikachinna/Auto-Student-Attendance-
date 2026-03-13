package com.attendance.repository;

import com.attendance.model.Student;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface StudentRepository extends MongoRepository<Student, String> {
    List<Student> findByDepartment(String department);
    List<Student> findByBatch(String batch);
    List<Student> findByDepartmentAndSection(String dept, String section);
}
