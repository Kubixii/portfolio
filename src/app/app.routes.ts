import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: ':lang',
    component: PortfolioComponent,
  },
  {
    path: '**',
    pathMatch: 'full',
    redirectTo: '/pl',
  },
];
