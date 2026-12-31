import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Welcome } from './components/welcome/welcome';
import { StudentCard } from './components/student-card/student-card';
import { TypescriptBasics } from './components/typescript-basics/typescript-basics';

@Component({
  imports: [RouterOutlet, Welcome, StudentCard, TypescriptBasics],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-fundamentals');
}
