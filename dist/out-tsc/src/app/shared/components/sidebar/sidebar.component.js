import { __decorate } from "tslib";
import { Component } from '@angular/core';
let SidebarComponent = class SidebarComponent {
    constructor(authService, router) {
        this.authService = authService;
        this.router = router;
        this.currentUser = null;
        this.isAdmin = false;
    }
    ngOnInit() {
        this.authService.authState$.subscribe((state) => {
            this.currentUser = state.user;
            this.isAdmin = state.user?.role === 'Admin';
        });
    }
    logout() {
        this.authService.logout();
    }
};
SidebarComponent = __decorate([
    Component({
        selector: 'app-sidebar',
        template: `
    <nav class="sidebar">
      <div class="sidebar-logo">NEX<span>US</span></div>

      <div class="sidebar-nav">
        <div class="nav-section-label">Main</div>

        <a class="nav-item" routerLink="/dashboard" routerLinkActive="active">
          <span class="nav-icon">⬡</span> Dashboard
        </a>
        <a class="nav-item" routerLink="/records" routerLinkActive="active">
          <span class="nav-icon">◈</span> Records
        </a>
        <a class="nav-item" routerLink="/profile" routerLinkActive="active">
          <span class="nav-icon">◉</span> My Profile
        </a>

        <ng-container *ngIf="isAdmin">
          <div class="nav-section-label" style="margin-top:8px">Administration</div>
          <a class="nav-item" routerLink="/admin/users" routerLinkActive="active">
            <span class="nav-icon">◫</span> User Management
          </a>
        </ng-container>
      </div>

      <div class="sidebar-user" *ngIf="currentUser">
        <div class="user-avatar">{{ currentUser.avatar }}</div>
        <div class="user-info">
          <div class="user-name">{{ currentUser.name }}</div>
          <div class="user-role">{{ currentUser.role }}</div>
        </div>
        <button class="btn-logout" (click)="logout()" title="Logout">⏻</button>
      </div>
    </nav>
  `,
    })
], SidebarComponent);
export { SidebarComponent };
//# sourceMappingURL=sidebar.component.js.map