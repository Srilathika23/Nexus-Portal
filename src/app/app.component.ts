import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-root">
      <!-- Global toast notifications -->
      <app-toast></app-toast>

      <!-- Shell layout: sidebar + topbar only shown when authenticated -->
      <ng-container *ngIf="isAuthenticated">
        <app-sidebar></app-sidebar>
        <div class="main-wrapper">
          <app-topbar></app-topbar>
          <main class="page-content">
            <router-outlet></router-outlet>
          </main>
        </div>
      </ng-container>

      <!-- Public layout: just router outlet (login page) -->
      <ng-container *ngIf="!isAuthenticated">
        <router-outlet></router-outlet>
      </ng-container>
    </div>
  `,
})
export class AppComponent implements OnInit {
  isAuthenticated = false;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Subscribe to auth state — reactively show/hide shell
    this.authService.authState$.subscribe((state) => {
      this.isAuthenticated = state.isAuthenticated;

      // Redirect authenticated user away from login
      if (state.isAuthenticated && this.router.url === '/login') {
        this.router.navigate(['/dashboard']);
      }
    });
  }
}
