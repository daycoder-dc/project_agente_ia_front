import { Component, model } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MenuDto } from "@type/menu-dto";

@Component({
  selector: "menu-items",
  templateUrl: "./menu-items.html",
  imports: [
    RouterLink,
  ]
})
export class MenuItems {
  public readonly items = model.required<MenuDto[]>();

  protected toggle(item: MenuDto) {
    item.show = !item.show;
  }
}
