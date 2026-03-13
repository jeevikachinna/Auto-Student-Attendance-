package com.attendance.controller;

import com.attendance.model.Attendance;
import com.attendance.repository.AttendanceRepository;
import com.attendance.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174","http://localhost:5175"})
public class AnalyticsController {

    @Autowired AttendanceRepository attendanceRepository;
    @Autowired StudentRepository studentRepository;

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        Map<String, Object> map = new HashMap<>();
        map.put("totalStudents", studentRepository.count());
        map.put("totalRecords", attendanceRepository.count());
        return map;
    }

    @GetMapping("/student/{studentId}")
    public Map<String, Object> getStudentStats(@PathVariable String studentId) {
        List<Attendance> records = attendanceRepository.findByStudentId(studentId);
        long present = records.stream()
            .filter(a -> "PRESENT".equals(a.getStatus())).count();
        long total = records.size();
        double pct = total > 0 ? (present * 100.0 / total) : 0;
        Map<String, Object> map = new HashMap<>();
        map.put("present", present);
        map.put("total", total);
        map.put("percentage", Math.round(pct * 10.0) / 10.0);
        map.put("isLow", pct < 75);
        return map;
    }
}
