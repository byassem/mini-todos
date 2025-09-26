import { Component, signal } from '@angular/core';
import { Todos } from './features/todos/todos';

@Component({
  selector: 'app-root',
  imports: [Todos],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('mini-todos');
}
