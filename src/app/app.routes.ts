import { Routes } from '@angular/router';
import { Login } from './components/LoginRegister/login/login';
import { Register } from './components/LoginRegister/register/register';

export const routes: Routes = [
    {  path:'',  component:Login },
    {path:'register', component:Register}
];
 