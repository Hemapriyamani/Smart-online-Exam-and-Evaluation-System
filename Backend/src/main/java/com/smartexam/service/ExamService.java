package com.smartexam.service;

import com.smartexam.model.Exam;
import com.smartexam.model.Question;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
@lombok.RequiredArgsConstructor
public class ExamService {
    
    private final com.smartexam.repository.ExamRepository examRepository;
    
    @PostConstruct
    public void init() {
        if (examRepository.count() > 0) return; // Don't seed if data exists

        List<Question> questions = new ArrayList<>();
        questions.add(new Question("What is the time complexity of searching in a BST?", 
            Arrays.asList("O(n)", "O(log n)", "O(1)", "O(n^2)"), 1));
        questions.add(new Question("Which data structure is best for LIFO?", 
            Arrays.asList("Queue", "Stack", "Array", "Tree"), 1));
        questions.add(new Question("A graph with no cycles is called a...", 
            Arrays.asList("Tree", "Cyclic Graph", "Bipartite", "Complete Graph"), 0));
        questions.add(new Question("What is the worst case complexity of QuickSort?", 
            Arrays.asList("O(n)", "O(n log n)", "O(n^2)", "O(log n)"), 2));
            
        Exam exam = new Exam("1", "Advanced Data Structures", 20, questions);
        examRepository.save(exam);
    }
    
    public Exam getExam(String id) {
        return examRepository.findById(id).orElse(null);
    }
}
