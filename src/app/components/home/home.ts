import { UsuarioService } from "@service/usuario-service";
import { Component, inject } from "@angular/core";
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
  ]
})
export class Home {
  protected readonly usuarioService = inject(UsuarioService);

  ngOnInit() {
    this.usuarioService.fetchUsuario.subscribe({
      error: (error) => {
        console.error(error);
      }
    });
  }

  protected get welcome_name() {
    const usuario = this.usuarioService.getUsuario();
    const nombre = usuario.persona?.nombres.split(" ").at(0);
    return nombre ? `Hola, ${nombre}` : "";
  }
}
