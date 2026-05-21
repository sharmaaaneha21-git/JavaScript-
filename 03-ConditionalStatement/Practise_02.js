/*Write a code which can give grades to students according to their Score 
80-100 . A 
70-89  . B 
50-59  . C 
0-49   . */
let score = 75;
let grade;

if (score >= 80 && score <= 100) {
  grade = "A";
} 
else if (score >= 70 && score <= 79) {
  grade = "B";
} 
else if (score >= 50 && score <= 69) {
  grade = "C";
} 
else if (score >= 0 && score <= 49) {
  grade = "D";
} 
else {
  grade = "Invalid Score";
}

console.log("Grade:", grade);
