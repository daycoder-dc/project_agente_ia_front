import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, inject, viewChild } from "@angular/core";
import { UserDataClient } from "@service/user-data-client";
import { RouterOutlet } from "@angular/router";
import { TopBar } from "./topbar/topbar";
import { MenuCustom } from "./menu/menu";

@Component({
  selector: "app-home",
  templateUrl: "./home.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100vw;
      height: 100vh;
      overflow: hidden;
    }
  `,
  imports: [
    SwalComponent,
    RouterOutlet,
    MenuCustom,
    TopBar,
  ]
})
export class Home {
  private readonly swal = viewChild.required<SwalComponent>("mySwalHome");
  protected readonly userDataClient = inject(UserDataClient);

  protected get welcome_name() {
    const usuario = this.userDataClient.get_usuario();

    if (usuario) {
      const nombre = usuario.persona?.nombres.split(" ").at(0);
      return nombre ? `Hola, ${nombre}` : "";
    }

    return "Hola";
  }
}
