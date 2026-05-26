import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DataRecord, RecordsResponse, RecordStats } from '../../shared/models';

@Injectable({
  providedIn: 'root',
})
export class RecordsService {
  private readonly apiUrl = `${environment.apiUrl}/records`;

  // Reactive state — components subscribe to these streams
  private recordsSubject = new BehaviorSubject<DataRecord[]>([]);
  public records$: Observable<DataRecord[]> = this.recordsSubject.asObservable();

  private statsSubject = new BehaviorSubject<RecordStats | null>(null);
  public stats$: Observable<RecordStats | null> = this.statsSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$: Observable<boolean> = this.loadingSubject.asObservable();

  private fetchedAtSubject = new BehaviorSubject<string>('');
  public fetchedAt$: Observable<string> = this.fetchedAtSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ── Fetch records with optional simulated delay ────────────
  // The ?delay=ms param is sent to the backend which applies setTimeout
  // This demonstrates async processing and non-blocking UI
  fetchAll(delayMs: number = 0): Observable<RecordsResponse> {
    this.loadingSubject.next(true);

    let params = new HttpParams();
    if (delayMs > 0) {
      params = params.set('delay', delayMs.toString());
    }

    return this.http.get<RecordsResponse>(this.apiUrl, { params }).pipe(
      tap((response) => {
        this.recordsSubject.next(response.records);
        this.statsSubject.next(response.stats);
        this.fetchedAtSubject.next(response.fetchedAt);
        this.loadingSubject.next(false);
      })
    );
  }

  // ── Client-side search filter ──────────────────────────────
  filterRecords(query: string): DataRecord[] {
    const all = this.recordsSubject.value;
    if (!query.trim()) return all;

    const q = query.toLowerCase();
    return all.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q) ||
        r.assignedTo.toLowerCase().includes(q) ||
        r.priority.toLowerCase().includes(q)
    );
  }

  // ── Snapshot ───────────────────────────────────────────────
  getSnapshot(): DataRecord[] {
    return this.recordsSubject.value;
  }

  getStatsSnapshot(): RecordStats | null {
    return this.statsSubject.value;
  }
}
