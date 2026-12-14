import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { SettingsComponent } from './settings.component';

// settings.module.ts
@NgModule({
  declarations: [SettingsComponent],
  imports: [
    RouterModule.forChild([
      { path: '', component: SettingsComponent },
    ]),
  ],
})
export class SettingsModule {}

// app-routing.module.ts
const routes: Routes = [
  {
    path: 'settings',
    loadChildren: () =>
      import('./settings.module').then(
        (m) => m.SettingsModule
      ),
  },
];
