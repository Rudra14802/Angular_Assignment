import { Component, OnInit } from '@angular/core';
import { ApiService, Post } from '../../services/api.service';

@Component({
  selector: 'app-api-data',
  template: `
    <section class="container stack">
      <h1 class="hero">API Data from JSONPlaceholder</h1>
      <p class="muted">This page demonstrates consuming data from a public API.</p>

      <div class="stack-sm">
        <button (click)="loadPosts()" class="btn">Load Posts</button>
        <span *ngIf="loading" class="loading">Loading…</span>
      </div>

      <ng-container *ngIf="!loading">
        <div *ngIf="posts.length > 0; else empty" class="grid cards">
          <article class="card post-card" *ngFor="let post of posts.slice(0, 10)">
            <h3>{{ post.title }}</h3>
            <p>{{ post.body }}</p>
            <div class="post-meta">User ID: {{ post.userId }} • Post ID: {{ post.id }}</div>
          </article>
        </div>
        <ng-template #empty>
          <div class="card center" style="min-height: 120px;">
            <div class="stack-sm" style="text-align:center;">
              <h2>No posts loaded</h2>
              <p class="muted">Click <strong>Load Posts</strong> to fetch sample data.</p>
            </div>
          </div>
        </ng-template>
      </ng-container>
    </section>
  `
  // ⬆️ No `styles:` or `styleUrls:` — we use global styles from styles.scss
})
export class ApiDataComponent implements OnInit {
  posts: Post[] = [];
  loading = false;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.loading = true;
    this.apiService.getPosts().subscribe({
      next: (posts) => {
        this.posts = posts;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading posts:', error);
        this.loading = false;
      }
    });
  }
}
