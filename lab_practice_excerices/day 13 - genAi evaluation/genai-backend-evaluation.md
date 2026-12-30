# GenAI and Backend Evaluation
AI assistant used: Claude. Run each item yourself and fill in the "Actual / Observed" parts.

## 1. REST API test cases (Student Service, http://localhost:8081)
| # | Request | Input | Expected with current code | Actual |
|---|---|---|---|---|
| 1 | POST /students | {"name":"Meena","email":"meena@example.com","departmentId":1} | 200, id generated, Kafka event sent | |
| 2 | GET /students | none | 200, list | |
| 3 | GET /students/{id} | id from test 1 | 200, that student | |
| 4 | GET /students/99999 | none | 404 | |
| 5 | POST /students | {} | 200, empty record saved (a defect: should be 400) | |
| 6 | POST /students | same email as test 1 | 200, duplicate saved (a defect: should be 409) | |
| 7 | POST /students | broken JSON: {"name": | 400 | |

## 2. Explaining a Spring Boot exception
Error I got: `Access denied for user 'root'@'localhost' (using password: YES)`, followed by
`Unable to determine Dialect without JDBC metadata`.

- **Meaning:** MySQL rejected the username or password. The Dialect error is a result of that, because Hibernate could not connect.
- **Debugging steps:** read the first ERROR or the deepest `Caused by`; check `spring.datasource.password`; log in to Workbench with the same password; check that MySQL is running; restart the app.
- **Fix used:** (write what you changed; do not include your password)

## 3. Sample SQL queries (run in MySQL Workbench)
```sql
-- Q1: all students by name
SELECT id, name, email, department_id FROM student_db.student ORDER BY name;

-- Q2: number of students per department
SELECT department_id, COUNT(*) AS total FROM student_db.student GROUP BY department_id;

-- Q3: marks with student name and course title
SELECT s.name, c.title, m.score
FROM marks_db.marks m
JOIN student_db.student s ON s.id = m.student_id
JOIN course_db.course c ON c.id = m.course_id;

-- Q4: average score per course
SELECT course_id, AVG(score) AS average FROM marks_db.marks GROUP BY course_id;

-- Q5: emails used more than once
SELECT email, COUNT(*) AS times FROM student_db.student GROUP BY email HAVING COUNT(*) > 1;
```
**Verification:** Q2 totals should add up to `SELECT COUNT(*) FROM student_db.student`.
Q3 works for checking data in one MySQL server, but services should not join each other's databases in application code.

Observed results:

## 4. Review of StudentService (Kafka version)
| Issue | Improvement |
|---|---|
| No input validation | `@Valid` with `@NotBlank`, `@Email` |
| Duplicate emails allowed | unique column and a 409 response |
| Kafka send result ignored; a failed send can lose the event | handle the returned future; consider an outbox table |
| `System.out.println` | use an SLF4J logger |
| Entity exposed with public fields | DTOs, private fields, getters and setters |
| POST returns 200 | return 201 Created |

## 5. Backend mini project checklist
| Component | Status |
|---|---|
| Student, Course, Marks services | built |
| Eureka Server | built |
| API Gateway | built |
| Resilience4J | in Student Service |
| Kafka | Student Service to Marks Service |
| MySQL | one database per service |
| Swagger in the microservices | **not added yet** (done only in the single-app exercise) |
