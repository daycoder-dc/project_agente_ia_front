import { MenuAccesoDto, MenuPermisosDto } from "../dto/menus.dto";
import { inject, Injectable, signal } from "@angular/core";
import { BlockUIService } from "./blockui-service";
import { HttpClient } from "@angular/common/http";
import { UsuarioDto } from "@type/usuario-dto";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class UserDataClient {
  private readonly blockUI = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  private readonly usuario = signal<UsuarioDto | null>(null);
  private readonly menus = signal<MenuAccesoDto[]>([]);

  public get_usuario = this.usuario.asReadonly();
  public get_menu = this.menus.asReadonly();

  constructor() {
    this.fetch_get_suario();
    this.fetch_get_access();
  }

  public fetch_get_access() {
    this.blockUI.show();
    this.http.get<MenuAccesoDto[]>("v1/menus/get-menus-access").subscribe({
      next: (res) => {
        this.menus.set(res);
      },
      complete: () => {
        this.blockUI.hide();
      },
      error: (error) => {
        console.error(error);
        this.blockUI.hide();
      }
    });
  }

  public fetch_get_suario() {
    this.blockUI.show();
    this.http.get<UsuarioDto>("v1/auth/get-user-info").subscribe({
      next: (res) => {
        this.usuario.set(res);
      },
      complete: () => {
        this.blockUI.hide();
      },
      error: (error) => {
        console.log(error);
        this.blockUI.hide();
      }
    });
  }

  public get fetchLogout() {
    return new Observable((subs) => {
      this.blockUI.show();
      this.http.get("v1/auth/log-out").subscribe({
        complete: () => {
          subs.complete();
          this.blockUI.hide();
        },
        error: (error) => {
          this.blockUI.hide();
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
          subs.next(res);
        },
        complete: () => {
          subs.complete();
          this.blockUI.hide();
        },
        error: (httpError) => {
          this.blockUI.hide();
          subs.error(httpError);
        }
      });
    });
  }
}
