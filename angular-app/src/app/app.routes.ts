
import { Routes } from '@angular/router';
import { Compare } from './pages/compare/compare';
import { CarDetails } from './pages/car-details/car-details';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'compare',
    pathMatch: 'full'
  },
  {
    path: 'compare',
    component: Compare
  },
  {
    path: 'car/:id',
    component: CarDetails
  },
  {
    path: '**',
    redirectTo: 'compare'
  }
];
