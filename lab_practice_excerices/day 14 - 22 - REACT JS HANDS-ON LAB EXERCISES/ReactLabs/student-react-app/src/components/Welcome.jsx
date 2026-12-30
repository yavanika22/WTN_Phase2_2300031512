function Welcome() {
    const student = {
      id: 101,
      name: "Ravi Kumar",
      department: "Computer Science",
      email: "ravi@example.com",
      marks: 85,
    };
  
    return (
      <div>
        <h1>Welcome, {student.name}!</h1>
        <p>Student ID: {student.id}</p>
        <p>Department: {student.department}</p>
        <p>Email: {student.email}</p>
        <p>Marks: {student.marks}</p>
      </div>
    );
  }
  
  export default Welcome;