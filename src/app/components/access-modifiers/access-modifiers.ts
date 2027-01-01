import { Component } from '@angular/core';
import { BankAccount, SavingAccount } from '../../models/bankAccount';

@Component({
  imports: [],
  selector: 'app-access-modifiers',
  styleUrl: './access-modifiers.css',
  templateUrl: './access-modifiers.html',
})
export class AccessModifiers {
  // bankAccount1 = new BankAccount("Aniket", 10000, 'Thane')
  savingAccount1 = new SavingAccount("Heena", 64000, "kalamboli")
  
  constructor() {
    console.log(this.savingAccount1.accountHolder);
    
    this.savingAccount1.showAccountHolder()
    this.savingAccount1.showBalance()
    this.savingAccount1.displayBranchName()

  }
}
