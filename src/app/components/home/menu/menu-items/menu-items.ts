import { Component, model } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MenuType } from "./type/menu-type";

@Component({
  selector: "menu-items",
  templateUrl: "./menu-items.html",
  imports: [
    RouterLink
  ]
})
export class MenuItems {
  public readonly items = model.required<MenuType[]>();

  protected toggle(item: MenuType) {
    item.show = !item.show;
  }
}
