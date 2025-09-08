import { HttpHandlerFn, HttpRequest } from "@angular/common/http"
import apiConfig from "@config/env/api.config.json";

export const requestInterceptor = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const path = req.url;

  const api = req.clone({
    url:`${apiConfig.backend}/${path}/`,
    withCredentials: apiConfig.credentials
  });

  return next(api);
}
