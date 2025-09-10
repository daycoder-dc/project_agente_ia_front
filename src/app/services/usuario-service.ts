import { inject, Injectable, signal } from "@angular/core";
import { BlockUIService } from "./blockui-service";
import { HttpClient } from "@angular/common/http";
import { UsuarioDto } from "@type/usuario-dto";
import { MenuDto } from "../dto/menu-dto";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class UsuarioService {
  private readonly blockUI = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  private readonly usuario = signal<Partial<UsuarioDto>>({});
  private readonly menus = signal<MenuDto[]>([]);

  private readonly paths = [
    "v1/menus/structure",
    "v1/auth/get-user-info"
  ]

  public get getMenus() {
    return this.menus;
  }

  public get getUsuario() {
    return this.usuario;
  }

  public get fetchMenu() {
    return new Observable<MenuDto[]>((subs) => {
      this.blockUI.show();
      this.http.get<MenuDto[]>(this.paths[0]).subscribe({
        next: (res) => {
          this.menus.set(res);
          subs.next(res);
          this.blockUI.hide();
        },
        complete: () => {
          subs.complete();
          this.blockUI.hide();
        },
        error: (error) => {
          subs.error(error);
          this.blockUI.hide();
        }
      });
    });
  }

  public get fetchUsuario() {
    return new Observable((subs) => {
      this.blockUI.show();
      this.http.get<UsuarioDto>(this.paths[1]).subscribe({
        next: (res) => {
          this.usuario.set(res);
          subs.next(res);
          this.blockUI.hide();
        },
        complete: () => {
          subs.complete();
          this.blockUI.hide();
        },
        error: (error) => {
          subs.error(error);
          this.blockUI.hide();
        }
      })
    });
  }

  public get fetchLogout() {
    return new Observable((subs) => {
      this.blockUI.show();
      this.http.get("v1/auth/log-out").subscribe({
        complete: () => {
          this.blockUI.hide();
          subs.complete();
        },
        error: (error) => {
          subs.error(error);
        }
      });
    });
  }
}
