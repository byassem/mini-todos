import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todo, TodosService } from '../../core/todos.service';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todos.html',
  styleUrl: './todos.scss',
})
export class Todos implements OnInit {
  private api = inject(TodosService);

  draft = '';
  // état local réactif
  todos = signal<Todo[]>([]);
  error = '';

  ngOnInit() {
    this.api.list(10).subscribe({
      next: (list) => this.todos.set(list),
      error: (e) => {
        this.error = 'Chargement impossible';
        console.error(e);
      },
    });
  }

  onAdd() {
    const title = this.draft.trim();
    if (!title) return;

    this.api.add(title).subscribe({
      next: (created) => {
        // 🔑 Optimistic update : on insère localement
        this.todos.update((list) => [created, ...list]);
        this.draft = '';
      },
      error: (e) => {
        this.error = 'Ajout impossible';
        console.error(e);
      },
    });
  }
}
