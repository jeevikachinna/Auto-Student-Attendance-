package com.attendance.repository;

import com.attendance.model.Attendance;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends MongoRepository<Attendance, String> {
    List<Attendance> findByStudentId(String studentId);
    List<Attendance> findByDate(LocalDate date);
    List<Attendance> findByStudentIdAndSubjectCode(String studentId, String subjectCode);
    List<Attendance> findByDepartmentAndDate(String department, LocalDate date);
}
