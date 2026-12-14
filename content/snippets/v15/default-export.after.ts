import { Routes } from '@angular/router';

// settings.component.ts has:
// export default class SettingsComponent {}

const routes: Routes = [
  {
    path: 'settings',
    loadComponent: () => import('./settings.component'),
  },
];
