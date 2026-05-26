import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
let UserService = class UserService {
    constructor(http) {
        this.http = http;
        this.apiUrl = `${environment.apiUrl}/users`;
        // Local state cache — components can subscribe for reactive updates
        this.usersSubject = new BehaviorSubject([]);
        this.users$ = this.usersSubject.asObservable();
        this.loadingSubject = new BehaviorSubject(false);
        this.loading$ = this.loadingSubject.asObservable();
    }
    // ── Fetch all users (Admin only) with optional delay ──────
    fetchAll(delayMs = 0) {
        this.loadingSubject.next(true);
        let params = new HttpParams();
        if (delayMs > 0) {
            params = params.set('delay', delayMs.toString());
        }
        return this.http.get(this.apiUrl, { params }).pipe(tap((response) => {
            this.usersSubject.next(response.users);
            this.loadingSubject.next(false);
        }));
    }
    // ── Create new user ────────────────────────────────────────
    create(payload) {
        return this.http.post(this.apiUrl, payload).pipe(tap(({ user }) => {
            // Append to local cache — no need to re-fetch
            this.usersSubject.next([...this.usersSubject.value, user]);
        }));
    }
    // ── Update existing user ───────────────────────────────────
    update(userId, payload) {
        return this.http
            .put(`${this.apiUrl}/${userId}`, payload)
            .pipe(tap(({ user }) => {
            // Update in local cache
            const updated = this.usersSubject.value.map((u) => u.userId === userId ? user : u);
            this.usersSubject.next(updated);
        }));
    }
    // ── Delete user ────────────────────────────────────────────
    delete(userId) {
        return this.http
            .delete(`${this.apiUrl}/${userId}`)
            .pipe(tap(() => {
            // Remove from local cache
            const filtered = this.usersSubject.value.filter((u) => u.userId !== userId);
            this.usersSubject.next(filtered);
        }));
    }
    // ── Snapshot of current users ──────────────────────────────
    getSnapshot() {
        return this.usersSubject.value;
    }
};
UserService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], UserService);
export { UserService };
//# sourceMappingURL=user.service.js.map