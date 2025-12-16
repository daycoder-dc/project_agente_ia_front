import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, inject, viewChild } from "@angular/core";
import { UserDataClient } from "@service/user-data-client";
import { RouterOutlet } from "@angular/router";
import { Menubar } from "primeng/menubar";
import { Avatar } from "primeng/avatar";
import { Button } from "primeng/button";
import { Menu } from "primeng/menu";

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
    Menubar,
    Avatar,
    Button,
    Menu,
  ]
})
export class Home {
  private readonly menu = viewChild.required<Menu>("menu");
  private readonly userDataClient = inject(UserDataClient);

  protected readonly avatars = {
    woman: "assets/img/women-avatar.svg",
    man: "assets/img/man-avatar.svg"
  }

  protected get bar_menu_items() {
    return this.userDataClient.menu_bar.asReadonly();
  }

  protected get UImenubar() {
    return {
      root: {
        borderRadius: "none",
        padding: "0"
      },
      colorScheme: {
        light: {
          root: {
            background: "{primary.200}",
            borderColor: "none",
          },
          item: {
            color: "#FFF",
            focusBackground: "{primary.50}",
            activeBackground: "{primary.50}",
            icon: {
              color: "#FFF"
            }
          },
          submenu: {
            background: "{primary.200}",
            color: "#FFF",
            icon: {
              color: "#FFF"
            }
          }
        }
      }
    }
  }

  protected get image_avatar() {
    const usuario = this.userDataClient.get_usuario();

    return usuario &&
      usuario.persona?.sexo_id == 2 ?
      this.avatars.woman :
      this.avatars.man;
  }

  protected readonly perfil_menu_items = [
    {
      label: 'Cerrar sesión',
      icon: 'pi pi-times',
      command: () => {
        this.userDataClient.fetchLogout.subscribe({
          complete: () => {
            document.location.reload();
          },
          error: (error) => {
            console.error(error);
          }
        });
      }
    }
  ]

  protected menu_click(e: Event) {
    const menu = this.menu();
    menu.toggle(e);
  }

  protected welcome_name() {
    const usuario = this.userDataClient.get_usuario();

    if (usuario) {
      const nombre = usuario.persona?.nombres.split(" ").at(0);
      return nombre ? `Hola, ${nombre}` : "";
    }

    return "Hola";
  }
}
