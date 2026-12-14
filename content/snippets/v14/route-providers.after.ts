import { Routes } from '@angular/router';

import { AdminService } from './admin.service';
import { UsersComponent } from './users.component';

const routes: Routes = [
  {
    path: 'admin',
    providers: [AdminService],
    children: [
      { path: 'users', component: UsersComponent },
    ],
  },
];
