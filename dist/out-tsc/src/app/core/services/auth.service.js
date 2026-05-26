import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { BehaviorSubject, tap, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
let AuthService = class AuthService {
    constructor(http, router) {
        this.http = http;
        this.router = router;
        this.apiUrl = environment.apiUrl;
        this.tokenKey = environment.tokenKey;
        this.userKey = environment.userKey;
        // BehaviorSubject holds the current auth state — components subscribe to this
        this.authStateSubject = new BehaviorSubject(this.loadInitialState());
        this.authState$ = this.authStateSubject.asObservable();
    }
    // ── Selectors ──────────────────────────────────────────────
    get currentUser() {
        return this.authStateSubject.value.user;
    }
    get token() {
        return this.authStateSubject.value.token;
    }
    get isAuthenticated() {
        return this.authStateSubject.value.isAuthenticated;
    }
    get isAdmin() {
        return this.currentUser?.role === 'Admin';
    }
    // ── Login ──────────────────────────────────────────────────
    login(credentials) {
        return this.http.post(`${this.apiUrl}/auth/login`, credentials).pipe(tap((response) => {
            // Persist token and user to sessionStorage
            sessionStorage.setItem(this.tokenKey, response.token);
            sessionStorage.setItem(this.userKey, JSON.stringify(response.user));
            // Emit new auth state to all subscribers
            this.authStateSubject.next({
                user: response.user,
                token: response.token,
                isAuthenticated: true,
            });
        }), catchError((err) => throwError(() => new Error(err.error?.error || 'Login failed'))));
    }
    // ── Logout ─────────────────────────────────────────────────
    logout() {
        // Call API to invalidate server-side session
        this.http.post(`${this.apiUrl}/auth/logout`, {}).subscribe({ error: () => { } });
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
    refreshUser() {
        return this.http.get(`${this.apiUrl}/auth/me`).pipe(tap(({ user }) => {
            sessionStorage.setItem(this.userKey, JSON.stringify(user));
            this.authStateSubject.next({
                ...this.authStateSubject.value,
                user,
            });
        }));
    }
    // ── Restore session from sessionStorage on app load ───────
    loadInitialState() {
        const token = sessionStorage.getItem(this.tokenKey);
        const userRaw = sessionStorage.getItem(this.userKey);
        if (token && userRaw) {
            try {
                const user = JSON.parse(userRaw);
                return { user, token, isAuthenticated: true };
            }
            catch {
                return { user: null, token: null, isAuthenticated: false };
            }
        }
        return { user: null, token: null, isAuthenticated: false };
    }
};
AuthService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map