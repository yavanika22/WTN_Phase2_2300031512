const fs = require("fs"); // a built-in Node module

fs.writeFileSync("data.txt", "Hello students");
console.log("File:", fs.readFileSync("data.txt", "utf8"));

const buf = Buffer.from("React");
console.log("Buffer:", buf, buf.toString());

const stream = fs.createReadStream("data.txt", "utf8");
stream.on("data", (chunk) => console.log("Stream chunk:", chunk));
stream.on("end", () => console.log("Stream finished"));