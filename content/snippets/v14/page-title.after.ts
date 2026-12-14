import { Routes } from '@angular/router';

import { CartComponent } from './cart.component';
import { HomeComponent } from './home.component';

const routes: Routes = [
  { path: '', title: 'Home', component: HomeComponent },
  {
    path: 'cart',
    title: 'Your cart',
    component: CartComponent,
  },
];
