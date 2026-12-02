// one user can be on multiple bank
// one bank can have multiple users
// crate account <-- crate bank,
// user will fill kyc form
// deposit mony ( deposit mony to all bank once or one at a time)
// withdraw one at a time
// delete account one at a time ( user will not be deleted only bank account )



import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

// Initially, no banks exist.
let banks = [];

// =================================
// 1. CREATE BANK
// =================================

function createBank(args) {

// Check if bank ID already exists.
const existingBank = banks.find(element => element.id === args.id);

if (existingBank) {
console.log("Bank ID already exists!");
return;
}

// Add new bank to existing array.
banks = [...banks, args];

console.log("Bank created successfully!");
}

// =================================
// 2. VIEW ONE BANK
// =================================

function viewOneBank(id) {

const bank = banks.find(element => element.id === id);

if (!bank) {
console.log("Bank not found!");
return;
}

console.log(bank);
}

// =================================
// 3. VIEW ALL BANKS
// =================================

function viewBanks() {

if (banks.length === 0) {
console.log("No banks available!");
return;
}

banks.forEach(element => {
console.log("ID:", element.id, "Name:", element.name);
});
}

// =================================
// 4. UPDATE BANK
// =================================

function updateBank(id, name) {

const existingBank = banks.find(element => element.id === id);

if (!existingBank) {
console.log("Bank not found!");
return;
}

banks = banks.map(element => {
if (element.id === id) {
return { ...element, name: name };
}
return element;
});

console.log("Bank updated successfully!");
}

// =================================
// 5. DELETE BANK
// =================================

function deleteBank(id) {

const existingBank = banks.find(element => element.id === id);

if (!existingBank) {
console.log("Bank not found!");
return;
}

banks = banks.filter(element => element.id !== id);

console.log("Bank deleted successfully!");
}

// =================================
// 6. MAIN MENU WITH SWITCH
// =================================

async function main() {

let condition = "";

while (condition !== "6") {

console.log("\n====== BANK MANAGEMENT SYSTEM ======");
console.log("1. Create Bank");
console.log("2. View All Banks");
console.log("3. View One Bank");
console.log("4. Update Bank");
console.log("5. Delete Bank");
console.log("6. Exit");

condition = await rl.question("Enter your choice: ");

switch (condition) {

// CREATE BANK
case "1": {
const id = Number(await rl.question("Enter Bank ID: "));
const name = await rl.question("Enter Bank Name: ");

createBank({ id, name });
break;
}

// VIEW ALL BANKS
case "2":
viewBanks();
break;

// VIEW ONE BANK
case "3": {
const id = Number(await rl.question("Enter Bank ID: "));

viewOneBank(id);
break;
}

// UPDATE BANK
case "4": {
const id = Number(await rl.question("Enter Bank ID: "));
const name = await rl.question("Enter New Bank Name: ");

updateBank(id, name);
break;
}

// DELETE BANK
case "5": {
const id = Number(await rl.question("Enter Bank ID: "));

deleteBank(id);
break;
}

// EXIT
case "6":
console.log("Thank you for using Bank Management System!");
break;

// INVALID INPUT
default:
console.log("Invalid choice! Please try again.");
}
}

rl.close();
}

// Start application
main();