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

export class Electronics {
    brandName : string;
    productName : string;

    constructor(brandName : string, productType : string) {
        this.brandName = brandName
        this.productName = productType
    }

    displayMessage() : void {
        console.log(`Your brand is ${this.brandName} and product is ${this.productName}`);
    }
}
export class Model extends Electronics {
    modelNumber :  string;

    constructor(brandName : string, productType : string, modelNumber : string) {
        super(brandName, productType)
        this.modelNumber = modelNumber
    }

    override displayMessage(): void {
        console.log(`Your brand is ${this.brandName} and product is ${this.productName} and its modelNumber is ${this.modelNumber}`);
        
    }
}
export class SmartPhone extends Electronics {
    ram : number;
    storage : number;

    constructor(brandName : string, productType : string, ram : number, storage : number) {
        super(brandName, productType)
        this.ram = ram
        this.storage = storage
    }

    override displayMessage(): void {
        super.displayMessage()
        console.log(`it has ram of ${this.ram}GB and storage of ${this.storage}`);
    }
}