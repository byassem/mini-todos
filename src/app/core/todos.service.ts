import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export type Todo = { id: number; title: string; completed: boolean; userId?: number };

@Injectable({ providedIn: 'root' })
export class TodosService {
  private base = 'https://jsonplaceholder.typicode.com/todos';
  private _httpClient = inject(HttpClient);

  list(limit = 10) {
    return this._httpClient.get<Todo[]>(`${this.base}?_limit=${limit}`);
  }

  add(title: string) {
    return this._httpClient.post<Todo>(this.base, {
      title,
      completed: false,
      userId: 1,
    });
  }

  update(todo: Todo) {
    return this._httpClient.put<Todo>(`${this.base}/${todo.id}`, todo);
  }

  remove(id: number) {
    return this._httpClient.delete(`${this.base}/${id}`);
  }
}
