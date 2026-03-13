package com.attendance.controller;

import com.attendance.model.Attendance;
import com.attendance.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174","http://localhost:5175"})
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @PostMapping("/mark")
    public ResponseEntity<?> mark(@RequestBody List<Attendance> list) {
        attendanceRepository.saveAll(list);
        return ResponseEntity.ok(Map.of("message", "Attendance marked!"));
    }

    @GetMapping("/student/{studentId}")
    public List<Attendance> getByStudent(@PathVariable String studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    @GetMapping("/today")
    public List<Attendance> getToday() {
        return attendanceRepository.findByDate(LocalDate.now());
    }

    @GetMapping("/date/{date}")
    public List<Attendance> getByDate(@PathVariable String date) {
        return attendanceRepository.findByDate(LocalDate.parse(date));
    }
}
