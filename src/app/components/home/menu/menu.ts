import { UserDataClient } from "@service/user-data-client";
import { MenuItems } from "./menu-items/menu-items";
import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { NgClass } from "@angular/common";
import { Button } from "primeng/button";

@Component({
  selector: "home-menu",
  templateUrl: "./menu.html",
  styles: `
    :host {
      display: flex;
      width: auto;
      height: 100%;
    }
  `,
  imports: [
    RouterLink,
    MenuItems,
    NgClass,
    Button,
  ]
})
export class MenuCustom {
  protected readonly userDataClient = inject(UserDataClient);
  protected show_menu = false;

  protected get items() {
    return this.userDataClient.get_menu();
  }

  protected fn_toggle_menu() {
    this.show_menu = !this.show_menu;
  }
}
