import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-student-card',
  styleUrl: './student-card.css',
  templateUrl: './student-card.html',
})
export class StudentCard {
  studentName = 'Aniket'
  studentAge = 23
  courseName = 'Angular'
  isLearning = true

  firstNumber = 10
  secondNumber = 20
}
