import { Routes } from '@angular/router';

import { Login } from './core/login/login';
import { Homen } from './core/homen/homen';

export const routes: Routes = [


    {
        path: 'login',
        component:Login,
        title: 'Login'

    }

];
