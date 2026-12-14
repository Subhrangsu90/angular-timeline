import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AdminService } from './admin.service';
import { UsersComponent } from './users.component';

// Needed only to give these pages their own service
@NgModule({
  declarations: [UsersComponent],
  imports: [
    RouterModule.forChild([
      { path: 'users', component: UsersComponent },
    ]),
  ],
  providers: [AdminService],
})
export class AdminModule {}

const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () =>
      import('./admin.module').then((m) => m.AdminModule),
  },
];
