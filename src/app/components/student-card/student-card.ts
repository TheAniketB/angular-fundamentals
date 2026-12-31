import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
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

  imageUrl = 'https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg?semt=ais_hybrid&w=740&q=80'
  isDisabled = true

  message = ''
  showMessage() {
    this.message = "You clicked the Button!"
  }

  counter = 0
  increment() {
    this.counter++
  }
  decrement() {
    this.counter--
  }

  
}
