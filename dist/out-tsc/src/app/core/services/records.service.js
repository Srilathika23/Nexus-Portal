import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { HttpParams } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
let RecordsService = class RecordsService {
    constructor(http) {
        this.http = http;
        this.apiUrl = `${environment.apiUrl}/records`;
        // Reactive state — components subscribe to these streams
        this.recordsSubject = new BehaviorSubject([]);
        this.records$ = this.recordsSubject.asObservable();
        this.statsSubject = new BehaviorSubject(null);
        this.stats$ = this.statsSubject.asObservable();
        this.loadingSubject = new BehaviorSubject(false);
        this.loading$ = this.loadingSubject.asObservable();
        this.fetchedAtSubject = new BehaviorSubject('');
        this.fetchedAt$ = this.fetchedAtSubject.asObservable();
    }
    // ── Fetch records with optional simulated delay ────────────
    // The ?delay=ms param is sent to the backend which applies setTimeout
    // This demonstrates async processing and non-blocking UI
    fetchAll(delayMs = 0) {
        this.loadingSubject.next(true);
        let params = new HttpParams();
        if (delayMs > 0) {
            params = params.set('delay', delayMs.toString());
        }
        return this.http.get(this.apiUrl, { params }).pipe(tap((response) => {
            this.recordsSubject.next(response.records);
            this.statsSubject.next(response.stats);
            this.fetchedAtSubject.next(response.fetchedAt);
            this.loadingSubject.next(false);
        }));
    }
    // ── Client-side search filter ──────────────────────────────
    filterRecords(query) {
        const all = this.recordsSubject.value;
        if (!query.trim())
            return all;
        const q = query.toLowerCase();
        return all.filter((r) => r.title.toLowerCase().includes(q) ||
            r.category.toLowerCase().includes(q) ||
            r.status.toLowerCase().includes(q) ||
            r.assignedTo.toLowerCase().includes(q) ||
            r.priority.toLowerCase().includes(q));
    }
    // ── Snapshot ───────────────────────────────────────────────
    getSnapshot() {
        return this.recordsSubject.value;
    }
    getStatsSnapshot() {
        return this.statsSubject.value;
    }
};
RecordsService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], RecordsService);
export { RecordsService };
//# sourceMappingURL=records.service.js.map