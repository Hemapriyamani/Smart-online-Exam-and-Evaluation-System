package com.smartexam.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.*;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    @GetMapping("/instructor")
    public Map<String, Object> getInstructorDashboardStats() {
        Map<String, Object> data = new HashMap<>();
        
        // Mock Aggregated Data
        data.put("totalStudents", 142);
        data.put("averageClassScore", 76);
        data.put("examsCreated", 4);
        
        List<Map<String, Object>> weakAreas = new ArrayList<>();
        weakAreas.add(Map.of("topic", "Graph Theory", "avgScore", 45, "severity", "High"));
        weakAreas.add(Map.of("topic", "Dynamic Programming", "avgScore", 58, "severity", "Medium"));
        weakAreas.add(Map.of("topic", "Sorting Algorithms", "avgScore", 88, "severity", "Low"));
        data.put("weakAreas", weakAreas);

        List<Map<String, Object>> examPerformance = new ArrayList<>();
        examPerformance.add(Map.of("examName", "Adv Data Structures", "participants", 42, "passRate", 85));
        examPerformance.add(Map.of("examName", "Database Systems", "participants", 38, "passRate", 92));
        examPerformance.add(Map.of("examName", "OS Fundamentals", "participants", 62, "passRate", 71));
        data.put("examPerformance", examPerformance);

        return data;
    }
}
