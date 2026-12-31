import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-typescript-basics',
  styleUrl: './typescript-basics.css',
  templateUrl: './typescript-basics.html',
})
export class TypescriptBasics {
  studentName : string = 'Aniket'
  studentAge : number = 23
  isLearning : boolean = true
  marks : number = 85.5
  course : string = 'Full Stack Development'
}
