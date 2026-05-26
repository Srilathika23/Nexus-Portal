import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { interval } from 'rxjs';
let TopbarComponent = class TopbarComponent {
    constructor(authService, router) {
        this.authService = authService;
        this.router = router;
        this.currentUser = null;
        this.isAdmin = false;
        this.pageTitle = 'Dashboard';
        this.currentTime = '';
        this.pageTitles = {
            '/dashboard': 'Dashboard',
            '/records': 'Records',
            '/profile': 'My Profile',
            '/admin/users': 'User Management',
        };
    }
    ngOnInit() {
        // Subscribe to auth state
        this.authService.authState$.subscribe((state) => {
            this.currentUser = state.user;
            this.isAdmin = state.user?.role === 'Admin';
        });
        // Update page title on route change
        this.routerSub = this.router.events
            .pipe(filter((e) => e instanceof NavigationEnd))
            .subscribe((e) => {
            const nav = e;
            this.pageTitle = this.pageTitles[nav.urlAfterRedirects] ?? 'Nexus';
        });
        // Live clock
        this.clockSub = interval(1000).subscribe(() => {
            this.currentTime = new Date().toLocaleTimeString('en-US', { hour12: false });
        });
        this.currentTime = new Date().toLocaleTimeString('en-US', { hour12: false });
    }
    ngOnDestroy() {
        this.clockSub?.unsubscribe();
        this.routerSub?.unsubscribe();
    }
};
TopbarComponent = __decorate([
    Component({
        selector: 'app-topbar',
        template: `
    <header class="topbar">
      <div class="topbar-title">{{ pageTitle }}</div>
      <div class="topbar-meta">
        <span class="topbar-time font-mono">{{ currentTime }}</span>
        <span class="role-badge" [class.admin]="isAdmin" [class.user]="!isAdmin">
          {{ currentUser?.role }}
        </span>
      </div>
    </header>
  `,
    })
], TopbarComponent);
export { TopbarComponent };
//# sourceMappingURL=topbar.component.js.map