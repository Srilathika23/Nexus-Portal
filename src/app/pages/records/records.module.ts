// records.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RecordsComponent } from './records.component';

const routes: Routes = [{ path: '', component: RecordsComponent }];

@NgModule({
  declarations: [RecordsComponent],
  imports: [CommonModule, FormsModule, RouterModule.forChild(routes)],
})
export class RecordsModule {}
