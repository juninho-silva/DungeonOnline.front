import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { CreateAccount } from './pages/create-account/create-account';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    { path: 'createAccount', component: CreateAccount },
    { path: '**', redirectTo: '' }
];
