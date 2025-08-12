import { Component, OnInit } from '@angular/core';
import { TodoService, Todo } from '../../services/todo.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-home',
  template: `
    <main class="container stack">
      <header class="stack-sm" style="text-align:center;">
        <h1 class="hero">Welcome to Todo App</h1>
        <p class="muted">Track tasks with a clean, minimal interface.</p>
      </header>

      <section class="card stack">
        <h2>Your Todos</h2>

        <ng-container *ngIf="(todos$ | async) as todos">
          <div *ngIf="todos.length > 0; else empty" class="stack">
            <div class="card" *ngFor="let todo of todos; trackBy: trackById" 
                 style="display:flex; align-items:center; gap:.75rem;">
              <!-- Keep basic checkbox -->
              <input
                type="checkbox"
                [checked]="todo.completed"
                (change)="toggleTodo(todo.id)"
              />

              <!-- Title -->
              <span
                [style.textDecoration]="todo.completed ? 'line-through' : 'none'"
                [class.muted]="todo.completed"
                style="flex:1;"
              >
                {{ todo.title }}
              </span>

              <!-- Delete button -->
              <button class="btn ghost-danger" (click)="deleteTodo(todo.id)">
                Delete
              </button>
            </div>
          </div>

          <ng-template #empty>
            <div class="card center" style="min-height: 120px;">
              <div class="stack-sm" style="text-align:center;">
                <h3>No todos yet</h3>
                <p class="muted">Add your first task from the “Add New Todo” page.</p>
              </div>
            </div>
          </ng-template>
        </ng-container>
      </section>
    </main>
  `
})
export class HomeComponent implements OnInit {
  todos$: Observable<Todo[]>;

  constructor(private todoService: TodoService) {
    this.todos$ = this.todoService.todos$;
  }

  ngOnInit(): void {}

  toggleTodo(id: number): void {
    this.todoService.toggleTodo(id);
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id);
  }

  trackById(index: number, item: Todo) { return item.id; }
}
