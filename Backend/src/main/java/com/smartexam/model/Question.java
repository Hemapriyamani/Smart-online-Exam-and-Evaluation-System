package com.smartexam.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.*;

import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Question {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    
    private String text;
    
    @ElementCollection
    private List<String> options;
    
    private int correct; // Index of correct option
    private String topic; // Added for analysis
    
    public Question(String text, List<String> options, int correct) {
        this.text = text;
        this.options = options;
        this.correct = correct;
    }
}
