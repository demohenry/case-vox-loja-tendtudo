import { Routes } from '@angular/router';
import { LoginPageComponent } from '../login-page/login-page.component';
import { loginRedirectGUard } from './guards/login-redirect.guard';

export const ACCOUNT_ROUTES: Routes = [
  { path: '', component: LoginPageComponent, canActivate: [loginRedirectGUard] },
  { path: 'login', redirectTo: '', pathMatch: 'full'},
  {
    path: 'user',
    loadComponent: () =>
      import('./page/user-area/user-area.component').then(m => m.UserAreaComponent),
    children: [{
       path: 'profile',
      loadComponent: () => import('./page/personal-data/personal-data.component').then(m => m.PersonalDataComponent)
    },
    {
      path: 'adresses',
        loadComponent: () => import('./page/user-addresses/user-addresses.component')
          .then(m => m.UserAddressesComponent)
    },
    { path: '', pathMatch: 'full', redirectTo: 'profile' }
  ]
  },
];
