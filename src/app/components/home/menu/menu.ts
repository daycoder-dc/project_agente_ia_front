import { Component, inject, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UsuarioService } from "@service/usuario-service";
import { errorTemplate } from "@hook/pretty-sweetalert";
import { MenuItems } from "./menu-items/menu-items";
import { RouterLink } from "@angular/router";
import { NgClass } from "@angular/common";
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
    SwalComponent,
    RouterLink,
    MenuItems,
    NgClass,
    Button,
  ]
})
export class MenuCustom {
  private readonly swal = viewChild.required<SwalComponent>("mySwalMenu");

  protected readonly usuarioService = inject(UsuarioService);

  protected show_menu = false;

  protected ngOnInit() {
    const swal = this.swal();

    this.usuarioService.fetchMenu.subscribe({
      error: (error) => {
        swal.update(errorTemplate(error));
        swal.fire();
      }
    });
  }

  protected get items() {
    return this.usuarioService.getMenus();
  }

  protected fn_toggle_menu() {
    this.show_menu = !this.show_menu;
  }
}
