"use strict";
// Exercise 2: variables, data types, arrays, functions, loops, conditions
const college = "ABC College";
let year = 2026;
let active = true;
const marks = [85, 42, 91];
function grade(score) {
    if (score >= 75)
        return "Distinction";
    else if (score >= 50)
        return "Pass";
    return "Fail";
}
console.log(college, year, active);
for (const m of marks)
    console.log(m, grade(m));
