// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else if (score >= 41) {
  grade = "FX";
} else {
  grade = "F";
}

// ternary: passing score is 51
const status = score >= 51 ? "passed" : "not passed";

// switch on the grade letter: every case has a break, plus a default
let message;
switch (grade) {
  case "A":
    message = "Excellent work!";
    break;
  case "B":
    message = "Very good.";
    break;
  case "C":
    message = "Good.";
    break;
  case "D":
    message = "Satisfactory.";
    break;
  case "E":
    message = "Just enough to pass.";
    break;
  case "FX":
    message = "Almost there, you can retake the exam.";
    break;
  default:
    message = "Not passed, you need to study the material again.";
    break;
}

console.log(`Score: ${score} | Grade: ${grade} | ${status} | ${message}`);