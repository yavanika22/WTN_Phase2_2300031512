import StudentCard from "./StudentCard";

const students = [
  { id: 101, name: "Ravi", department: "CSE", marks: 85 },
  { id: 102, name: "Priya", department: "ECE", marks: 92 },
  { id: 103, name: "Arjun", department: "IT", marks: 74 },
  { id: 104, name: "Sneha", department: "EEE", marks: 66 },
  { id: 105, name: "Kiran", department: "MECH", marks: 38 },
];

function StudentList() {
  return (
    <div>
      <h2>Student List</h2>
      {students.map((s) => (
        <StudentCard key={s.id} {...s} />
      ))}
    </div>
  );
}

export default StudentList;