SMART EXAM SYSTEM - FINAL VERSION (v10)
==============================================

KEY FEATURES IN THIS VERSION:
-----------------------------
1.  **Weak Area Identification**: 
    - Automatically analyzes exam responses.
    - Highlights topics with < 50% accuracy on the Student Dashboard.
    
2.  **Email Notifications**: 
    - Automatically sends exam results to the student's email upon submission.
    - Includes score, status, and identified weak areas.
    - *Note*: Configure your SMTP details in 'Backend/src/main/resources/application.properties'.

3.  **Fixed Admin Dashboard**: 
    - Resolved the "Blank Page" issue.
    - Fully functional User Management (Add/Delete Students, Instructors, Admins).
    - Global Reports and Exam Management.

4.  **Student Dashboard Cleanup**: 
    - Removed "Active Exams" to focus on performance analysis and growth.

DATABASE (MySQL)
----------------
- Configured for MySQL.
- Update 'application.properties' with your local MySQL password.
- Run the Backend; it will automatically create the 'smartexam_db' database and tables.

INSTRUCTIONS
------------
1.  **Backend**: Import 'Backend' folder into your IDE and run (Spring Boot).
2.  **Frontend**: Open 'Frontend' folder in terminal, run 'npm install' then 'npm run dev'.
