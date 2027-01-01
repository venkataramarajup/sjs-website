import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';

export const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
    title: 'Home | SJS Shakti — Sri Jagadambika Charitable Trust (R)',
  },
  {
    path: 'products',
    component: ProductsComponent,
    title: 'Products | SJS Shakti — Pure Homemade Spices',
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
