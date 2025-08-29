import { HttpHandlerFn, HttpRequest } from "@angular/common/http"

export const requestInterceptor = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const path = req.url;

  const api = req.clone({
    url:`http://localhost:3200/${path}`,
    withCredentials: true
  });

  return next(api);
}
