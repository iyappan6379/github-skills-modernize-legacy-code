const readline = require('readline');

// Data layer (converted from data.cob): holds the shared account balance.
let balance = 1000.00;

function readBalance() {
  return balance;
}

function writeBalance(newBalance) {
  balance = newBalance;
  return balance;
}

// Operations layer (converted from operations.cob).
function credit(amount) {
  if (!amount || amount <= 0) {
    console.log('Invalid amount.');
    return readBalance();
  }
  writeBalance(readBalance() + amount);
  console.log(`Credited ${amount.toFixed(2)}. Current balance: ${readBalance().toFixed(2)}`);
  return readBalance();
}

function debit(amount) {
  if (!amount || amount <= 0) {
    console.log('Invalid amount.');
    return readBalance();
  }
  if (amount > readBalance()) {
    console.log('Insufficient funds.');
    return readBalance();
  }
  writeBalance(readBalance() - amount);
  console.log(`Debited ${amount.toFixed(2)}. Current balance: ${readBalance().toFixed(2)}`);
  return readBalance();
}

function total() {
  console.log(`Current balance: ${readBalance().toFixed(2)}`);
  return readBalance();
}

// Main program (converted from main.cob): interactive menu.
function main() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const menu = () => {
    console.log('\nMergington High School Accounting');
    console.log('1. Credit account');
    console.log('2. Debit account');
    console.log('3. View balance');
    console.log('4. Exit');
    rl.question('Enter your choice: ', (choice) => {
      if (choice === '1' || choice === '2') {
        rl.question('Enter amount: ', (value) => {
          const amount = parseFloat(value);
          if (choice === '1') credit(amount); else debit(amount);
          menu();
        });
      } else if (choice === '3') {
        total();
        menu();
      } else if (choice === '4') {
        console.log('Goodbye.');
        rl.close();
      } else {
        console.log('Invalid option.');
        menu();
      }
    });
  };
  menu();
}

if (require.main === module) {
  main();
}

module.exports = { credit, debit, total, readBalance, writeBalance };
