import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Validators } from '@angular/forms';
let LoginComponent = class LoginComponent {
    constructor(fb, authService, router, route) {
        this.fb = fb;
        this.authService = authService;
        this.router = router;
        this.route = route;
        this.isLoading = false;
        this.errorMessage = '';
        this.returnUrl = '/dashboard';
    }
    ngOnInit() {
        // Initialize Reactive Form with validators
        this.loginForm = this.fb.group({
            userId: ['', [Validators.required, Validators.minLength(2)]],
            password: ['', [Validators.required, Validators.minLength(4)]],
            role: ['General User', Validators.required],
        });
        // Capture returnUrl from query params (set by AuthGuard)
        this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
        // If already authenticated, redirect immediately
        if (this.authService.isAuthenticated) {
            this.router.navigate([this.returnUrl]);
        }
    }
    // Reactive form field validation helper
    isInvalid(field) {
        const ctrl = this.loginForm.get(field);
        return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
    }
    onSubmit() {
        if (this.loginForm.invalid)
            return;
        this.isLoading = true;
        this.errorMessage = '';
        const { userId, password, role } = this.loginForm.value;
        this.authService.login({ userId, password }).subscribe({
            next: (response) => {
                // Validate that selected role matches actual account role
                if (response.user.role !== role) {
                    this.authService.logout();
                    this.errorMessage = `Role mismatch: "${userId}" is a "${response.user.role}", not "${role}".`;
                    this.isLoading = false;
                    return;
                }
                this.router.navigate([this.returnUrl]);
            },
            error: (err) => {
                this.errorMessage = err.message;
                this.isLoading = false;
            },
        });
    }
};
LoginComponent = __decorate([
    Component({
        selector: 'app-login',
        template: `
    <div class="login-page">
      <div class="grid-bg"></div>

      <div class="login-split">
        <!-- Hero Panel -->
        <div class="login-hero">
          <div class="hero-logo">NEX<span>US</span></div>
          <div class="hero-tagline">
            <h1>Enterprise<br>Intelligence<br>Platform</h1>
            <p>Secure, role-based access to your organization's critical data and workflows.</p>
          </div>
          <div class="hero-stats">
            <div class="hero-stat">
              <span class="num">99.9%</span>
              <span class="label">Uptime</span>
            </div>
            <div class="hero-stat">
              <span class="num">AES-256</span>
              <span class="label">Encryption</span>
            </div>
            <div class="hero-stat">
              <span class="num">JWT</span>
              <span class="label">Auth</span>
            </div>
          </div>
        </div>

        <!-- Form Panel using Angular Reactive Forms -->
        <div class="login-form-panel">
          <div class="form-title">Welcome back</div>
          <div class="form-sub">Sign in to your workspace</div>

          <!-- Error message -->
          <div class="error-msg" *ngIf="errorMessage">
            {{ errorMessage }}
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">

            <div class="form-group">
              <label class="form-label">User ID</label>
              <input
                type="text"
                formControlName="userId"
                class="form-input"
                [class.invalid]="isInvalid('userId')"
                placeholder="e.g. admin or jdoe"
                autocomplete="username"
              />
              <span class="field-error" *ngIf="isInvalid('userId')">
                User ID is required
              </span>
            </div>

            <div class="form-group">
              <label class="form-label">Password</label>
              <input
                type="password"
                formControlName="password"
                class="form-input"
                [class.invalid]="isInvalid('password')"
                placeholder="••••••••"
                autocomplete="current-password"
              />
              <span class="field-error" *ngIf="isInvalid('password')">
                Password is required
              </span>
            </div>

            <div class="form-group">
              <label class="form-label">Role</label>
              <select formControlName="role" class="form-select">
                <option value="General User">General User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <button
              type="submit"
              class="btn-primary"
              [disabled]="loginForm.invalid || isLoading"
            >
              <span class="btn-spinner" *ngIf="isLoading"></span>
              {{ isLoading ? 'Signing in…' : 'Sign In' }}
            </button>
          </form>

          <div class="demo-creds">
            <p>🔑 Demo credentials:</p>
            <div class="demo-cred">
              <span>Admin:</span>
              <code>admin / admin123</code>
            </div>
            <div class="demo-cred">
              <span>User:</span>
              <code>jdoe / user123</code>
            </div>
            <div class="demo-cred">
              <span>User:</span>
              <code>jsmith / jane456</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
    })
], LoginComponent);
export { LoginComponent };
//# sourceMappingURL=login.component.js.map