import { __decorate } from "tslib";
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Validators } from '@angular/forms';
let UserModalComponent = class UserModalComponent {
    constructor(fb) {
        this.fb = fb;
        this.mode = 'create';
        this.userData = null;
        this.save = new EventEmitter();
        this.cancel = new EventEmitter();
        this.errorMsg = '';
        this.departments = [
            'Engineering', 'Marketing', 'Sales',
            'Operations', 'Finance', 'HR', 'Security', 'Compliance',
        ];
    }
    ngOnInit() {
        // Build form with conditional validators
        this.userForm = this.fb.group({
            userId: [
                { value: this.userData?.userId ?? '', disabled: this.mode === 'edit' },
                [Validators.required, Validators.minLength(2)],
            ],
            name: [this.userData?.name ?? '', Validators.required],
            email: [this.userData?.email ?? '', [Validators.required, Validators.email]],
            password: ['', this.mode === 'create' ? [Validators.required, Validators.minLength(6)] : []],
            role: [this.userData?.role ?? 'General User', Validators.required],
            department: [this.userData?.department ?? 'Engineering', Validators.required],
            status: [this.userData?.status ?? 'active', Validators.required],
        });
    }
    isInvalid(field) {
        const ctrl = this.userForm.get(field);
        return !!(ctrl && ctrl.invalid && (ctrl.dirty || ctrl.touched));
    }
    onSubmit() {
        if (this.userForm.invalid)
            return;
        const val = this.userForm.getRawValue(); // getRawValue includes disabled fields
        if (this.mode === 'create') {
            const payload = {
                userId: val['userId'],
                name: val['name'],
                email: val['email'],
                password: val['password'],
                role: val['role'],
                department: val['department'],
                status: val['status'],
            };
            this.save.emit({ mode: 'create', data: payload });
        }
        else {
            const payload = {
                name: val['name'],
                email: val['email'],
                role: val['role'],
                department: val['department'],
                status: val['status'],
            };
            this.save.emit({ mode: 'edit', data: payload, userId: this.userData.userId });
        }
    }
    onOverlayClick(event) {
        if (event.target.classList.contains('modal-overlay')) {
            this.cancel.emit();
        }
    }
};
__decorate([
    Input()
], UserModalComponent.prototype, "mode", void 0);
__decorate([
    Input()
], UserModalComponent.prototype, "userData", void 0);
__decorate([
    Output()
], UserModalComponent.prototype, "save", void 0);
__decorate([
    Output()
], UserModalComponent.prototype, "cancel", void 0);
UserModalComponent = __decorate([
    Component({
        selector: 'app-user-modal',
        template: `
    <div class="modal-overlay" (click)="onOverlayClick($event)">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-title">
            {{ mode === 'create' ? 'New User' : 'Edit: ' + userData?.name }}
          </div>
          <button class="modal-close" (click)="cancel.emit()">×</button>
        </div>

        <div class="modal-body">
          <div class="error-msg" *ngIf="errorMsg">{{ errorMsg }}</div>

          <form [formGroup]="userForm">

            <div class="form-group">
              <label class="form-label">User ID</label>
              <input
                type="text"
                formControlName="userId"
                class="form-input"
                placeholder="e.g. jsmith"
                [readonly]="mode === 'edit'"
              />
              <span class="field-error" *ngIf="isInvalid('userId')">Required</span>
            </div>

            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input
                type="text"
                formControlName="name"
                class="form-input"
                placeholder="John Smith"
              />
              <span class="field-error" *ngIf="isInvalid('name')">Required</span>
            </div>

            <div class="form-group">
              <label class="form-label">Email</label>
              <input
                type="email"
                formControlName="email"
                class="form-input"
                placeholder="jsmith@nexus.io"
              />
              <span class="field-error" *ngIf="isInvalid('email')">Valid email required</span>
            </div>

            <!-- Password only shown on create -->
            <div class="form-group" *ngIf="mode === 'create'">
              <label class="form-label">Password</label>
              <input
                type="password"
                formControlName="password"
                class="form-input"
                placeholder="Minimum 6 characters"
              />
              <span class="field-error" *ngIf="isInvalid('password')">Min 6 characters</span>
            </div>

            <div class="form-group">
              <label class="form-label">Role</label>
              <select formControlName="role" class="form-select">
                <option value="General User">General User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Department</label>
              <select formControlName="department" class="form-select">
                <option *ngFor="let dept of departments" [value]="dept">{{ dept }}</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Status</label>
              <select formControlName="status" class="form-select">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>

          </form>
        </div>

        <div class="modal-footer">
          <button class="btn-cancel" (click)="cancel.emit()">Cancel</button>
          <button class="btn-submit" (click)="onSubmit()" [disabled]="userForm.invalid">
            {{ mode === 'create' ? 'Create User' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>
  `,
    })
], UserModalComponent);
export { UserModalComponent };
//# sourceMappingURL=user-modal.component.js.map