import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription, interval } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { User } from '../../models';

@Component({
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
export class TopbarComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  isAdmin = false;
  pageTitle = 'Dashboard';
  currentTime = '';

  private clockSub?: Subscription;
  private routerSub?: Subscription;

  private pageTitles: Record<string, string> = {
    '/dashboard':   'Dashboard',
    '/records':     'Records',
    '/profile':     'My Profile',
    '/admin/users': 'User Management',
  };

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    // Subscribe to auth state
    this.authService.authState$.subscribe((state) => {
      this.currentUser = state.user;
      this.isAdmin = state.user?.role === 'Admin';
    });

    // Update page title on route change
    this.routerSub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((e) => {
        const nav = e as NavigationEnd;
        this.pageTitle = this.pageTitles[nav.urlAfterRedirects] ?? 'Nexus';
      });

    // Live clock
    this.clockSub = interval(1000).subscribe(() => {
      this.currentTime = new Date().toLocaleTimeString('en-US', { hour12: false });
    });
    this.currentTime = new Date().toLocaleTimeString('en-US', { hour12: false });
  }

  ngOnDestroy(): void {
    this.clockSub?.unsubscribe();
    this.routerSub?.unsubscribe();
  }
}
