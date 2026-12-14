import { Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'settings',
    loadComponent: () =>
      import('./settings.component').then(
        (m) => m.SettingsComponent
      ),
  },
];
