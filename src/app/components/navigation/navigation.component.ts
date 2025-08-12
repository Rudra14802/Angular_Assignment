import { Component } from '@angular/core';

@Component({
  selector: 'app-navigation',
  template: `
    <header class="app-bar">
      <div class="container nav">
        <strong>Todo App</strong>

        <a routerLink="/home"
           routerLinkActive="active"
           [routerLinkActiveOptions]="{ exact: true }">
          Home
        </a>

        <a routerLink="/api-data" routerLinkActive="active">
          API Data
        </a>

        <a routerLink="/form" routerLinkActive="active">
          Add Todo
        </a>

        <span class="spacer"></span>

        <!-- optional theme toggle (works with data-theme on :root) -->
        <button class="theme-toggle" (click)="toggleTheme()" aria-label="Toggle theme">🌓</button>
      </div>
    </header>
  `
  // no styles — uses global styles.scss
})
export class NavigationComponent {
  toggleTheme() {
    const root = document.documentElement;
    root.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  }
}
