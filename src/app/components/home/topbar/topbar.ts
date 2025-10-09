import { Component, inject, input, viewChild } from "@angular/core";
import { UserDataClient } from "@service/user-data-client";
import { UI_MENU_BAR } from "./ui/ui-menubar";
import { Menubar } from "primeng/menubar";
import { Avatar } from "primeng/avatar";
import { Button } from "primeng/button";
import { Menu } from "primeng/menu";

@Component({
  selector: "home-topBar",
  templateUrl: "./topbar.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: auto;
    }
  `,
  imports: [
    Menubar,
    Button,
    Avatar,
    Menu
  ]
})
export class TopBar {
  public readonly welcome_user = input.required<string>();
  private readonly menu = viewChild.required<Menu>("menu");
  private readonly userDataClient = inject(UserDataClient);

  protected readonly avatars = {
    woman: "assets/img/women-avatar.svg",
    man: "assets/img/man-avatar.svg"
  }

  protected get uiMenubar() {
    return UI_MENU_BAR
  }

  protected get image_avatar() {
    const usuario = this.userDataClient.get_usuario();

    return usuario &&
      usuario.persona?.sexo_id == 2 ?
      this.avatars.woman :
      this.avatars.man;
  }

  protected readonly menu_items = [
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
}
