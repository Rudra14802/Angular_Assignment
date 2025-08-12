import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-form-page',
  template: `
    <main class="container stack">
      <header class="stack-sm" style="text-align:center;">
        <h1 class="hero">Add New Todo</h1>
        <p class="muted">Create a task with title, optional description, and a priority level.</p>
      </header>

      <section class="card">
        <form [formGroup]="todoForm" (ngSubmit)="onSubmit()" class="stack">
          <!-- Title -->
          <div class="stack-sm">
            <label for="title"><strong>Todo Title *</strong></label>
            <input
              id="title"
              type="text"
              class=""
              formControlName="title"
              [attr.aria-invalid]="todoForm.get('title')?.invalid && todoForm.get('title')?.touched"
              placeholder="e.g., Submit assignment"
            />
            <small class="muted" *ngIf="!todoForm.get('title')?.touched">Min 3 characters.</small>
            <div *ngIf="todoForm.get('title')?.invalid && todoForm.get('title')?.touched" class="muted" style="color: var(--danger);">
              <span *ngIf="todoForm.get('title')?.errors?.['required']">Title is required.</span>
              <span *ngIf="todoForm.get('title')?.errors?.['minlength']">Title must be at least 3 characters.</span>
            </div>
          </div>

          <!-- Description -->
          <div class="stack-sm">
            <label for="description"><strong>Description</strong></label>
            <textarea
              id="description"
              rows="3"
              class=""
              formControlName="description"
              [attr.aria-invalid]="todoForm.get('description')?.invalid && todoForm.get('description')?.touched"
              placeholder="Optional details…"
            ></textarea>
            <div *ngIf="todoForm.get('description')?.invalid && todoForm.get('description')?.touched" class="muted" style="color: var(--danger);">
              <span *ngIf="todoForm.get('description')?.errors?.['maxlength']">Description cannot exceed 200 characters.</span>
            </div>
          </div>

          <!-- Priority -->
          <div class="stack-sm">
            <label for="priority"><strong>Priority *</strong></label>
            <select
              id="priority"
              class=""
              formControlName="priority"
              [attr.aria-invalid]="todoForm.get('priority')?.invalid && todoForm.get('priority')?.touched"
            >
              <option value="">Select Priority</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <div *ngIf="todoForm.get('priority')?.invalid && todoForm.get('priority')?.touched" class="muted" style="color: var(--danger);">
              <span *ngIf="todoForm.get('priority')?.errors?.['required']">Priority is required.</span>
            </div>
          </div>

          <button type="submit" class="btn" [disabled]="todoForm.invalid">
            Add Todo
          </button>
        </form>
      </section>

      <section *ngIf="submitted" class="card center">
        <div class="stack-sm" style="text-align:center;">
          <h2>Todo added successfully!</h2>
          <p class="muted">
            <a routerLink="/home">View all todos</a>
          </p>
        </div>
      </section>
    </main>
  `
  // No component-scoped styles — all styling comes from global styles.scss
})
export class FormPageComponent implements OnInit {
  todoForm: FormGroup;
  submitted = false;

  constructor(
    private fb: FormBuilder,
    private todoService: TodoService
  ) {
    this.todoForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.maxLength(200)]],
      priority: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.todoForm.valid) {
      const { title, priority } = this.todoForm.value;
      const todoTitle = `${title} (${priority} priority)`;

      this.todoService.addTodo(todoTitle);
      this.todoForm.reset();
      this.submitted = true;

      setTimeout(() => (this.submitted = false), 3000);
    }
  }
}
