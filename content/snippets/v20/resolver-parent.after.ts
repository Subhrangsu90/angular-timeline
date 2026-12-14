import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  Routes,
} from '@angular/router';
import { Invoices } from './invoices';
import { InvoiceList } from './invoice-list';

export const routes: Routes = [
  {
    path: 'customer/:id',
    resolve: {
      customer: (route: ActivatedRouteSnapshot) =>
        inject(Invoices).customer(route.params['id']),
    },
    children: [
      {
        path: 'invoices',
        component: InvoiceList,
        resolve: {
          // The customer of the parent is ready here.
          invoices: (route: ActivatedRouteSnapshot) =>
            inject(Invoices).of(route.data['customer']),
        },
      },
    ],
  },
];
