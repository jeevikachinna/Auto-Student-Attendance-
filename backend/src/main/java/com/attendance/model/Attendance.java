package com.attendance.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;

@Data
@Document(collection = "attendance")
public class Attendance {
    @Id
    private String id;
    private String studentId;
    private String subjectCode;
    private LocalDate date;
    private String status;
    private String markedBy;
    private String department;
    private String section;
}
