import { Component, model } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "menu-items",
  templateUrl: "./menu-items.html",
  imports: [
    RouterLink
  ]
})
export class MenuItems {
  public readonly items = model.required<MenuItemType[]>();

  protected toggle(item: MenuItemType) {
    item.show = !item.show;
  }
}

export type MenuItemType = {
  id: number;
  label: string;
  orden: number;
  icon?: string;
  path?: string;
  items?: MenuItemType[];
  show?: boolean;
}
