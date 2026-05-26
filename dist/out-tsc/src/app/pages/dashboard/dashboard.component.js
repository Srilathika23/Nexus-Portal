import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
let DashboardComponent = class DashboardComponent {
    constructor(authService, recordsService, toastService) {
        this.authService = authService;
        this.recordsService = recordsService;
        this.toastService = toastService;
        this.currentUser = null;
        this.isAdmin = false;
        this.stats = null;
        this.isLoading = false;
        this.greeting = '';
        this.destroy$ = new Subject();
    }
    ngOnInit() {
        // Set time-based greeting
        const h = new Date().getHours();
        const name = this.authService.currentUser?.name?.split(' ')[0] ?? '';
        this.greeting =
            (h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening') +
                `, ${name} 👋`;
        // Subscribe to auth state
        this.authService.authState$.pipe(takeUntil(this.destroy$)).subscribe((state) => {
            this.currentUser = state.user;
            this.isAdmin = state.user?.role === 'Admin';
        });
        // Subscribe to records loading state
        this.recordsService.loading$.pipe(takeUntil(this.destroy$)).subscribe((loading) => {
            this.isLoading = loading;
        });
        // Subscribe to stats observable — auto-updates when records are fetched
        this.recordsService.stats$.pipe(takeUntil(this.destroy$)).subscribe((stats) => {
            this.stats = stats;
        });
        // Async: fetch records on dashboard init (non-blocking)
        // Uses RecordsService which returns an Observable
        if (!this.recordsService.getSnapshot().length) {
            this.recordsService.fetchAll(0).pipe(takeUntil(this.destroy$)).subscribe({
                error: (err) => this.toastService.error(`Failed to load data: ${err.error?.error}`),
            });
        }
    }
    ngOnDestroy() {
        // Unsubscribe all to prevent memory leaks
        this.destroy$.next();
        this.destroy$.complete();
    }
    formatLastLogin(lastLogin) {
        if (!lastLogin)
            return 'First login';
        return new Date(lastLogin).toLocaleString();
    }
};
DashboardComponent = __decorate([
    Component({
        selector: 'app-dashboard',
        template: `
    <div class="page-header">
      <h2>{{ greeting }}</h2>
      <p>Here's an overview of your workspace and recent activity.</p>
    </div>

    <!-- User Detail Card -->
    <div class="user-detail-card" *ngIf="currentUser">
      <div class="user-detail-avatar">{{ currentUser.avatar }}</div>
      <div class="user-detail-info">
        <div class="user-detail-name">{{ currentUser.name }}</div>
        <div style="display:flex;gap:10px;align-items:center;margin-top:4px">
          <span class="role-badge" [class.admin]="isAdmin" [class.user]="!isAdmin">
            {{ currentUser.role }}
          </span>
          <span style="font-size:12px;color:var(--text-dim)">{{ currentUser.department }}</span>
        </div>
        <div class="user-detail-meta">
          <div class="user-detail-field">
            <span class="lbl">User ID</span>
            <span class="val">{{ currentUser.userId }}</span>
          </div>
          <div class="user-detail-field">
            <span class="lbl">Email</span>
            <span class="val">{{ currentUser.email }}</span>
          </div>
          <div class="user-detail-field">
            <span class="lbl">Joined</span>
            <span class="val">{{ currentUser.joinedDate }}</span>
          </div>
          <div class="user-detail-field">
            <span class="lbl">Last Login</span>
            <span class="val">{{ formatLastLogin(currentUser.lastLogin) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Stats Grid — populated from RecordsService observable -->
    <div class="stats-grid" *ngIf="stats; else statsLoading">
      <div class="stat-card green">
        <div class="stat-icon">✓</div>
        <div class="stat-label">Completed</div>
        <div class="stat-num">{{ stats.completed }}</div>
        <div class="stat-sub">records closed</div>
      </div>
      <div class="stat-card blue">
        <div class="stat-icon">◌</div>
        <div class="stat-label">In Progress</div>
        <div class="stat-num">{{ stats.inProgress }}</div>
        <div class="stat-sub">active items</div>
      </div>
      <div class="stat-card yellow">
        <div class="stat-icon">⧗</div>
        <div class="stat-label">Pending</div>
        <div class="stat-num">{{ stats.pending }}</div>
        <div class="stat-sub">awaiting action</div>
      </div>
      <div class="stat-card pink">
        <div class="stat-icon">$</div>
        <div class="stat-label">Total Value</div>
        <div class="stat-num">\${{ stats.totalValue | number }}</div>
        <div class="stat-sub">portfolio</div>
      </div>
    </div>

    <!-- Stats loading skeleton -->
    <ng-template #statsLoading>
      <div class="loading-panel" *ngIf="isLoading">
        <div class="loading-ring"></div>
        <div class="loading-text">Loading dashboard data…</div>
      </div>
    </ng-template>

    <!-- Access notice -->
    <div class="access-notice" *ngIf="!isLoading && stats">
      <span class="font-mono" style="font-size:12px;color:var(--text-dim)">
        Access level: {{ currentUser?.role }} —
        Showing {{ stats.total }} records
        <ng-container *ngIf="isAdmin"> (including admin-only)</ng-container>
      </span>
    </div>
  `,
    })
], DashboardComponent);
export { DashboardComponent };
//# sourceMappingURL=dashboard.component.js.map