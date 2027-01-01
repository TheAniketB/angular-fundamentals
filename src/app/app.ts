import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Welcome } from './components/welcome/welcome';
import { StudentCard } from './components/student-card/student-card';
import { TypescriptBasics } from './components/typescript-basics/typescript-basics';
import {ClassesDemo} from './components/classes-demo/classes-demo';
import { BankAccount } from './models/bankAccount';
import { AccessModifiers } from './components/access-modifiers/access-modifiers';

@Component({
  imports: [RouterOutlet, Welcome, StudentCard, TypescriptBasics, ClassesDemo, AccessModifiers],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-fundamentals');
}
