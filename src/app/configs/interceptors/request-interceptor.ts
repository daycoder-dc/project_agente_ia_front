import { HttpHandlerFn, HttpRequest } from "@angular/common/http"
import apiConfig from "@config/api/api.config.json";

export const requestInterceptor = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const path = req.url;

  const api = req.clone({
    url:`${apiConfig.target}/${path}`,
    withCredentials: true
  });

  return next(api);
}
