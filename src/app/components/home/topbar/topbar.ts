import { Component, inject, input, viewChild } from "@angular/core";
import { GlobalService } from "@service/global-service";
import { UI_MENU_BAR } from "./ui/ui-menubar";
import { Menubar } from "primeng/menubar";
import { Router } from "@angular/router";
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

  private readonly globalService = inject(GlobalService);
  private readonly router = inject(Router);

  protected readonly avatars = {
    woman: "assets/img/women-avatar.svg",
    man: "assets/img/man-avatar.svg"
  }

  protected get uiMenubar() {
    return UI_MENU_BAR
  }

  protected get image_avatar() {
    const usuario = this.globalService.getUsuario()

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
        this.globalService.fetchLogout.subscribe({
          complete: () => {
            this.router.navigate(["/"]);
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
