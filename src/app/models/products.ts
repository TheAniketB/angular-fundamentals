export class Product {
  productName : string;
  quantity : number
  price : number

  constructor(productName : string, quantity : number, price : number) {
    this.productName = productName
    this.quantity = quantity
    this.price = price
  }
  calculateTotal() {
    console.log(`Your total for item ${this.productName} is ${this.quantity*this.price}`);
    
  }
}