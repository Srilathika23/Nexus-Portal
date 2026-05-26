import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { UserService } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { User, CreateUserPayload, UpdateUserPayload } from '../../shared/models';

export type ModalMode = 'create' | 'edit';

@Component({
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
export class AdminUsersComponent implements OnInit, OnDestroy {
  users: User[] = [];
  isLoading = false;
  selectedDelay = 0;
  showModal = false;
  modalMode: ModalMode = 'create';
  selectedUser: User | null = null;
  currentUserId = '';

  delayOptions = [
    { label: 'No delay', ms: 0 },
    { label: '2s',       ms: 2000 },
    { label: '4s',       ms: 4000 },
  ];

  private destroy$ = new Subject<void>();

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private toastService: ToastService
  ) {}

  ngOnInit(): void {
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadUsers(): void {
    this.userService.fetchAll(this.selectedDelay).pipe(takeUntil(this.destroy$)).subscribe({
      next: (res) => this.toastService.success(`${res.total} users loaded`),
      error: (err) => this.toastService.error(`Error: ${err.error?.error}`),
    });
  }

  setDelay(ms: number): void {
    this.selectedDelay = ms;
    this.loadUsers();
  }

  openCreateModal(): void {
    this.modalMode = 'create';
    this.selectedUser = null;
    this.showModal = true;
  }

  openEditModal(user: User): void {
    this.modalMode = 'edit';
    this.selectedUser = user;
    this.showModal = true;
  }

  onModalSave(payload: { mode: ModalMode; data: CreateUserPayload | UpdateUserPayload; userId?: string }): void {
    this.showModal = false;

    if (payload.mode === 'create') {
      this.userService.create(payload.data as CreateUserPayload).pipe(takeUntil(this.destroy$)).subscribe({
        next: (res) => this.toastService.success(`User "${res.user.name}" created`),
        error: (err) => this.toastService.error(err.error?.error ?? 'Create failed'),
      });
    } else {
      this.userService.update(payload.userId!, payload.data as UpdateUserPayload).pipe(takeUntil(this.destroy$)).subscribe({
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

  deleteUser(user: User): void {
    if (!confirm(`Delete user "${user.name}" (@${user.userId})? This cannot be undone.`)) return;

    this.userService.delete(user.userId).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => this.toastService.info(`User "${user.name}" deleted`),
      error: (err) => this.toastService.error(err.error?.error ?? 'Delete failed'),
    });
  }

  trackById(_i: number, u: User): string { return u.id; }
}
