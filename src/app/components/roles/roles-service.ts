import { FormArray, FormControl, FormGroup, Validators } from "@angular/forms";
import { MenuAccesoMap, MenuDto, MenuRelacionDto } from "@type/menus.dto";
import { inject, Injectable, signal } from "@angular/core";
import { UserDataClient } from "@service/user-data-client";
import { BlockUIService } from "@service/blockui-service";
import { HttpClient } from "@angular/common/http";
import { lastValueFrom, Observable } from "rxjs";
import { RolDto } from "@type/rol-dto";

@Injectable({ providedIn: "root" })
export class RolService {
  private readonly userDataClient = inject(UserDataClient);
  private readonly block = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  public readonly rolesDto = signal<RolDto[]>([]);
  public readonly rolId = signal(0);
  public readonly menuId = signal(0);

  public readonly permisos = signal({
    p_ver: false,
    p_crear: false,
    p_editar: false,
    p_eliminar: false,
  });

  public createFormRol() {
    return new FormGroup<FormRol>({
      id: new FormControl(0, { nonNullable: true }),
      nombre: new FormControl("", { nonNullable: true, validators: [Validators.required] }),
      menu: new FormArray<FormGroup<FormRolMenu>>([])
    });
  }

  public async loadMenu(form: FormGroup<FormRol>) {
    this.block.show();

    const menu_response = await lastValueFrom(
      this.http.get<MenuDto[]>("v1/menus/all")
    );

    const relaciones = await lastValueFrom(
      this.http.get<MenuRelacionDto[]>("v1/menus/get-menus-relaciones")
    );

    const menu = menu_response.filter(it => it.base == false);
    const menu_map = new Map<number, MenuAccesoMap>();
    const menu_origin = new Array<MenuAccesoMap>();
    const hijos = new Set(relaciones.map(it => it.hijo_menu_id));

    menu.forEach(item => {
      menu_map.set(item.id, {
        id: item.id,
        nombre: item.nombre,
        submenu: []
      })
    });

    relaciones.forEach(item => {
      const padre = menu_map.get(item.padre_menu_id);
      const hijo = menu_map.get(item.hijo_menu_id);

      if (padre && hijo) padre.submenu.push(hijo);
    });

    for (const item of menu_map.values()) {
      if (!hijos.has(item.id)) {
        menu_origin.push(item);
      }
    }

    const menu_target = form.controls.menu;

    const menu_recursivo = (origin: typeof menu_origin, target: typeof menu_target, nivel: number) => {
      for (const item of origin) {
        const form_menu = new FormGroup<FormRolMenu>({
          id: new FormControl(0, { nonNullable: true }),
          nombre: new FormControl("", { nonNullable: true }),
          expanded: new FormControl(false, { nonNullable: true }),
          permisos: new FormGroup({
            id: new FormControl(0, { nonNullable: true }),
            visible: new FormControl(),
            p_ver: new FormControl(false, { nonNullable: true }),
            p_crear: new FormControl(false, { nonNullable: true }),
            p_editar: new FormControl(false, { nonNullable: true }),
            p_eliminar: new FormControl(false, { nonNullable: true })
          }),
          submenu: new FormArray<FormGroup>([])
        });

        form_menu.patchValue({
          id: item.id,
          nombre: item.nombre,
        });

        if (item.submenu.length > 0) {
          menu_recursivo(item.submenu, form_menu.controls.submenu, nivel + 1);
        }

        target.push(form_menu);
      }
    }

    menu_recursivo(menu_origin, menu_target, 1);

    this.block.hide();
  }

  public get fetch_get_roles() {
    return new Observable<RolDto[]>((subs) => {
      this.block.show();

      this.http.get<RolDto[]>("v1/roles/all").subscribe({
        next: (res) => {
          this.block.hide();
          this.rolesDto.set(res);
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      });
    });
  }

  public fetch_get_rol(filter: string) {
    return new Observable<RolDto>((subs) => {
      this.block.show();

      this.http.get<RolDto>(`v1/roles/find`, { params: { filter } }).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      })
    });
  }

  public fetch_patch_rol(data: any) {
    const id = this.rolId();

    return new Observable((subs) => {
      this.block.show()

      this.http.patch("v1/roles/update", data, { params: { id } }).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      })
    });
  }

  public fetch_post_rol(data: any) {
    return new Observable((subs) => {
      this.block.show();

      this.http.post("v1/roles/create", data).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      })
    });
  }

  public get fetch_get_permisos() {
    const id = this.menuId();

    return new Observable(subs => {
      this.userDataClient.fetch_get_permisos.subscribe({
        next: (permisos) => {
          const permiso = permisos.find(item => item.menu_id == id);

          if (permiso) {
            this.permisos.set({
              p_ver: permiso.p_ver,
              p_crear: permiso.p_crear,
              p_editar: permiso.p_editar,
              p_eliminar: permiso.p_eliminar
            });
          }
        },
        error: (error) => {
          subs.error(error);
        }
      });
    })
  }
}

export interface FormRol {
  id: FormControl<number>,
  nombre: FormControl<string>,
  menu: FormArray<FormGroup<FormRolMenu>>
}

export interface FormRolMenu {
  id: FormControl<number>;
  nombre: FormControl<string>;
  expanded: FormControl<boolean>,
  permisos: FormGroup<{
    id: FormControl<number>,
    visible: FormControl<boolean | null>,
    p_ver: FormControl<boolean>,
    p_crear: FormControl<boolean>,
    p_editar: FormControl<boolean>,
    p_eliminar: FormControl<boolean>,
  }>
  submenu: FormArray<FormGroup<FormRolMenu>>
}
