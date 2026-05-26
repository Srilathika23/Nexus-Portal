import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { finalize } from 'rxjs';
import { BehaviorSubject } from 'rxjs';
let LoadingService = class LoadingService {
    constructor() {
        this.activeRequests = 0;
        this.loadingSubject = new BehaviorSubject(false);
        this.loading$ = this.loadingSubject.asObservable();
    }
    show() {
        this.activeRequests++;
        this.loadingSubject.next(true);
    }
    hide() {
        this.activeRequests = Math.max(0, this.activeRequests - 1);
        if (this.activeRequests === 0) {
            this.loadingSubject.next(false);
        }
    }
};
LoadingService = __decorate([
    Injectable({ providedIn: 'root' })
], LoadingService);
export { LoadingService };
let LoadingInterceptor = class LoadingInterceptor {
    constructor(loadingService) {
        this.loadingService = loadingService;
    }
    intercept(req, next) {
        this.loadingService.show();
        return next.handle(req).pipe(finalize(() => this.loadingService.hide()));
    }
};
LoadingInterceptor = __decorate([
    Injectable()
], LoadingInterceptor);
export { LoadingInterceptor };
//# sourceMappingURL=loading.interceptor.js.map