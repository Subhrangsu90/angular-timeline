import { Routes } from '@angular/router';
import { EditFile } from './edit-file';
import { ShowFile } from './show-file';

export const routes: Routes = [
  // /files/photos/2025/sea.jpg/edit
  { path: 'files/**/edit', component: EditFile },
  // /files/photos/2025/sea.jpg
  { path: 'files/**', component: ShowFile },
];
