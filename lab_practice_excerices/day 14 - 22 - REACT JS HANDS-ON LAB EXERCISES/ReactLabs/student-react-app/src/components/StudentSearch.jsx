import { useState } from "react";

const names = ["Ravi", "Priya", "Arjun", "Sneha", "Kiran"];

function StudentSearch() {
  const [query, setQuery] = useState("");
  const results = names.filter((n) =>
    n.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2>Student Search</h2>
      <input value={query} placeholder="Search name"
        onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {results.map((n) => <li key={n}>{n}</li>)}
      </ul>
    </div>
  );
}

export default StudentSearch;