# Exercise 2: Module dependencies
| Module | Depends on | Why |
|---|---|---|
| Department | none | |
| Student | Department | a student belongs to a department |
| Course | Department | a department offers the course |
| Marks | Student, Course | marks are for a student in a course |

# Exercise 3: Monolithic architecture
```mermaid
flowchart TD
  C[Client / Postman] --> A[One Spring Boot app :8080]
  A --> S[Student] --> D[Department]
  A --> Co[Course] --> D
  A --> M[Marks] --> S
  M --> Co
  A --> DB[(monolith_db)]
```

# Exercise 4: Monolithic vs microservices
| Point | Monolithic | Microservices |
|---|---|---|
| Deployment | one application | each service separately |
| Database | one shared | one per service |
| Communication | method calls | network calls (REST, events) |
| Scaling | the whole app | only the busy service |
| Failure | can stop everything | can be isolated |
| Complexity | simple to build and test | harder to run and monitor |

# Microservices architecture
```mermaid
flowchart TD
  C[Client / Postman] --> S[Student Service :8081] --> A[(student_db)]
  C --> Co[Course Service :8082] --> B[(course_db)]
  C --> M[Marks Service :8083] --> D[(marks_db)]
```
