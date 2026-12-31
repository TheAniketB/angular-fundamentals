import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-typescript-basics',
  styleUrl: './typescript-basics.css',
  templateUrl: './typescript-basics.html',
})
export class TypescriptBasics {
  studentName: string = 'Aniket';
  studentAge: number = 23;
  isLearning: boolean = true;
  marks: number = 85.5;
  course: string = 'Full Stack Development';

  getStudentName(): string {
    return this.studentName;
  }

  calculateBonusMarks(): number {
    return this.marks + 5;
  }

  isEligible(): boolean {
    return this.marks >= 40;
  }

  displayMessage(): void {
    console.log('Student information displayed');
  }

  //using ngModel
  studentMarks: number = 0;
  resultMessage: string = '';
  isPassed(): void {
    if (this.studentMarks >= 35) {
      this.resultMessage = "you're passed";
    } else {
      this.resultMessage = "you're failed";
    }
  }
  calculateTotal(a: number, b: number): number {
    return a+b
  }

  checkEligibility(marks: number): boolean {
    return marks>=35
  }
}
