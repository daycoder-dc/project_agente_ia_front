import { Component, inject, signal, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { ProgressSpinner } from "primeng/progressspinner";
import { UsuarioService } from "@service/usuario-service";
import { MenuItems } from "./menu-items/menu-items";
import { Button } from "primeng/button";

@Component({
  selector: "home-menu",
  templateUrl: "./menu.html",
  styles: `
    :host {
      display: flex;
    }
  `,
  imports: [
    ProgressSpinner,
    SwalComponent,
    MenuItems,
    Button,
  ]
})
export class MenuCustom {
  private readonly swal = viewChild.required<SwalComponent>("mySwal");

  protected readonly usuarioService = inject(UsuarioService);
  protected readonly expand_menu = signal(false);

  ngOnInit() {
    const swal = this.swal();

    this.usuarioService.fetchMenu.subscribe({
      error: (error) => {
        swal.update({
          icon: "error",
          text: `Ocurrio un error interno: ${error.statusText ?? '500'}`
        });

        swal.fire();
      }
    });
  }

  protected get items() {
    return this.usuarioService.getMenus();
  }
}
