import { MenuAccesoDto, MenuPermisosDto } from "../dto/menus.dto";
import { inject, Injectable, signal } from "@angular/core";
import { BlockUIService } from "./blockui-service";
import { HttpClient } from "@angular/common/http";
import { UsuarioDto } from "@type/usuario-dto";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class GlobalService {
  private readonly blockUI = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  private readonly usuario = signal<Partial<UsuarioDto>>({});
  private readonly menus = signal<MenuAccesoDto[]>([]);

  public get getMenus() {
    return this.menus;
  }

  public get getUsuario() {
    return this.usuario;
  }

  public get fetch_get_access() {
    return new Observable<MenuAccesoDto[]>((subs) => {
      this.blockUI.show();
      this.http.get<MenuAccesoDto[]>("v1/menus/get-menus-access").subscribe({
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

  public get fetch_get_suario() {
    return new Observable((subs) => {
      this.blockUI.show();
      this.http.get<UsuarioDto>("v1/auth/get-user-info").subscribe({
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

  public get fetch_get_permisos() {
    return new Observable<MenuPermisosDto[]>(subs => {
      this.blockUI.show();
      this.http.get<MenuPermisosDto[]>("v1/menus/get-menu-permisos").subscribe({
        next: (res) => {
          this.blockUI.hide();
          subs.next(res);
        },
        complete: () => {
          this.blockUI.hide();
          subs.complete();
        },
        error: (httpError) => {
          this.blockUI.hide();
          subs.error(httpError);
        }
      });
    });
  }
}
