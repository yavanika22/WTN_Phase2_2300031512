const http = require("http");

let students = [
  { studentId: 101, studentName: "Ravi", department: "CSE", email: "ravi@example.com", marks: 85 },
];

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.end();

  const [, path, id] = req.url.split("/");
  if (path !== "students") {
    res.statusCode = 404;
    return res.end();
  }

  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    if (req.method === "POST") {
      students.push({ ...JSON.parse(body), studentId: Date.now() });
    }
    if (req.method === "PUT") {
      students = students.map((s) =>
        s.studentId === Number(id) ? { ...JSON.parse(body), studentId: s.studentId } : s
      );
    }
    if (req.method === "DELETE") {
      students = students.filter((s) => s.studentId !== Number(id));
    }
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(students));
  });
});

server.listen(8085, () => console.log("API at http://localhost:8085/students"));