import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import { requestInterceptor } from "@config/interceptors/request-interceptor";
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideSweetAlert2 } from "@sweetalert2/ngx-sweetalert2";
import { bootstrapApplication } from '@angular/platform-browser';
import { customPreset } from "@config/prime-preset/prime-preset";
import { ApplicationConfig, provideBrowserGlobalErrorListeners,
provideZonelessChangeDetection } from '@angular/core';
import { routes } from './app/routes/app.routes';
import { providePrimeNG } from "primeng/config";
import { es } from "primelocale/js/es.js";
import { App } from './app/app';

const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes,
      withComponentInputBinding()
    ),
    provideAnimationsAsync(),
    provideHttpClient(
      withFetch(),
      withInterceptors([ requestInterceptor ])
    ),
    providePrimeNG({
      ripple: true,
      theme: {
        preset: customPreset,
        options: {
          darkModeSelector: '.mode-dark'
        },
      },
      zIndex: {
        modal: 1100,    // dialog, sidebar
        overlay: 1000,  // dropdown, overlaypanel
        menu: 1000,     // overlay menus
        tooltip: 1100,   // tooltip
      },
      translation: es
    }),
    provideSweetAlert2({
      fireOnInit: false,
      dismissOnDestroy: true,
    })
  ]
}

bootstrapApplication(App, appConfig).catch(
  (err) => console.error(err)
);
