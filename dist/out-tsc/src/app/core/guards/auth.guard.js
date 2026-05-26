import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
let AuthGuard = class AuthGuard {
    constructor(authService, router) {
        this.authService = authService;
        this.router = router;
    }
    canActivate(_route, state) {
        if (this.authService.isAuthenticated) {
            return true;
        }
        // Redirect to login, preserve the attempted URL for redirect after login
        return this.router.createUrlTree(['/login'], {
            queryParams: { returnUrl: state.url },
        });
    }
};
AuthGuard = __decorate([
    Injectable({
        providedIn: 'root',
    })
], AuthGuard);
export { AuthGuard };
//# sourceMappingURL=auth.guard.js.map