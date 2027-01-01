export class BankAccount {
    public accountHolder : string
    private balance : number
    protected branchName : string

    constructor(accountHolder : string, balance : number, branchName : string) {
        this.accountHolder = accountHolder
        this.balance = balance
        this.branchName = branchName
    }
    showBalance(): void {
        console.log(this.balance);
    }
    showAccountHolder() : void {
        console.log(this.accountHolder);
    }
}
export class SavingAccount extends BankAccount {
    displayBranchName() : void {
        console.log(this.branchName);  
    }
}