import { Component, OnInit } from '@angular/core';
import { ToastService, Toast } from '../../../core/services/toast.service';
import { Observable } from 'rxjs';

@Component({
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
export class ToastComponent implements OnInit {
  toasts$!: Observable<Toast[]>;

  constructor(private toastService: ToastService) {}

  ngOnInit(): void {
    this.toasts$ = this.toastService.toasts$;
  }

  getIcon(type: string): string {
    return { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' }[type] ?? 'ℹ';
  }

  dismiss(id: string): void {
    this.toastService.remove(id);
  }

  trackById(_index: number, toast: Toast): string {
    return toast.id;
  }
}
