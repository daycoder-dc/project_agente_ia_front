import { CanActivateFn, Router } from "@angular/router";
import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core";
import { lastValueFrom } from "rxjs";

export const LoginGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const http = inject(HttpClient);

  try {
    await lastValueFrom(
      http.get("v1/usuarios/auth")
    );

    return router.createUrlTree(["/home"]);
  } catch (_) {}

  return true;
}
