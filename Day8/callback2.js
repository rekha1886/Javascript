
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

// 1. Success callback
function onSuccess() {
    console.log("Hello This Process is success");
}

// 2. Error callback
function onError() {
    console.log("Server Error");
}

// 3. Finish callback
function onFinish() {
    console.log("Completed");
}

// 4. Check whether number is prime
function isPrime(num) {

    if (num <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {

        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

// 5. Main function with three callbacks
function runcallbacks(cb1, cb2, cb3, num) {

    console.log("Process started...");
    console.log("Waiting for 10 seconds...");

    // Wait for 10 seconds
    setTimeout(() => {

        if (isPrime(num)) {
            cb1();
        } else {
            cb2();
        }

        console.log("Waiting for 7 seconds...");

        // Wait for another 7 seconds
        setTimeout(() => {
            cb3();
            rl.close();
        }, 7000);

    }, 10000);
}

// 6. Get input from user
async function start() {

    const num = Number(
        await rl.question("Enter a number: ")
    );

    // Pass all three callback functions
    runcallbacks(onSuccess, onError, onFinish, num);
}

start();
