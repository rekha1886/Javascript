// Grade Calculator:  implement a system that assign a letter grade (A,B,C,D,F) based on a numerical score input by the user. Use an if-elif-else ladder to handle ranges (EventTarget. 90-100 for A, 80-89 for B, 70-79 for C, 60-69 for D, and below 60 for F) and ensure the output handles scores outside the 0-100 range as invalid input.
function calculateGrade(score) {
    if (score < 0 || score > 100) {
        return "Invalid input. Please enter a score between 0 and 100.";
    } else if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}
const score = 90; // Example score
const grade = calculateGrade(score);
console.log(`The grade for a score of ${score} is: ${grade}`);  