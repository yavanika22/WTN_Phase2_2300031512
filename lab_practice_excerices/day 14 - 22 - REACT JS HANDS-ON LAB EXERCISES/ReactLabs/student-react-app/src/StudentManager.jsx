import { useEffect, useState } from "react";

const API = "http://localhost:8085/students";
const empty = { studentName: "", department: "", email: "", marks: "" };

function StudentManager() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const request = async (url, options) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(url, options);
      if (!res.ok) throw new Error();
      setStudents(await res.json());
      return true;
    } catch {
      setError("Could not connect to the student API.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { request(API); }, []);

  const reset = () => { setForm(empty); setEditId(null); };

  const save = async (e) => {
    e.preventDefault();
    const ok = await request(editId ? `${API}/${editId}` : API, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, marks: Number(form.marks) }),
    });
    if (ok) reset();
  };

  const shown = students.filter((s) =>
    s.studentName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Student Management</h2>
      <form onSubmit={save}>
        {Object.keys(empty).map((key) => (
          <input key={key} required placeholder={key} value={form[key]}
            type={key === "marks" ? "number" : key === "email" ? "email" : "text"}
            min="0" max="100"
            onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        ))}
        <button type="submit">{editId ? "Update" : "Register"}</button>
        {editId && <button type="button" onClick={reset}>Cancel</button>}
      </form>

      <p>
        <input placeholder="Search by name" value={search}
          onChange={(e) => setSearch(e.target.value)} />
      </p>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {shown.map((s) => (
        <p key={s.studentId}>
          {s.studentName} | {s.department} | {s.email} | {s.marks}{" "}
          <button onClick={() => { setForm(s); setEditId(s.studentId); }}>Edit</button>
          <button onClick={() => request(`${API}/${s.studentId}`, { method: "DELETE" })}>Delete</button>
        </p>
      ))}
    </div>
  );
}

export default StudentManager;