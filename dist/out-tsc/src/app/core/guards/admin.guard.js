import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
let AdminGuard = class AdminGuard {
    constructor(authService, router, toastService) {
        this.authService = authService;
        this.router = router;
        this.toastService = toastService;
    }
    canActivate(_route, _state) {
        if (this.authService.isAuthenticated && this.authService.isAdmin) {
            return true;
        }
        this.toastService.error('Access denied — Admin privileges required.');
        return this.router.createUrlTree(['/dashboard']);
    }
};
AdminGuard = __decorate([
    Injectable({
        providedIn: 'root',
    })
], AdminGuard);
export { AdminGuard };
//# sourceMappingURL=admin.guard.js.map