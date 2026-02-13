package com.smartexam.model;

import lombok.Data;
import java.util.List;
import java.util.Map;

@Data
public class SubmitRequest {
    private Map<Integer, Integer> answers;
    private int integrityWarnings;
    private String studentName;
    private String studentEmail;
}

@Data
@lombok.AllArgsConstructor
class QuestionResult {
    private int questionId;
    private boolean isCorrect;
    private int yourAnswer;
    private int correctAnswer;
}
