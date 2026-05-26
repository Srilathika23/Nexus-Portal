import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, User, AuthState } from '../../shared/models';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = environment.apiUrl;
  private readonly tokenKey = environment.tokenKey;
  private readonly userKey = environment.userKey;

  // BehaviorSubject holds the current auth state — components subscribe to this
  private authStateSubject = new BehaviorSubject<AuthState>(this.loadInitialState());
  public authState$: Observable<AuthState> = this.authStateSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  // ── Selectors ──────────────────────────────────────────────
  get currentUser(): User | null {
    return this.authStateSubject.value.user;
  }

  get token(): string | null {
    return this.authStateSubject.value.token;
  }

  get isAuthenticated(): boolean {
    return this.authStateSubject.value.isAuthenticated;
  }

  get isAdmin(): boolean {
    return this.currentUser?.role === 'Admin';
  }

  // ── Login ──────────────────────────────────────────────────
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((response) => {
        // Persist token and user to sessionStorage
        sessionStorage.setItem(this.tokenKey, response.token);
        sessionStorage.setItem(this.userKey, JSON.stringify(response.user));

        // Emit new auth state to all subscribers
        this.authStateSubject.next({
          user: response.user,
          token: response.token,
          isAuthenticated: true,
        });
      }),
      catchError((err) => throwError(() => new Error(err.error?.error || 'Login failed')))
    );
  }

  // ── Logout ─────────────────────────────────────────────────
  logout(): void {
    // Call API to invalidate server-side session
    this.http.post(`${this.apiUrl}/auth/logout`, {}).subscribe({ error: () => {} });

    // Clear storage and reset state
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.userKey);

    this.authStateSubject.next({
      user: null,
      token: null,
      isAuthenticated: false,
    });

    this.router.navigate(['/login']);
  }

  // ── Refresh current user from API ─────────────────────────
  refreshUser(): Observable<{ user: User }> {
    return this.http.get<{ user: User }>(`${this.apiUrl}/auth/me`).pipe(
      tap(({ user }) => {
        sessionStorage.setItem(this.userKey, JSON.stringify(user));
        this.authStateSubject.next({
          ...this.authStateSubject.value,
          user,
        });
      })
    );
  }

  // ── Restore session from sessionStorage on app load ───────
  private loadInitialState(): AuthState {
    const token = sessionStorage.getItem(this.tokenKey);
    const userRaw = sessionStorage.getItem(this.userKey);

    if (token && userRaw) {
      try {
        const user: User = JSON.parse(userRaw);
        return { user, token, isAuthenticated: true };
      } catch {
        return { user: null, token: null, isAuthenticated: false };
      }
    }

    return { user: null, token: null, isAuthenticated: false };
  }
}
