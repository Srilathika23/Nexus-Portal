import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { User, CreateUserPayload, UpdateUserPayload } from '../../shared/models';

export interface UsersResponse {
  users: User[];
  total: number;
  fetchedAt: string;
}

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly apiUrl = `${environment.apiUrl}/users`;

  // Local state cache — components can subscribe for reactive updates
  private usersSubject = new BehaviorSubject<User[]>([]);
  public users$: Observable<User[]> = this.usersSubject.asObservable();

  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$: Observable<boolean> = this.loadingSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ── Fetch all users (Admin only) with optional delay ──────
  fetchAll(delayMs: number = 0): Observable<UsersResponse> {
    this.loadingSubject.next(true);

    let params = new HttpParams();
    if (delayMs > 0) {
      params = params.set('delay', delayMs.toString());
    }

    return this.http.get<UsersResponse>(this.apiUrl, { params }).pipe(
      tap((response) => {
        this.usersSubject.next(response.users);
        this.loadingSubject.next(false);
      })
    );
  }

  // ── Create new user ────────────────────────────────────────
  create(payload: CreateUserPayload): Observable<{ user: User; message: string }> {
    return this.http.post<{ user: User; message: string }>(this.apiUrl, payload).pipe(
      tap(({ user }) => {
        // Append to local cache — no need to re-fetch
        this.usersSubject.next([...this.usersSubject.value, user]);
      })
    );
  }

  // ── Update existing user ───────────────────────────────────
  update(userId: string, payload: UpdateUserPayload): Observable<{ user: User; message: string }> {
    return this.http
      .put<{ user: User; message: string }>(`${this.apiUrl}/${userId}`, payload)
      .pipe(
        tap(({ user }) => {
          // Update in local cache
          const updated = this.usersSubject.value.map((u) =>
            u.userId === userId ? user : u
          );
          this.usersSubject.next(updated);
        })
      );
  }

  // ── Delete user ────────────────────────────────────────────
  delete(userId: string): Observable<{ success: boolean; message: string }> {
    return this.http
      .delete<{ success: boolean; message: string }>(`${this.apiUrl}/${userId}`)
      .pipe(
        tap(() => {
          // Remove from local cache
          const filtered = this.usersSubject.value.filter((u) => u.userId !== userId);
          this.usersSubject.next(filtered);
        })
      );
  }

  // ── Snapshot of current users ──────────────────────────────
  getSnapshot(): User[] {
    return this.usersSubject.value;
  }
}
