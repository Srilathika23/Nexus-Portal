import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
let RecordsComponent = class RecordsComponent {
    constructor(recordsService, authService, toastService) {
        this.recordsService = recordsService;
        this.authService = authService;
        this.toastService = toastService;
        this.allRecords = [];
        this.filteredRecords = [];
        this.isLoading = false;
        this.searchQuery = '';
        this.selectedDelay = 0;
        this.fetchedAt = '';
        this.userRole = '';
        this.delayOptions = [
            { label: 'No delay', ms: 0 },
            { label: '1.5s', ms: 1500 },
            { label: '3s', ms: 3000 },
            { label: '5s', ms: 5000 },
        ];
        this.destroy$ = new Subject();
    }
    ngOnInit() {
        this.userRole = this.authService.currentUser?.role ?? '';
        // Subscribe to loading state
        this.recordsService.loading$.pipe(takeUntil(this.destroy$)).subscribe((loading) => {
            this.isLoading = loading;
        });
        // Subscribe to records observable — table updates automatically
        this.recordsService.records$.pipe(takeUntil(this.destroy$)).subscribe((records) => {
            this.allRecords = records;
            this.filteredRecords = this.recordsService.filterRecords(this.searchQuery);
        });
        // Subscribe to fetchedAt timestamp
        this.recordsService.fetchedAt$.pipe(takeUntil(this.destroy$)).subscribe((ts) => {
            this.fetchedAt = ts;
        });
        // Load records (reuse cached if available)
        this.loadRecords();
    }
    ngOnDestroy() {
        this.destroy$.next();
        this.destroy$.complete();
    }
    // Async load — demonstrates Observable-based async pattern
    loadRecords() {
        this.recordsService.fetchAll(this.selectedDelay).pipe(takeUntil(this.destroy$)).subscribe({
            next: () => this.toastService.success('Records loaded'),
            error: (err) => this.toastService.error(`Error: ${err.error?.error ?? 'Unknown'}`),
        });
    }
    setDelay(ms) {
        this.selectedDelay = ms;
        this.loadRecords();
    }
    onSearch(query) {
        this.filteredRecords = this.recordsService.filterRecords(query);
    }
    trackById(_i, r) { return r.id; }
    getStatusClass(status) {
        const map = {
            'Completed': 'badge-completed',
            'In Progress': 'badge-progress',
            'Pending': 'badge-pending',
            'Rejected': 'badge-rejected',
        };
        return map[status] ?? '';
    }
    getPriorityClass(p) {
        return { Critical: 'p-critical', High: 'p-high', Medium: 'p-medium', Low: 'p-low' }[p] ?? '';
    }
    getAccessClass(level) {
        return {
            'public': 'access-public',
            'restricted': 'access-restricted',
            'admin-only': 'access-admin-only',
        }[level] ?? '';
    }
};
RecordsComponent = __decorate([
    Component({
        selector: 'app-records',
        template: `
    <div class="page-header">
      <h2>Records</h2>
      <p>
        Showing {{ filteredRecords.length }} records ·
        Access: {{ userRole }}
        <ng-container *ngIf="fetchedAt">
          · Fetched: {{ fetchedAt | date:'HH:mm:ss' }}
        </ng-container>
      </p>
    </div>

    <!-- Async Delay Controls — demonstrates async API processing -->
    <div class="delay-controls">
      <span class="delay-label">⟳ Simulate API delay:</span>
      <button
        *ngFor="let opt of delayOptions"
        class="delay-btn"
        [class.active]="selectedDelay === opt.ms"
        (click)="setDelay(opt.ms)"
      >
        {{ opt.label }}
      </button>
    </div>

    <!-- Async progress bar — shown while request is in flight -->
    <div class="async-bar-wrap" *ngIf="isLoading && selectedDelay > 0">
      <div class="async-bar-label">⟳ Fetching records from API… ({{ selectedDelay }}ms delay)</div>
      <div
        class="async-bar"
        [style.animation-duration]="selectedDelay + 'ms'"
      ></div>
    </div>

    <!-- Loading spinner -->
    <div class="loading-panel" *ngIf="isLoading">
      <div class="loading-ring"></div>
      <div class="loading-text">Loading records…</div>
      <div class="loading-sub font-mono">
        {{ selectedDelay > 0 ? 'Simulated delay: ' + selectedDelay + 'ms' : 'Fetching…' }}
      </div>
    </div>

    <!-- Records Table -->
    <div class="table-wrapper" *ngIf="!isLoading">
      <div class="table-header">
        <div class="table-title">
          All Records
          <span class="font-mono" style="font-size:13px;color:var(--text-dim);margin-left:8px">
            ({{ filteredRecords.length }})
          </span>
        </div>
        <div class="table-actions">
          <input
            class="search-input"
            placeholder="Search records…"
            [(ngModel)]="searchQuery"
            (ngModelChange)="onSearch($event)"
          />
        </div>
      </div>

      <div style="overflow-x:auto">
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Assigned To</th>
              <th>Access</th>
              <th>Value</th>
              <th>Updated</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let record of filteredRecords; trackBy: trackById">
              <td>
                <span style="font-weight:500;color:var(--text)">{{ record.title }}</span>
              </td>
              <td>
                <span style="color:var(--text-muted)">{{ record.category }}</span>
              </td>
              <td>
                <span class="badge" [ngClass]="getStatusClass(record.status)">
                  {{ record.status }}
                </span>
              </td>
              <td>
                <span class="priority-dot" [ngClass]="getPriorityClass(record.priority)">
                  {{ record.priority }}
                </span>
              </td>
              <td>
                <span class="font-mono" style="font-size:12px;color:var(--text-muted)">
                  {{ record.assignedTo }}
                </span>
              </td>
              <td>
                <span class="access-tag" [ngClass]="getAccessClass(record.accessLevel)">
                  {{ record.accessLevel }}
                </span>
              </td>
              <td>
                <span class="font-mono" style="font-size:12px">
                  {{ record.value > 0 ? ('$' + (record.value | number)) : '—' }}
                </span>
              </td>
              <td>
                <span style="font-size:12px;color:var(--text-dim)">{{ record.updatedAt }}</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty state -->
      <div class="empty-state" *ngIf="filteredRecords.length === 0 && !isLoading">
        No records match your search.
      </div>
    </div>
  `,
    })
], RecordsComponent);
export { RecordsComponent };
//# sourceMappingURL=records.component.js.map