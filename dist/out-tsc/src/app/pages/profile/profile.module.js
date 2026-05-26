import { __decorate } from "tslib";
// profile.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProfileComponent } from './profile.component';
const routes = [{ path: '', component: ProfileComponent }];
let ProfileModule = class ProfileModule {
};
ProfileModule = __decorate([
    NgModule({
        declarations: [ProfileComponent],
        imports: [CommonModule, RouterModule.forChild(routes)],
    })
], ProfileModule);
export { ProfileModule };
//# sourceMappingURL=profile.module.js.map