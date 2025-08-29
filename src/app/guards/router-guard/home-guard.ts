import { CanActivateFn, Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core";
import { lastValueFrom } from "rxjs";

export const HomeGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const http = inject(HttpClient);

  try {
    await lastValueFrom(
      http.get("v1/usuarios/auth")
    );
  } catch (error) {
    return router.createUrlTree(["/"]);
  }

  return true;
}
