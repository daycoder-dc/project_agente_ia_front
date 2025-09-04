import { Component, inject, signal, viewChild } from "@angular/core";
import { TopBarService } from "./topbar-service";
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
    }
  `,
  imports: [
    Menubar,
    Button,
    Avatar,
    Menu
  ],
  providers: [
    TopBarService
  ]
})
export class TopBar {
  private readonly menu = viewChild.required<Menu>("menu");
  private readonly topbar_service = inject(TopBarService);
  private readonly signal_image_avatar = signal("");

  ngOnInit() {
    this.signal_image_avatar.set(this.topbar_service.defualtAvatar);
  }

  protected get uiMenubar() {
    return UI_MENU_BAR
  }

  protected get image_avatar() {
    return this.signal_image_avatar();
  }

  protected readonly menu_items = [
    {
      label: 'Cerrar sesión',
      icon: 'pi pi-times',
      command: () => this.topbar_service.cerrar_sesion()
    }
  ]

  protected menu_click(e: Event) {
    const menu = this.menu();
    menu.toggle(e);
  }
}
