import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, inject, viewChild } from "@angular/core";
import { UsuarioService } from "@service/usuario-service";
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
      flex-grow: 1;
      overflow: auto;
    }
  `,
  imports: [
    RouterOutlet,
    MenuCustom,
    TopBar,
    SwalComponent,
  ]
})
export class Home {
  protected readonly usuarioService = inject(UsuarioService);

  private readonly swal = viewChild.required<SwalComponent>("mySwalHome");

  ngOnInit() {
    const swal = this.swal();
    this.usuarioService.fetchUsuario.subscribe({
      error: (error) => {
        swal.update(errorTemplate(error));
        swal.fire();
      }
    });
  }

  protected get welcome_name() {
    const usuario = this.usuarioService.getUsuario();
    const nombre = usuario.persona?.nombres.split(" ").at(0);
    return nombre ? `Hola, ${nombre}` : "";
  }
}
