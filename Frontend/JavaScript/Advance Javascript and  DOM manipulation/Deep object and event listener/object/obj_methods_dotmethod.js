// A method is a function stored inside an object. Use dot notation to access both properties and methods.
const bankAccount = {
  accountHolder: "Rahul",
  balance: 5000,

  showBalance: function () {
    console.log(`${this.accountHolder}'s balance is ₹${this.balance}`);
  },

  deposit: function (amount) {
    this.balance = this.balance + amount;
    console.log(`₹${amount} added successfully.`);
  }
};

// Dot notation: read a property
console.log(bankAccount.accountHolder); // Rahul

// Dot notation: call a method
bankAccount.showBalance();

bankAccount.deposit(2000);
bankAccount.showBalance(); // Rahul's balance is ₹7000

// this.balance means “the balance property of this object.”