// for single student
// import readline from "node:readline";

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// // Function to get input from the user
// function askQuestion(question) {
//     return new Promise((resolve) => {
//         rl.question(question, resolve);
//     });
// }

// // Function 1: Calculate average using a for loop
// function calculateAverage(scores) {
//     let total = 0;

//     for (let i = 0; i < scores.length; i++) {
//         total += scores[i];
//     }

//     return total / scores.length;
// }

// // Function 2: Get letter grade using if / else
// function getLetterGrade(average) {
//     if (average >= 90) {
//         return "A";
//     } else if (average >= 80) {
//         return "B";
//     } else if (average >= 70) {
//         return "C";
//     } else if (average >= 60) {
//         return "D";
//     } else {
//         return "F";
//     }
// }

// // Function 3: Get honor status using switch
// function getHonorStatus(grade) {
//     switch (grade) {
//         case "A":
//             return "Summa Cum Laude";

//         case "B":
//             return "Magna Cum Laude";

//         case "C":
//             return "Good Standing";

//         case "D":
//             return "Academic Warning";

//         default:
//             return "Academic Probation";
//     }
// }

// // Function 4: Main evaluator
// async function runEvaluator() {
//     console.log("===== STUDENT EXAM EVALUATOR =====");
//     const name = await askQuestion("Enter student name: ");
// //     const numberOfStudents = Number(
// //     await askQuestion("Enter number of students: ")
// // );

// // const students = [];

// // for (let i = 0; i < numberOfStudents; i++) {

// //     // Keep your existing student input code here

// // }

//     // Get attendance percentage
//     let attendance;

//     while (true) {
//         attendance = Number(
//             await askQuestion("Enter attendance percentage (0-100): ")
//         );

//         if (
//             attendance >= 0 &&
//             attendance <= 100 &&
//             Number.isFinite(attendance)
//         ) {
//             break;
//         }

//         console.log("Invalid attendance! Enter a value from 0 to 100.");
//     }

//     // Get number of subjects
//     let numberOfSubjects;

//     while (true) {
//         numberOfSubjects = Number(
//             await askQuestion("Enter number of subjects: ")
//         );

//         if (
//             Number.isInteger(numberOfSubjects) &&
//             numberOfSubjects > 0
//         ) {
//             break;
//         }

//         console.log("Please enter a positive whole number.");
//     }

//     // Store subject scores in an array
//     const scores = [];

//     // Use a for loop to collect scores
//     for (let i = 0; i < numberOfSubjects; i++) {
//         let score;

//         while (true) {
//             score = Number(
//                 await askQuestion(
//                     `Enter score for subject ${i + 1} (0-100): `
//                 )
//             );

//             if (
//                 score >= 0 &&
//                 score <= 100 &&
//                 Number.isFinite(score)
//             ) {
//                 break;
//             }

//             console.log("Invalid score! Enter a value from 0 to 100.");
//         }

//         scores.push(score);
//     }

//     // Calculate average and grade
//     const average = calculateAverage(scores);
//     const grade = getLetterGrade(average);
//     const honorStatus = getHonorStatus(grade);

//     // Check pass/fail eligibility
//     let result;

//     if (attendance >= 75 && grade !== "F") {
//         result = "PASS";
//     } else {
//         result = "FAIL";
//     }

//     // Display final report
//     console.log("\n===== STUDENT REPORT =====");
//     console.log("Student Name: " + name);
//     console.log("Attendance: " + attendance + "%");
//     console.log("Number of Subjects: " + numberOfSubjects);
//     console.log("Scores: " + scores.join(", "));
//     console.log("Average: " + average.toFixed(2));
//     console.log("Letter Grade: " + grade);
//     console.log("Honor Status: " + honorStatus);
//     console.log("Final Result: " + result);

//     rl.close();
// }

// // Start the application
// runEvaluator();


//for multiple student

import readline from "node:readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}

// Calculate average using for loop
function calculateAverage(scores) {
    let total = 0;

    for (let i = 0; i < scores.length; i++) {
        total += scores[i];
    }

    return total / scores.length;
}

// Find letter grade using if / else
function getLetterGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F";
    }
}

// Find honor status using switch case
function getHonorStatus(grade) {
    switch (grade) {
        case "A":
            return "Summa Cum Laude";

        case "B":
            return "Magna Cum Laude";

        case "C":
            return "Good Standing";

        case "D":
            return "Academic Warning";

        case "F":
            return "Academic Probation";

        default:
            return "Unknown Grade";
    }
}

// Evaluate one student
async function evaluateStudent(studentNumber) {
    console.log(`\n===== STUDENT ${studentNumber} =====`);

    const name = await askQuestion("Enter student name: ");

    const attendance = Number(
        await askQuestion("Enter attendance percentage: ")
    );

    const numberOfSubjects = Number(
        await askQuestion("Enter number of subjects: ")
    );

    const scores = [];

    // Collect subject scores
    for (let i = 0; i < numberOfSubjects; i++) {
        const score = Number(
            await askQuestion(`Enter score for subject ${i + 1}: `)
        );

        scores.push(score);
    }

    const average = calculateAverage(scores);
    const grade = getLetterGrade(average);
    const honorStatus = getHonorStatus(grade);

    let result;

    if (attendance >= 75 && grade !== "F") {
        result = "PASS";
    } else {
        result = "FAIL";
    }

    // Return student report as an object
    return {
        name,
        attendance,
        scores,
        average,
        grade,
        honorStatus,
        result
    };
}

// Main function for the whole class
async function runEvaluator() {
    console.log("===== WHOLE CLASS EVALUATOR =====");

    const numberOfStudents = Number(
        await askQuestion("Enter number of students in class: ")
    );

    const students = [];

    // Collect information for all students
    for (let i = 0; i < numberOfStudents; i++) {
        const student = await evaluateStudent(i + 1);
        students.push(student);
    }

    // Print whole class report
    console.log("\n========== WHOLE CLASS REPORT ==========");

    let passedStudents = 0;
    let failedStudents = 0;

    for (let i = 0; i < students.length; i++) {
        const student = students[i];

        console.log(`\nStudent ${i + 1}: ${student.name}`);
        console.log("Attendance: " + student.attendance + "%");
        console.log("Scores: " + student.scores.join(", "));
        console.log("Average: " + student.average.toFixed(2));
        console.log("Letter Grade: " + student.grade);
        console.log("Honor Status: " + student.honorStatus);
        console.log("Result: " + student.result);

        if (student.result === "PASS") {
            passedStudents++;
        } else {
            failedStudents++;
        }
    }

    console.log("\n========== CLASS SUMMARY ==========");
    console.log("Total Students: " + students.length);
    console.log("Passed Students: " + passedStudents);
    console.log("Failed Students: " + failedStudents);

    rl.close();
}

runEvaluator();

