import { CanActivateFn, Router } from "@angular/router";
import { CookieService } from "ngx-cookie-service";
import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core";
import { lastValueFrom } from "rxjs";

export const LoginGuard: CanActivateFn = async () => {
  const cookies = inject(CookieService);
  const http = inject(HttpClient);
  const router = inject(Router);

  if (cookies.get("rubbing") == "") {
    try {
      await lastValueFrom(
        http.get("v1/usuarios/auth")
      );

      return router.createUrlTree(["/home"]);
    } catch (_) {}
  }

  return true;
}
