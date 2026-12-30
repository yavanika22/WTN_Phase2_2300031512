const http = require("http");

const students = [
  { id: 101, name: "Ravi", department: "CSE", marks: 85 },
  { id: 102, name: "Priya", department: "ECE", marks: 92 },
];

const server = http.createServer((req, res) => {
  if (req.url === "/students") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(students));
  } else {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Node server is running. Open /students");
  }
});

server.listen(3000, () => console.log("Server at http://localhost:3000"));