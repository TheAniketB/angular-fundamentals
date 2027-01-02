import { Component } from '@angular/core';
import { Employee } from '../../models/employee';

@Component({
  imports: [],
  selector: 'app-encapsulation-demo',
  styleUrl: './encapsulation-demo.css',
  templateUrl: './encapsulation-demo.html',
})
export class EncapsulationDemo {
  employee1 = new Employee()

  constructor() {
    console.log(this.employee1.employeeName);

  }
  name : string = this.employee1.employeeName



  displayCurrentSalary() : void {
    this.employee1.showSalary()
  }

  giveRaise() : void {
    this.employee1.increaseSalary(2500)
  }
  displayEmployee() : void {
    this.employee1.showEmployeeName()
  }
  
}
