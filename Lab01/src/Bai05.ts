class BankAccount{
    balance: number;

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`Deposited: ${amount}, New Balance: ${this.balance}`);
    }
    withdraw(amount: number): void {
        if (amount > this.balance) {
            console.log(`Insufficient funds. Current Balance: ${this.balance}`);
        } else {
            this.balance -= amount;
            console.log(`Withdrew: ${amount}, New Balance: ${this.balance}`);
        }
    }
    displayBalance(): void {
        console.log(`Current Balance: ${this.balance}`);
    }
}