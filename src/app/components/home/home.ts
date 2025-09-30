import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, inject, viewChild } from "@angular/core";
import { GlobalService } from "@service/global-service";
import { errorTemplate } from "@hook/pretty-sweetalert";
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
  protected readonly globalService = inject(GlobalService);

  protected ngOnInit() {
    const swal = this.swal();

    this.globalService.fetch_get_suario.subscribe({
      error: (error) => {
        swal.update(errorTemplate(error));
        swal.fire();
      }
    });
  }

  protected get welcome_name() {
    const usuario = this.globalService.usuario();

    if (usuario) {
      const nombre = usuario.persona?.nombres.split(" ").at(0);
      return nombre ? `Hola, ${nombre}` : "";
    }

    return "Hola";
  }
}
