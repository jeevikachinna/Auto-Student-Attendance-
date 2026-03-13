package com.attendance.service;

import com.attendance.model.Attendance;
import com.attendance.repository.AttendanceRepository;
import com.attendance.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AnalyticsService {
    @Autowired
    private AttendanceRepository attendanceRepository;
    @Autowired
    private StudentRepository studentRepository;

    public double getPercentage(String studentId) {
        List<Attendance> records = attendanceRepository.findByStudentId(studentId);
        long present = records.stream()
            .filter(a -> "PRESENT".equals(a.getStatus())).count();
        return records.isEmpty() ? 0 : (present * 100.0 / records.size());
    }

    public boolean isLow(String studentId) {
        return getPercentage(studentId) < 75;
    }
}
