import { useState } from "react";

function MarksCalculator() {
  const [marks, setMarks] = useState(["", "", ""]);

  const update = (i, value) =>
    setMarks(marks.map((m, j) => (j === i ? value : m)));

  const filled = marks.every((m) => m !== "");
  const total = marks.reduce((sum, m) => sum + Number(m), 0);
  const passed = marks.every((m) => Number(m) >= 35);

  return (
    <div>
      <h2>Marks Calculator</h2>
      {marks.map((m, i) => (
        <input key={i} type="number" min="0" max="100" value={m}
          placeholder={`Subject ${i + 1}`}
          onChange={(e) => update(i, e.target.value)} />
      ))}
      {filled && (
        <p>
          Total: {total} | Average: {(total / marks.length).toFixed(2)} |{" "}
          {passed ? "Pass" : "Fail"}
        </p>
      )}
    </div>
  );
}

export default MarksCalculator;