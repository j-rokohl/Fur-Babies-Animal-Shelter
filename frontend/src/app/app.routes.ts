import { Routes } from '@angular/router';
import { petRoutes } from './pets/pet.routes';
import { NotFoundPage } from './not-found-page';
import { authRoutes } from './auth/auth.routes';
import { guestGuard } from './auth/guards/guest-guard';
import { Login } from './auth/pages/login/login';


export const routes: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'pets'}, 
    {path: 'login', component: Login, canActivate: [guestGuard]},
    ...petRoutes, 
    ...authRoutes,
    {path: '**', component: NotFoundPage },
];
