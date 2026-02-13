package com.smartexam.controller;

import com.smartexam.model.Exam;
import com.smartexam.model.Question;
import com.smartexam.model.SubmitRequest;
import com.smartexam.model.Result;
import com.smartexam.service.ExamService;
import com.smartexam.repository.ResultRepository;
import com.smartexam.repository.ExamRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender; // <-- Correct Import

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/exams")
public class ExamController {

    private final ExamService examService;
    private final ResultRepository resultRepository;
    private final ExamRepository examRepository;
    private final JavaMailSender mailSender;

    // MANUAL CONSTRUCTOR - This fixes the "mailSender not initialized" red line
    public ExamController(ExamService examService, 
                          ResultRepository resultRepository, 
                          ExamRepository examRepository, 
                          JavaMailSender mailSender) {
        this.examService = examService;
        this.resultRepository = resultRepository;
        this.examRepository = examRepository;
        this.mailSender = mailSender;
    }

    @PostMapping("/create")
    public ResponseEntity<?> createExam(@RequestBody Exam exam) {
        if (exam.getId() == null) {
            exam.setId(java.util.UUID.randomUUID().toString());
        }
        examRepository.save(exam);
        return ResponseEntity.ok(Map.of("success", true, "message", "Exam created successfully"));
    }
    
    @GetMapping("/results/all")
    public ResponseEntity<?> getAllResults() {
        return ResponseEntity.ok(resultRepository.findAll());
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllExams() {
        return ResponseEntity.ok(examRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getExam(@PathVariable String id) {
        Exam exam = examService.getExam(id);
        if (exam == null) return ResponseEntity.notFound().build();

        Map<String, Object> safeExam = new HashMap<>();
        safeExam.put("id", exam.getId());
        safeExam.put("title", exam.getTitle());
        safeExam.put("duration", exam.getDuration());
        
        List<Map<String, Object>> safeQuestions = exam.getQuestions().stream().map(q -> {
            Map<String, Object> qMap = new HashMap<>();
            qMap.put("id", q.getId());
            qMap.put("text", q.getText());
            qMap.put("options", q.getOptions());
            return qMap;
        }).collect(Collectors.toList());
        
        safeExam.put("questions", safeQuestions);
        return ResponseEntity.ok(safeExam);
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<?> submitExam(@PathVariable String id, @RequestBody SubmitRequest request) {
        Exam exam = examService.getExam(id);
        if (exam == null) return ResponseEntity.notFound().build();

        Map<Integer, Integer> answers = request.getAnswers();
        int correctCount = 0;
        List<Map<String, Object>> details = new ArrayList<>();
        Map<String, int[]> topicStats = new HashMap<>(); 

        for (Question q : exam.getQuestions()) {
            Integer userAnswer = answers.get(q.getId());
            boolean isCorrect = userAnswer != null && userAnswer == q.getCorrect();
            
            if (isCorrect) correctCount++;
            
            Map<String, Object> detail = new HashMap<>();
            detail.put("questionId", q.getId());
            detail.put("isCorrect", isCorrect);
            detail.put("yourAnswer", userAnswer);
            detail.put("correctAnswer", q.getCorrect());
            details.add(detail);

            String topic = q.getTopic() != null ? q.getTopic() : "General";
            topicStats.putIfAbsent(topic, new int[]{0, 0});
            topicStats.get(topic)[1]++; 
            if (isCorrect) {
                topicStats.get(topic)[0]++; 
            }
        }

        int percentage = (int) Math.round(((double) correctCount / exam.getQuestions().size()) * 100);
        int integrityScore = Math.max(0, 100 - (request.getIntegrityWarnings() * 5));

        Result resultEntity = new Result();
        resultEntity.setStudentName(request.getStudentName() != null ? request.getStudentName() : "Student"); 
        resultEntity.setStudentEmail(request.getStudentEmail() != null ? request.getStudentEmail() : "student@example.com"); 
        resultEntity.setExamTitle(exam.getTitle());
        resultEntity.setScore(percentage);
        resultEntity.setIntegrityScore(integrityScore);
        resultEntity.setStatus(percentage >= 50 ? "Passed" : "Failed");
        resultEntity.setDateTaken(java.time.LocalDateTime.now());
        
        List<String> weakAreasList = new ArrayList<>();
        for (Map.Entry<String, int[]> entry : topicStats.entrySet()) {
            int accuracy = (int) Math.round(((double) entry.getValue()[0] / entry.getValue()[1]) * 100);
            if (accuracy < 50) weakAreasList.add(entry.getKey());
        }
        
        resultEntity.setWeakAreas(String.join(", ", weakAreasList));
        resultRepository.save(resultEntity);

        // --- AUTOMATIC EMAIL NOTIFICATION ---
        try {
            sendEmailNotification(resultEntity);
            resultEntity.setNotificationSent(true);
            resultRepository.save(resultEntity);
        } catch (Exception e) {
            System.err.println("Email Error: " + e.getMessage());
        }

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("score", percentage);
        response.put("integrityScore", integrityScore);
        response.put("details", details);
        response.put("weakAreas", weakAreasList);

        return ResponseEntity.ok(response);
    }
    
    private void sendEmailNotification(Result result) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(result.getStudentEmail());
        message.setSubject("Your Result: " + result.getExamTitle());
        message.setText("Hello " + result.getStudentName() + ",\n\n" +
                "Score: " + result.getScore() + "%\n" +
                "Status: " + result.getStatus() + "\n" +
                "Weak Areas: " + result.getWeakAreas());
        mailSender.send(message);
    }
}