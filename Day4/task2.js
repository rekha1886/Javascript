
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

const rl = createInterface({
    input: stdin,
    output: stdout
});

// Section 1: Data Model & State
const accounts = [
    {
        accountNumber: "1001",
        holderName: "Rohan Sharma",
        accountType: "savings",
        balance: 2500.0,
        isActive: true,
    },
];

// Helper function for user input
async function askQuestion(question) {
    return await rl.question(question);
}

// Find account using .find()
function findAccount(accounts, accountNumber) {
    return accounts.find(
        account => account.accountNumber === accountNumber
    );
}

// Process transactions
function processTransaction(account, type, amount) {

    // Validate account
    if (!account) {
        return "Account not found.";
    }

    // Validate positive amount for deposit and withdrawal
    if (type === "deposit" || type === "withdraw") {
        if (amount <= 0 || !Number.isFinite(amount)) {
            return "Amount must be greater than zero.";
        }

        // Check whether account is active
        if (!account.isActive) {
            return "Account is frozen. Transaction denied.";
        }
    }

    // Transaction switch
    switch (type) {

        case "deposit":
            account.balance += amount;

            return `Deposited $${amount.toFixed(2)} into ${account.accountNumber} (${account.holderName}). New balance: $${account.balance.toFixed(2)}.`;

        case "withdraw":
            if (account.balance >= amount) {
                account.balance -= amount;

                return `Withdrawn $${amount.toFixed(2)} from ${account.accountNumber}. New balance: $${account.balance.toFixed(2)}.`;
            } else {
                return "Insufficient funds.";
            }

        case "freeze":
            if (account.isActive) {
                account.isActive = false;
                return `Account ${account.accountNumber} has been frozen.`;
            } else {
                return "Account is already frozen.";
            }

        case "unfreeze":
            if (!account.isActive) {
                account.isActive = true;
                return `Account ${account.accountNumber} has been unfrozen.`;
            } else {
                return "Account is already active.";
            }

        default:
            return "Invalid transaction type.";
    }
}

// Filter accounts using .filter()
function getAccountsByStatus(accounts, activeOnly) {
    return accounts.filter(account =>
        account.isActive === activeOnly
    );
}

// Format statements using .map()
function formatAccountStatements(accounts, interestRate) {
    return accounts.map(account => {
        const interest = account.balance * interestRate;

        const status = account.isActive ? "ACTIVE" : "FROZEN";

        return `[${status}] #${account.accountNumber} | ${account.holderName} (${account.accountType}) | Balance: $${account.balance.toFixed(2)} | Est. Interest: $${interest.toFixed(2)}`;
    });
}

// Create a new account
async function createAccount() {
    console.log("\n--- Create Account ---");

    const accountNumber = (await askQuestion("Account number: ")).trim();

    // Check duplicate account number using .find()
    if (findAccount(accounts, accountNumber)) {
        console.log("Account number already exists.");
        return;
    }

    const holderName = (await askQuestion("Holder name: ")).trim();

    let accountType = (
        await askQuestion("Account type (savings/checking): ")
    ).toLowerCase().trim();

    if (accountType !== "savings" && accountType !== "checking") {
        console.log("Invalid account type.");
        return;
    }

    const balance = Number(
        await askQuestion("Initial balance: ")
    );

    if (!Number.isFinite(balance) || balance < 0) {
        console.log("Balance cannot be negative.");
        return;
    }

    if (accountNumber === "" || holderName === "") {
        console.log("Account number and holder name are required.");
        return;
    }

    const newAccount = {
        accountNumber,
        holderName,
        accountType,
        balance,
        isActive: true,
    };

    accounts.push(newAccount);

    console.log("Account created successfully!");
}

// Deposit money
async function depositMoney() {
    const accountNumber = (
        await askQuestion("Account number: ")
    ).trim();

    const account = findAccount(accounts, accountNumber);

    const amount = Number(
        await askQuestion("Deposit amount: ")
    );

    console.log(processTransaction(account, "deposit", amount));
}

// Withdraw money
async function withdrawMoney() {
    const accountNumber = (
        await askQuestion("Account number: ")
    ).trim();

    const account = findAccount(accounts, accountNumber);

    const amount = Number(
        await askQuestion("Withdraw amount: ")
    );

    console.log(processTransaction(account, "withdraw", amount));
}

// Freeze or unfreeze account
async function freezeUnfreezeAccount() {
    const accountNumber = (
        await askQuestion("Account number: ")
    ).trim();

    const account = findAccount(accounts, accountNumber);

    if (!account) {
        console.log("Account not found.");
        return;
    }

    if (account.isActive) {
        console.log(processTransaction(account, "freeze"));
    } else {
        console.log(processTransaction(account, "unfreeze"));
    }
}

// View account statements
function viewStatements() {
    console.log("\n--- Account Statements (3.5% Annual Interest) ---");

    const statements = formatAccountStatements(accounts, 0.035);

    if (statements.length === 0) {
        console.log("No accounts available.");
    } else {
        statements.forEach(statement => console.log(statement));
    }
}

// Filter accounts
async function filterAccounts() {
    console.log("\n1. Active Accounts");
    console.log("2. Frozen Accounts");

    const choice = await askQuestion("Choose filter: ");

    let filteredAccounts;

    if (choice === "1") {
        filteredAccounts = getAccountsByStatus(accounts, true);
    } else if (choice === "2") {
        filteredAccounts = getAccountsByStatus(accounts, false);
    } else {
        console.log("Invalid filter option.");
        return;
    }

    console.log("\n--- Filtered Accounts ---");

    if (filteredAccounts.length === 0) {
        console.log("No accounts found.");
    } else {
        filteredAccounts.forEach(account => {
            console.log(
                `#${account.accountNumber} | ${account.holderName} | ${account.accountType} | Balance: $${account.balance.toFixed(2)}`
            );
        });
    }
}

// Main CLI
async function runBankCli() {
    console.log("=== Bank Management CLI ===");

    let running = true;

    while (running) {
        console.log("\n1. Create Account");
        console.log("2. Deposit");
        console.log("3. Withdraw");
        console.log("4. Freeze / Unfreeze Account");
        console.log("5. View Account Statements");
        console.log("6. Filter Accounts by Status");
        console.log("0. Exit");

        const choice = await askQuestion("\nChoose an option: ");

        switch (choice) {
            case "1":
                await createAccount();
                break;

            case "2":
                await depositMoney();
                break;

            case "3":
                await withdrawMoney();
                break;

            case "4":
                await freezeUnfreezeAccount();
                break;

            case "5":
                viewStatements();
                break;

            case "6":
                await filterAccounts();
                break;

            case "0":
                console.log("Thank you for using Bank Management CLI!");
                running = false;
                break;

            default:
                console.log("Invalid option. Please try again.");
        }
    }

    rl.close();
}

// Start application
runBankCli();
