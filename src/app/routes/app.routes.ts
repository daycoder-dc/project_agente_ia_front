import { LoginGuard } from '@guard/router-guard/login-guard';
import { HomeGuard } from '@guard/router-guard/home-guard';
import { CookieService } from "ngx-cookie-service";
import { Login } from '@component/login/login';
import { Home } from '@component/home/home';
import { HomeRoutes } from './home.routes';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: "",
    title: "HLA - Login",
    canActivate: [ LoginGuard ],
    providers: [ CookieService ],
    component: Login
  },
  {
    path: "home",
    title: "HLA - Home",
    canActivate: [ HomeGuard ],
    component: Home,
    children: HomeRoutes
  }
];
