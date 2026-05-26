import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
let AdminUsersComponent = class AdminUsersComponent {
    constructor(userService, authService, toastService) {
        this.userService = userService;
        this.authService = authService;
        this.toastService = toastService;
        this.users = [];
        this.isLoading = false;
        this.selectedDelay = 0;
        this.showModal = false;
        this.modalMode = 'create';
        this.selectedUser = null;
        this.currentUserId = '';
        this.delayOptions = [
            { label: 'No delay', ms: 0 },
            { label: '2s', ms: 2000 },
            { label: '4s', ms: 4000 },
        ];
        this.destroy$ = new Subject();
    }
    ngOnInit() {
        this.currentUserId = this.authService.currentUser?.userId ?? '';
        // Subscribe to UserService observable — auto-updates on CRUD
        this.userService.users$.pipe(takeUntil(this.destroy$)).subscribe((users) => {
            this.users = users;
        });
        this.userService.loading$.pipe(takeUntil(this.destroy$)).subscribe((loading) => {
            this.isLoading = loading;
        });
        this.loadUsers();
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
    loadUsers() {
        this.userService.fetchAll(this.selectedDelay).pipe(takeUntil(this.destroy$)).subscribe({
            next: (res) => this.toastService.success(`${res.total} users loaded`),
            error: (err) => this.toastService.error(`Error: ${err.error?.error}`),
        });
    }
    setDelay(ms) {
        this.selectedDelay = ms;
        this.loadUsers();
    }
    openCreateModal() {
        this.modalMode = 'create';
        this.selectedUser = null;
        this.showModal = true;
    }
    openEditModal(user) {
        this.modalMode = 'edit';
        this.selectedUser = user;
        this.showModal = true;
    }
    onModalSave(payload) {
        this.showModal = false;
        if (payload.mode === 'create') {
            this.userService.create(payload.data).pipe(takeUntil(this.destroy$)).subscribe({
                next: (res) => this.toastService.success(`User "${res.user.name}" created`),
                error: (err) => this.toastService.error(err.error?.error ?? 'Create failed'),
            });
        }
        else {
            this.userService.update(payload.userId, payload.data).pipe(takeUntil(this.destroy$)).subscribe({
                next: (res) => {
                    this.toastService.success(`User "${res.user.name}" updated`);
                    // If editing own profile, refresh auth state
                    if (payload.userId === this.currentUserId) {
                        this.authService.refreshUser().subscribe();
                    }
                },
                error: (err) => this.toastService.error(err.error?.error ?? 'Update failed'),
            });
        }
    }
    deleteUser(user) {
        if (!confirm(`Delete user "${user.name}" (@${user.userId})? This cannot be undone.`))
            return;
        this.userService.delete(user.userId).pipe(takeUntil(this.destroy$)).subscribe({
            next: () => this.toastService.info(`User "${user.name}" deleted`),
            error: (err) => this.toastService.error(err.error?.error ?? 'Delete failed'),
        });
    }
    trackById(_i, u) { return u.id; }
};
AdminUsersComponent = __decorate([
    Component({
        selector: 'app-admin-users',
        template: `
    <div class="page-header">
      <h2>User Management</h2>
      <p>Create, update, and manage system users. Admin access only.</p>
    </div>

    <!-- Toolbar -->
    <div class="admin-toolbar">
      <div class="delay-controls" style="margin-bottom:0">
        <span class="delay-label">⟳ Simulate fetch delay:</span>
        <button
          *ngFor="let opt of delayOptions"
          class="delay-btn"
          [class.active]="selectedDelay === opt.ms"
          (click)="setDelay(opt.ms)"
        >
          {{ opt.label }}
        </button>
      </div>
      <button class="btn-add" (click)="openCreateModal()">+ New User</button>
    </div>

    <!-- Async progress bar -->
    <div class="async-bar-wrap" *ngIf="isLoading && selectedDelay > 0">
      <div class="async-bar-label">⟳ Fetching users… ({{ selectedDelay }}ms delay)</div>
      <div class="async-bar" [style.animation-duration]="selectedDelay + 'ms'"></div>
    </div>

    <!-- Loading spinner -->
    <div class="loading-panel" *ngIf="isLoading">
      <div class="loading-ring"></div>
      <div class="loading-text">Loading users…</div>
    </div>

    <!-- Users Grid -->
    <div class="users-grid" *ngIf="!isLoading">
      <div
        class="user-card"
        *ngFor="let u of users; trackBy: trackById"
        [id]="'card-' + u.userId"
      >
        <div class="card-header">
          <div class="card-avatar">{{ u.avatar }}</div>
          <div>
            <div class="card-name">{{ u.name }}</div>
            <div class="card-uid">&#64;{{ u.userId }}</div>
          </div>
        </div>
        <div class="card-fields">
          <div class="card-field">
            <span class="k">Email</span>
            <span class="v">{{ u.email }}</span>
          </div>
          <div class="card-field">
            <span class="k">Role</span>
            <span class="role-badge" [class.admin]="u.role === 'Admin'" [class.user]="u.role !== 'Admin'"
              style="font-size:10px;padding:2px 8px">
              {{ u.role }}
            </span>
          </div>
          <div class="card-field">
            <span class="k">Department</span>
            <span class="v">{{ u.department }}</span>
          </div>
          <div class="card-field">
            <span class="k">Joined</span>
            <span class="v">{{ u.joinedDate }}</span>
          </div>
        </div>
        <div style="margin-bottom:14px">
          <span class="status-pill" [ngClass]="'status-' + u.status">{{ u.status }}</span>
        </div>
        <div class="card-actions">
          <button class="btn-edit" (click)="openEditModal(u)">✎ Edit</button>
          <button
            class="btn-delete"
            (click)="deleteUser(u)"
            [disabled]="u.userId === currentUserId"
            [style.opacity]="u.userId === currentUserId ? '0.3' : '1'"
          >
            ✕ Delete
          </button>
        </div>
      </div>

      <div class="empty-state" *ngIf="users.length === 0">No users found.</div>
    </div>

    <!-- Modal -->
    <app-user-modal
      *ngIf="showModal"
      [mode]="modalMode"
      [userData]="selectedUser"
      (save)="onModalSave($event)"
      (cancel)="showModal = false"
    ></app-user-modal>
  `,
    })
], AdminUsersComponent);
export { AdminUsersComponent };
//# sourceMappingURL=admin-users.component.js.map