package com.smartexam.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Result {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String studentName;
    private String studentEmail; // Store student email for notifications
    private String examTitle;
    private int score;
    private int integrityScore;
    private String status; // Passed/Failed
    private LocalDateTime dateTaken;
    private boolean notificationSent;
    private String weakAreas; // Comma-separated topics
}
