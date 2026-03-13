package com.attendance.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "students")
public class Student {
    @Id
    private String id;
    private String rollNo;
    private String name;
    private String email;
    private String department;
    private String batch;
    private String section;
    private String phone;
}
