import { ActivatedRouteSnapshot, CanActivateChildFn,
  CanActivateFn, Router, RouterStateSnapshot } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core";
import { lastValueFrom } from "rxjs";

export const HomeGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const http = inject(HttpClient);

  try {
    await lastValueFrom(
      http.get("v1/auth")
    );
  } catch (error) {
    return router.createUrlTree(["/"]);
  }

  return true;
}

export const AccessGuard: CanActivateChildFn = async (childRoute:ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const router = inject(Router);
  const http = inject(HttpClient);

  try {
    await lastValueFrom(
      http.get("v1/menus/verify", { params: { path: state.url }})
    );
  } catch (httpException) {
    return router.createUrlTree(["/home"]);
  }

  return true;
}
