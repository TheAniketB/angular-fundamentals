export class Cars {
  name : string = 'wagonR'
  model : string = 'www2'
  year : number = 2016

  carDetails() : void {
    console.log(`${this.name} ${this.model} was launched in the year ${this.year}`)
  }
}