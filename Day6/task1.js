//Leap Year Checker: Write a program that detrmines if a given year is leap year. The logic must check if the year is divisible by 4, but not by 100, unless it is also divisible by 400. This tests multiple conditional checks using if, elif, and else.

function isLeapYear(year) {
    if (year % 4 === 0) {
        if (year % 100 === 0) {
            return year % 400 === 0;
        }
        return true;
    }
    return false;
}   
const year = 2024; // Example year
if (isLeapYear(year)) {
    console.log(`${year} is a leap year.`);
} else {
    console.log(`${year} is not a leap year.`);
}   