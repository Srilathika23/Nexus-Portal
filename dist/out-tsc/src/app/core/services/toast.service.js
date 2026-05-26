import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
let ToastService = class ToastService {
    constructor() {
        this.toastsSubject = new BehaviorSubject([]);
        this.toasts$ = this.toastsSubject.asObservable();
    }
    show(message, type = 'info', duration = 3500) {
        const id = Math.random().toString(36).slice(2);
        const toast = { id, message, type };
        this.toastsSubject.next([...this.toastsSubject.value, toast]);
        setTimeout(() => this.remove(id), duration);
    }
    success(message) { this.show(message, 'success'); }
    error(message) { this.show(message, 'error', 5000); }
    info(message) { this.show(message, 'info'); }
    warning(message) { this.show(message, 'warning'); }
    remove(id) {
        this.toastsSubject.next(this.toastsSubject.value.filter((t) => t.id !== id));
    }
};
ToastService = __decorate([
    Injectable({
        providedIn: 'root',
    })
], ToastService);
export { ToastService };
//# sourceMappingURL=toast.service.js.map