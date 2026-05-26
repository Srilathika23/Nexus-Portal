import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { AdminGuard } from './core/guards/admin.guard';
const routes = [
    // Default redirect
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    // Public route — login page (lazy loaded)
    {
        path: 'login',
        loadChildren: () => import('./pages/login/login.module').then((m) => m.LoginModule),
    },
    // Protected routes — require AuthGuard
    {
        path: 'dashboard',
        canActivate: [AuthGuard],
        loadChildren: () => import('./pages/dashboard/dashboard.module').then((m) => m.DashboardModule),
    },
    {
        path: 'records',
        canActivate: [AuthGuard],
        loadChildren: () => import('./pages/records/records.module').then((m) => m.RecordsModule),
    },
    {
        path: 'profile',
        canActivate: [AuthGuard],
        loadChildren: () => import('./pages/profile/profile.module').then((m) => m.ProfileModule),
    },
    // Admin-only route — requires both AuthGuard and AdminGuard
    {
        path: 'admin/users',
        canActivate: [AuthGuard, AdminGuard],
        loadChildren: () => import('./pages/admin-users/admin-users.module').then((m) => m.AdminUsersModule),
    },
    // Wildcard fallback
    { path: '**', redirectTo: '/dashboard' },
];
let AppRoutingModule = class AppRoutingModule {
};
AppRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
        exports: [RouterModule],
    })
], AppRoutingModule);
export { AppRoutingModule };
//# sourceMappingURL=app-routing.module.js.map