// Exercise 2: variables, data types, arrays, functions, loops, conditions
const college: string = "ABC College";
let year: number = 2026;
let active: boolean = true;
const marks: number[] = [85, 42, 91];

function grade(score: number): string {
  if (score >= 75) return "Distinction";
  else if (score >= 50) return "Pass";
  return "Fail";
}

console.log(college, year, active);
for (const m of marks) console.log(m, grade(m));
