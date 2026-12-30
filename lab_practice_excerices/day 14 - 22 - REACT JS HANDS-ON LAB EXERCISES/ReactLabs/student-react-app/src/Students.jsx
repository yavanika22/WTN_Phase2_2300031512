import { Link, Outlet, useNavigate, useParams } from "react-router";

const students = [
  { id: 101, name: "Ravi", department: "CSE" },
  { id: 102, name: "Priya", department: "ECE" },
  { id: 103, name: "Arjun", department: "IT" },
];

export function Students() {
  return (
    <div>
      <h2>Student Dashboard</h2>
      {students.map((s) => (
        <p key={s.id}>
          <Link to={`${s.id}`}>{s.name}</Link>
        </p>
      ))}
      <Outlet />
    </div>
  );
}

export function StudentInfo() {
  const { id } = useParams();
  const navigate = useNavigate();
  const student = students.find((s) => s.id === Number(id));

  if (!student) return <p>Student not found</p>;

  return (
    <div>
      <p>ID: {student.id} | {student.name} | {student.department}</p>
      <button onClick={() => navigate("/student")}>Back</button>
    </div>
  );
}