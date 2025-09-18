import { ProgressSpinner } from "primeng/progressspinner";
import { BlockUIService } from "@service/blockui-service";
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BlockUI } from "primeng/blockui";

@Component({
  selector: 'app-root',
  templateUrl: "./app.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
      overflow: auto;
    }
  `,
  imports: [
    ProgressSpinner,
    RouterOutlet,
    BlockUI,
  ],
})
export class App {
  private readonly blockUIService = inject(BlockUIService);

  protected ngOnInit() {
    console.log(
      "%c✦✦✦ Bienvenido al Espacio del Desarrollador ✦✦✦",
      "color: white; background: linear-gradient(90deg, #ff512f, #dd2476); font-size: 24px; font-weight: bold; padding: 12px 20px; border-radius: 8px;"
    );

    console.log(`%c
      ██╗  ██╗██╗     █████╗
      ██║  ██║██║    ██╔══██╗
      ███████║██║    ███████║
      ██╔══██║██║    ██╔══██║
      ██║  ██║██║    ██║  ██║
      ╚═╝  ╚═╝╚═╝    ╚═╝  ╚═╝

      %c 🚀 Plataforma IA para tus PQRs - HLA 🚀
      %c Automatización + Soporte + Inteligencia
      `,
      "color: #1976d2; font-size:14px; font-weight:bold;",
      "color: #ff4081; font-size:18px; font-weight:bold;",
      "color: #4caf50; font-size:14px; font-style:italic;"
    );

    console.log(
      "%c🚀 Aquí se cocina el futuro de tu app 🚀",
      "color: #1976d2; font-size: 18px; font-weight: bold; padding: 8px;"
    );

    console.log(
      "%c⚠️ Consejo: No pegues código raro aquí, podría ser peligroso.",
      "color: red; font-size: 14px; font-weight: bold;"
    );

    console.log(
      "%cHecho con ❤ en Angular",
      "color: #4caf50; font-size: 16px; font-style: italic;"
    );
  }

  protected get blockUI() {
    return this.blockUIService.status;
  }
}
