import { Routes } from '@angular/router';
import { HotelComp } from './hotel-comp/hotel-comp';
import { AddHotelComp } from './add-hotel-comp/add-hotel-comp';
import { authGuard } from './auth-guard';
import { Login } from './login/login';
import { roleGuard } from './role-guard';

export const routes: Routes = [
    { path: 'hotels', component: HotelComp ,canActivate:[authGuard]},
    { path: 'add-hotel', component: AddHotelComp ,canActivate:[authGuard,roleGuard], data:{role:'admin'}},
    { path: 'login', component: Login },

    { path: '', redirectTo: '/login', pathMatch: 'full' }
];
