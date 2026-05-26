import { __decorate } from "tslib";
import { Component } from '@angular/core';
let ToastComponent = class ToastComponent {
    constructor(toastService) {
        this.toastService = toastService;
    }
    ngOnInit() {
        this.toasts$ = this.toastService.toasts$;
    }
    getIcon(type) {
        return { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' }[type] ?? 'ℹ';
    }
    dismiss(id) {
        this.toastService.remove(id);
    }
    trackById(_index, toast) {
        return toast.id;
    }
};
ToastComponent = __decorate([
    Component({
        selector: 'app-toast',
        template: `
    <div class="toast-container">
      <div
        *ngFor="let toast of toasts$ | async; trackBy: trackById"
        class="toast"
        [ngClass]="'toast-' + toast.type"
      >
        <span>{{ getIcon(toast.type) }}</span>
        <span>{{ toast.message }}</span>
        <button class="toast-close" (click)="dismiss(toast.id)">×</button>
      </div>
    </div>
  `,
    })
], ToastComponent);
export { ToastComponent };
//# sourceMappingURL=toast.component.js.map