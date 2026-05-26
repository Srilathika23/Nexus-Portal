# NEXUS — Angular 15 Enterprise Portal

A production-grade Angular 15 SPA with Node.js/TypeScript backend demonstrating
real Angular architecture: modules, components, services, guards, interceptors,
reactive forms, and RxJS observables.

---

## 📁 Complete Project Structure

```
nexus-angular/                          ← Angular Frontend
├── angular.json                        ← Angular CLI workspace config
├── tsconfig.json                       ← TypeScript compiler config
├── tsconfig.app.json                   ← App-specific TS config
├── proxy.conf.json                     ← Dev proxy → backend API
├── package.json                        ← Angular 15 dependencies
│
└── src/
    ├── main.ts                         ← Bootstrap entry: platformBrowserDynamic
    ├── index.html                      ← App shell host with <app-root>
    ├── styles.scss                     ← Global SCSS design system
    │
    ├── environments/
    │   ├── environment.ts              ← Dev config (apiUrl, tokenKey)
    │   └── environment.prod.ts        ← Production config
    │
    └── app/
        ├── app.module.ts               ← Root NgModule (providers, imports)
        ├── app.component.ts            ← Root component, shell layout
        ├── app-routing.module.ts       ← RouterModule.forRoot with lazy routes
        │
        ├── core/                       ← Singleton services, guards, interceptors
        │   ├── services/
        │   │   ├── auth.service.ts     ← BehaviorSubject auth state, login/logout
        │   │   ├── user.service.ts     ← User CRUD with reactive cache
        │   │   ├── records.service.ts  ← Records fetch + client filter
        │   │   └── toast.service.ts    ← Global notification service
        │   │
        │   ├── guards/
        │   │   ├── auth.guard.ts       ← CanActivate: requires login
        │   │   └── admin.guard.ts      ← CanActivate: requires Admin role
        │   │
        │   └── interceptors/
        │       ├── auth.interceptor.ts    ← Attaches JWT Bearer token
        │       └── loading.interceptor.ts ← Tracks HTTP requests in flight
        │
        ├── shared/
        │   ├── models/
        │   │   └── index.ts            ← All TypeScript interfaces/types
        │   │
        │   └── components/
        │       ├── sidebar/
        │       │   └── sidebar.component.ts   ← Nav with routerLinkActive
        │       ├── topbar/
        │       │   └── topbar.component.ts    ← Live clock, role badge
        │       └── toast/
        │           └── toast.component.ts     ← Global toast renderer
        │
        └── pages/                      ← Feature modules (lazy loaded)
            │
            ├── login/
            │   ├── login.module.ts         ← LoginModule (lazy)
            │   └── login.component.ts      ← Reactive Form, role validation
            │
            ├── dashboard/
            │   ├── dashboard.module.ts     ← DashboardModule (lazy)
            │   └── dashboard.component.ts  ← User card + stats, async init
            │
            ├── records/
            │   ├── records.module.ts       ← RecordsModule (lazy)
            │   └── records.component.ts    ← Table, search, delay controls
            │
            ├── profile/
            │   ├── profile.module.ts       ← ProfileModule (lazy)
            │   └── profile.component.ts    ← User profile + access details
            │
            └── admin-users/
                ├── admin-users.module.ts   ← AdminUsersModule (lazy)
                ├── admin-users.component.ts ← CRUD grid, delay controls
                └── user-modal/
                    └── user-modal.component.ts ← @Input/@Output modal form

nexus-backend/                          ← Node.js + TypeScript API
├── package.json
├── tsconfig.json
└── src/
    ├── server.ts                       ← Express bootstrap
    ├── data/store.ts                   ← In-memory data store (seed data)
    ├── middleware/auth.ts              ← JWT verify middleware
    └── routes/
        ├── auth.ts                     ← POST /login, GET /me, POST /logout
        ├── records.ts                  ← GET /records?delay=ms
        └── users.ts                    ← CRUD /users (Admin only)
```

---

## 🏗️ Angular Architecture Highlights

### NgModules (Feature Modules with Lazy Loading)
```typescript
// app-routing.module.ts
{
  path: 'dashboard',
  canActivate: [AuthGuard],
  loadChildren: () => import('./pages/dashboard/dashboard.module')
    .then(m => m.DashboardModule)
}
```
Each page is a **separate lazy-loaded module** — Angular only loads the
code when the user navigates to that route.

### Services with BehaviorSubject (Reactive State)
```typescript
// auth.service.ts
private authStateSubject = new BehaviorSubject<AuthState>(initialState);
public authState$: Observable<AuthState> = this.authStateSubject.asObservable();
```
Components subscribe to `authState$` — when the user logs in or out,
all subscribed components update automatically.

### HTTP Interceptors
```typescript
// auth.interceptor.ts — runs on EVERY HTTP request
intercept(req, next) {
  const authReq = req.clone({
    setHeaders: { Authorization: `Bearer ${this.authService.token}` }
  });
  return next.handle(authReq);
}
```
Two interceptors registered in `app.module.ts`:
- **AuthInterceptor** — attaches JWT, handles 401/403 errors
- **LoadingInterceptor** — tracks in-flight requests globally

### Route Guards
```typescript
// auth.guard.ts — CanActivate
canActivate(route, state): boolean | UrlTree {
  if (this.authService.isAuthenticated) return true;
  return this.router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
  });
}
```
- **AuthGuard** — protects all post-login routes
- **AdminGuard** — protects `/admin/users` (Admin only)

### Reactive Forms
```typescript
// login.component.ts
this.loginForm = this.fb.group({
  userId:   ['', [Validators.required, Validators.minLength(2)]],
  password: ['', [Validators.required, Validators.minLength(4)]],
  role:     ['General User', Validators.required],
});
```
All forms use `ReactiveFormsModule` with built-in validators and
template-driven error display.

### RxJS Patterns
```typescript
// dashboard.component.ts — takeUntil pattern prevents memory leaks
ngOnInit(): void {
  this.recordsService.stats$
    .pipe(takeUntil(this.destroy$))
    .subscribe(stats => this.stats = stats);
}

ngOnDestroy(): void {
  this.destroy$.next();    // emit to complete all subscriptions
  this.destroy$.complete();
}
```

### Component Communication (@Input / @Output)
```typescript
// user-modal.component.ts
@Input()  mode: ModalMode = 'create';
@Input()  userData: User | null = null;
@Output() save   = new EventEmitter<SavePayload>();
@Output() cancel = new EventEmitter<void>();
```

### Async Processing Demo
The `?delay=ms` query parameter is sent to the backend:
```
GET /api/records?delay=3000
```
Backend applies `setTimeout(3000ms)` before responding.
Frontend shows a progress bar + spinner while the Observable is pending.
This demonstrates real async HTTP handling with RxJS.

---

## 🚀 Running the Application

### Step 1 — Start the Backend
```bash
cd nexus-backend
npm install
npx tsc
node dist/server.js
# → http://localhost:3000
```

### Step 2 — Start Angular Dev Server
```bash
cd nexus-angular
npm install
npx ng serve --proxy-config proxy.conf.json
# → http://localhost:4200
```

> The proxy config forwards `/api/*` calls to `http://localhost:3000`
> so Angular's dev server and the backend work together seamlessly.

---

## 🔐 Demo Credentials

| User ID  | Password  | Role          |
|----------|-----------|---------------|
| `admin`  | `admin123`| Admin         |
| `jdoe`   | `user123` | General User  |
| `jsmith` | `jane456` | General User  |
| `bwilson`| `bob789`  | General User  |

---

## 📡 API Endpoints

| Method | Endpoint                  | Guard      | Description                  |
|--------|---------------------------|------------|------------------------------|
| POST   | `/api/auth/login`         | Public     | Login, returns JWT           |
| GET    | `/api/auth/me`            | JWT        | Get current user             |
| POST   | `/api/auth/logout`        | JWT        | Logout                       |
| GET    | `/api/records?delay=ms`   | JWT        | Get records (role-filtered)  |
| GET    | `/api/users?delay=ms`     | JWT+Admin  | List all users               |
| POST   | `/api/users`              | JWT+Admin  | Create user                  |
| PUT    | `/api/users/:userId`      | JWT+Admin  | Update user                  |
| DELETE | `/api/users/:userId`      | JWT+Admin  | Delete user                  |
| GET    | `/api/health`             | Public     | Health check                 |

---

## ✅ Evaluation Criteria Coverage

| Criteria                          | Implementation                                    |
|-----------------------------------|---------------------------------------------------|
| Angular Framework                 | NgModules, Components, Services, Routing          |
| Reactive Forms                    | FormBuilder, Validators, template error display   |
| Dependency Injection              | `providedIn: 'root'` services, HTTP_INTERCEPTORS  |
| Route Guards                      | AuthGuard + AdminGuard (CanActivate)              |
| HTTP Interceptors                 | JWT attach + 401 handling + loading tracking      |
| Lazy Loading                      | All 5 feature modules lazy loaded                 |
| RxJS                              | BehaviorSubject, Observable, takeUntil, pipe      |
| Async Processing                  | Configurable API delay with progress bar UI       |
| Role-Based Access                 | Admin vs General User at API + UI level           |
| User Management (Admin)           | Full CRUD with @Input/@Output modal               |
| API Integration                   | Node.js + TypeScript + Express + JWT + bcrypt     |
| TypeScript Strict Mode            | Enabled throughout, all models typed              |
| Component Communication           | @Input, @Output, EventEmitter                     |
| Memory Leak Prevention            | takeUntil + ngOnDestroy pattern throughout        |
| Clean Code Architecture           | Core / Shared / Pages separation                  |
