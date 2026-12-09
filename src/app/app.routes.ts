import { Routes } from '@angular/router';
import { MainLayout } from './system/main-layout/main-layout';

export const routes: Routes = [
  { path: '', redirectTo: 'system/home', pathMatch: 'full' },
  { path: 'system', component: MainLayout,
  children: [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', loadComponent: () => import('./system/home-page/home-page').then((m) => m.HomePage),},
    { path: 'catalog', loadComponent: () => import('./system/catalog-page/catalog-page').then((m) => m.CatalogPage),},
    { path: 'product/:gameId', loadComponent: () => import('./system/product-page/product-page').then((m) => m.ProductPage),},
    { path: 'manage', loadComponent: () => import('./system/manage-page/manage-page').then((m) => m.ManagePage),},
  ],
  },
  { path: '*', redirectTo: 'system/home' },
];
