import { MenuItems, MenuItemType } from "./menu-items/menu-items";
import { Component, inject, signal } from "@angular/core";
import { ProgressSpinner } from "primeng/progressspinner";
import { SwalService } from "@service/swal-service";
import { HttpClient } from "@angular/common/http";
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
    ProgressSpinner,
    MenuItems,
    Button,
  ]
})
export class MenuCustom {
  protected readonly items = signal<MenuItemType[]>([]);
  protected readonly expand_menu = signal(false);

  private readonly swal = inject(SwalService);
  private readonly http = inject(HttpClient);

  ngOnInit() {
    this.fetchMenu();
  }

  private async fetchMenu() {
    const path = "v1/modulos/menus/get-menu";

    this.http.get<MenuItemType[]>(path).subscribe({
      next: (res) => {
        this.items.set(res);
      },
      error: (error) => {
        console.error(error);

        this.swal.show({
          icon: "error",
          text: error.statusText
        });
      }
    });
  }

  protected menu_expand() {

  }
}
