import { __decorate } from "tslib";
// records.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RecordsComponent } from './records.component';
const routes = [{ path: '', component: RecordsComponent }];
let RecordsModule = class RecordsModule {
};
RecordsModule = __decorate([
    NgModule({
        declarations: [RecordsComponent],
        imports: [CommonModule, FormsModule, RouterModule.forChild(routes)],
    })
], RecordsModule);
export { RecordsModule };
//# sourceMappingURL=records.module.js.map