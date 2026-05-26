import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { AdminUsersComponent } from './admin-users.component';
import { UserModalComponent } from './user-modal/user-modal.component';

const routes: Routes = [{ path: '', component: AdminUsersComponent }];

@NgModule({
  declarations: [AdminUsersComponent, UserModalComponent],
  imports: [CommonModule, ReactiveFormsModule, RouterModule.forChild(routes)],
})
export class AdminUsersModule {}
