import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LoginComponent } from './login.component';
const routes = [{ path: '', component: LoginComponent }];
let LoginModule = class LoginModule {
};
LoginModule = __decorate([
    NgModule({
        declarations: [LoginComponent],
        imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(routes)],
    })
], LoginModule);
export { LoginModule };
//# sourceMappingURL=login.module.js.map