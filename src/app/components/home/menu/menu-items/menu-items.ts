import { Component, model } from "@angular/core";
import { MenuAccesoDto } from "@type/menus.dto";
import { RouterLink } from "@angular/router";

@Component({
  selector: "menu-items",
  templateUrl: "./menu-items.html",
  imports: [
    RouterLink,
  ]
})
export class MenuItems {
  public readonly items = model.required<MenuAccesoDto[]>();

  protected toggle(item: MenuAccesoDto) {
    item.toggle = !item.toggle;
  }
}
