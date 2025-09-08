import { MenuType } from "@component/home/menu/menu-items/type/menu-type";
import { inject, Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class UsuarioService {
  private readonly menus = signal<MenuType[]>([]);
  private readonly http = inject(HttpClient);
  private readonly paths = [
    "v1/menus/structure"
  ]

  public get getMenus() {
    return this.menus;
  }

  public get fetchMenu() {
    return new Observable<MenuType[]>((subcriber) => {
      this.http.get<MenuType[]>(this.paths[0]).subscribe({
        next: (res) => {
          this.menus.set(res);
          subcriber.next(res);
        },
        complete: () => {
          subcriber.complete();
        },
        error: (error) => {
          subcriber.error(error);
        }
      });
    });
  }
}
