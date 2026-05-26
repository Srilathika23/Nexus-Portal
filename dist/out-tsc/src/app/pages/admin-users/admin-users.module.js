import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AdminUsersComponent } from './admin-users.component';
import { UserModalComponent } from './user-modal/user-modal.component';
const routes = [{ path: '', component: AdminUsersComponent }];
let AdminUsersModule = class AdminUsersModule {
};
AdminUsersModule = __decorate([
    NgModule({
        declarations: [AdminUsersComponent, UserModalComponent],
        imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(routes)],
    })
], AdminUsersModule);
export { AdminUsersModule };
//# sourceMappingURL=admin-users.module.js.map