import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { throwError, catchError } from 'rxjs';
let AuthInterceptor = class AuthInterceptor {
    constructor(authService, toastService) {
        this.authService = authService;
        this.toastService = toastService;
    }
    intercept(req, next) {
        const token = this.authService.token;
        // Clone request and attach Authorization header if token exists
        const authReq = token
            ? req.clone({
                setHeaders: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'application/json',
                },
            })
            : req;
        return next.handle(authReq).pipe(catchError((error) => {
            if (error.status === 401) {
                // Token expired — force logout
                this.toastService.error('Session expired. Please login again.');
                this.authService.logout();
            }
            else if (error.status === 403) {
                this.toastService.error('Access denied — insufficient permissions.');
            }
            else if (error.status === 0) {
                this.toastService.error('Cannot reach server. Is the backend running?');
            }
            return throwError(() => error);
        }));
    }
};
AuthInterceptor = __decorate([
    Injectable()
], AuthInterceptor);
export { AuthInterceptor };
//# sourceMappingURL=auth.interceptor.js.map