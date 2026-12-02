// //Bank management system
// // const user = [{id :1, name:"Kishor"}]
// // const banks = [
// //     {bank1, }
// // ]

// //one user can be on multible bank
// //one bank can have multiple users
// //create account <--crate bank,
// //user will fill kyc form
// //deposit money(deposit money to all bank once or one at a time)
// //withdraw one at a time
// // delete account one at a time (user will not be deleted only bank account will be deleted)


import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

let bank = [{id:1, name:"SBI"}]
const users = []
function createBank(args) {
    bank = [...bank, args]
}
function ViewOneBank(id){
    return bank.find((element) => element.id == id);
}
function viewBank() {
    bank.forEach((element) => {
        console.log("ID",element.id)
    })
}
function updateBank(name,email){
   bank = bank.map((element)=>{ return({ ...element, name:name, email:email })})
}

function deleteBank(id){
    bank = bank.filter(element => element.id === id)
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
viewBank();
break;

// VIEW ONE BANK
case "3": {
const id = Number(await rl.question("Enter Bank ID: "));

ViewOneBank(id);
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

