import { AccessGuard, HomeGuard } from '@guard/router-guard/home-guard';
import { LoginGuard } from '@guard/router-guard/login-guard';
import { CookieService } from "ngx-cookie-service";
import { Login } from '@component/login/login';
import { Home } from '@component/home/home';
import { HomeRoutes } from './home.routes';
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: "",
    title: "Login",
    canActivate: [ LoginGuard ],
    providers: [ CookieService ],
    component: Login
  },
  {
    path: "recovery",
    title: "Recovery ",
    canActivate: [ LoginGuard ],
    providers: [ CookieService],
    loadComponent: () => import("@component/recovery/recovery")
      .then(m => m.Recovery)
  },
  {
    path: "home",
    title: "Home",
    canActivate: [ HomeGuard, AccessGuard ],
    component: Home,
    children: HomeRoutes
  }
];
