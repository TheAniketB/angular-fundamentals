export class Employee {
    public employeeName : string = "aniket"
    private salary : number = 30000
    protected department : string = "Development"

    increaseSalary(amount : number): void {
        if (amount > 0) {
            this.salary += amount
            console.log(`congrats! Now your salary is ${this.salary}`);
        } else {
            console.log("salary cannot be negative");
            
        }
    }

    showSalary(): void {
        console.log(`your current salary is ${this.salary}`);
        
    }
    showEmployeeName(): void {
        console.log(`Employee Name :- ${this.employeeName}`);
        
    }
}