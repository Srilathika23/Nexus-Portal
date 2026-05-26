import { __decorate } from "tslib";
import { Component } from '@angular/core';
let ProfileComponent = class ProfileComponent {
    constructor(authService) {
        this.authService = authService;
        this.user = null;
        this.isAdmin = false;
        this.sessionStart = new Date();
    }
    ngOnInit() {
        this.authService.authState$.subscribe((state) => {
            this.user = state.user;
            this.isAdmin = state.user?.role === 'Admin';
        });
    }
};
ProfileComponent = __decorate([
    Component({
        selector: 'app-profile',
        template: `
    <div class="page-header">
      <h2>My Profile</h2>
      <p>Your account information and access details.</p>
    </div>

    <div class="profile-grid" *ngIf="user">
      <!-- Profile card -->
      <div class="profile-card">
        <div class="profile-avatar-lg">{{ user.avatar }}</div>
        <div class="profile-name">{{ user.name }}</div>
        <div class="profile-email">{{ user.email }}</div>
        <div style="margin-top:12px">
          <span class="role-badge" [class.admin]="isAdmin" [class.user]="!isAdmin">
            {{ user.role }}
          </span>
        </div>
        <div class="profile-meta">
          <div class="meta-row">
            <span class="k">User ID</span>
            <span class="v">{{ user.userId }}</span>
          </div>
          <div class="meta-row">
            <span class="k">Department</span>
            <span class="v">{{ user.department }}</span>
          </div>
          <div class="meta-row">
            <span class="k">Status</span>
            <span class="v">{{ user.status }}</span>
          </div>
          <div class="meta-row">
            <span class="k">Joined</span>
            <span class="v">{{ user.joinedDate }}</span>
          </div>
          <div class="meta-row">
            <span class="k">Last Login</span>
            <span class="v">{{ user.lastLogin ? (user.lastLogin | date:'medium') : 'N/A' }}</span>
          </div>
        </div>
      </div>

      <!-- Details panel -->
      <div class="profile-details">
        <div class="detail-section">
          <h3>Access Level</h3>
          <div class="detail-grid">
            <div class="detail-item">
              <span class="dk">Role</span>
              <span class="dv">{{ user.role }}</span>
            </div>
            <div class="detail-item">
              <span class="dk">Data Visibility</span>
              <span class="dv">{{ isAdmin ? 'All records' : 'Public + Restricted' }}</span>
            </div>
            <div class="detail-item">
              <span class="dk">User Management</span>
              <span class="dv">{{ isAdmin ? 'Full CRUD' : 'No access' }}</span>
            </div>
            <div class="detail-item">
              <span class="dk">API Delay Control</span>
              <span class="dv">Enabled</span>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>Session Info</h3>
          <div class="detail-grid">
            <div class="detail-item">
              <span class="dk">Token Type</span>
              <span class="dv">JWT Bearer</span>
            </div>
            <div class="detail-item">
              <span class="dk">Expiry</span>
              <span class="dv">8 hours</span>
            </div>
            <div class="detail-item">
              <span class="dk">Encryption</span>
              <span class="dv">HS256</span>
            </div>
            <div class="detail-item">
              <span class="dk">Session Start</span>
              <span class="dv">{{ sessionStart | date:'medium' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    })
], ProfileComponent);
export { ProfileComponent };
//# sourceMappingURL=profile.component.js.map