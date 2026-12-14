import { Injectable } from '@angular/core';
import { CanMatch, Routes } from '@angular/router';

import { AdminHomeComponent } from './admin-home.component';
import { AuthService } from './auth.service';
import { HomeComponent } from './home.component';

@Injectable({ providedIn: 'root' })
export class AdminOnly implements CanMatch {
  constructor(private auth: AuthService) {}

  canMatch() {
    return this.auth.isAdmin;
  }
}

const routes: Routes = [
  {
    path: 'home',
    component: AdminHomeComponent,
    canMatch: [AdminOnly],
  },
  // Everybody else gets this one, at the same address
  { path: 'home', component: HomeComponent },
];
