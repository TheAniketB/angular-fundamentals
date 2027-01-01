import { Component } from '@angular/core';
import { Product } from '../../models/products';
import { Cars } from '../../models/cars';

@Component({
  imports: [],
  selector: 'app-classes-demo',
  styleUrl: './classes-demo.css',
  templateUrl: './classes-demo.html',
})
export class ClassesDemo {
  // car1 = new Cars()

  // car2 = new Cars()
  // car2.name = 'Tesla'
  // car2.model = 'ex300'
  // car2.year = 2026

  // car1.carDetails()
  // car2.carDetails()

  
  product1 = new Product('laptop', 2, 50000);
  product2 = new Product('mouse', 5, 15000);
  
  constructor() {
    this.product1.calculateTotal()
    this.product2.calculateTotal()
  }
  
}
