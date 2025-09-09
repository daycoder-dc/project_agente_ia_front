import { FormArray, FormControl, FormGroup, Validators } from "@angular/forms";
import { inject, Injectable, signal } from "@angular/core";
import { BlockUIService } from "@service/blockui-service";
import { UsuarioService } from "@service/usuario-service";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class RolService {
  public readonly tablaDto = signal<RolDto[]>([]);
  public readonly formulario = signal<FormGroup<FormRol> | null>(null);

  private readonly usuairoService = inject(UsuarioService);
  private readonly block = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  public get fetch_roles() {
    return new Observable<RolDto[]>((subscriber) => {
      this.block.show();

      this.http.get<RolDto[]>("v1/roles/all").subscribe({
        next: (res) => {
          this.block.hide();
          this.tablaDto.set(res);

          subscriber.complete();
        },
        error: (error) => {
          this.block.hide();
          subscriber.error(error);
        }
      });
    });
  }

  public fetch_rolById(id: number) {
    return new Observable<RolDto>((subscriber) => {
      this.block.show();

      this.http.get<RolDto>(`v1/roles/find/${id}`).subscribe({
        next: (res) => {
          this.block.hide();
          subscriber.next(res);
        },
        error: (error) => {
          this.block.hide();
          subscriber.error(error);
        }
      })
    });
  }

  public fetch_editar_rol(id: number, data:any) {
    return new Observable((subs) => {
      this.block.show()

      this.http.patch("v1/roles/update", data, { params: { id }}).subscribe({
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

  public fetch_guardar_rol(data:any) {
    return new Observable((subs) => {
      this.block.show();

      this.http.post("v1/roles/create", data).subscribe({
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

  public nuevoFormRol() {
    const form = new FormGroup<FormRol>({
      id: new FormControl(0, { nonNullable: true }),
      nombre: new FormControl("", { nonNullable: true, validators: [Validators.required] }),
      menu: new FormArray<FormGroup<FormRolMenu>>([])
    });

    const menu_origin = this.usuairoService.getMenus();
    const menu_target = form.controls.menu;

    const menu_recursivo = (origin: typeof menu_origin, target: typeof menu_target, nivel: number) => {
      for (const item of origin) {
        if (item.base) {
          continue;
        }

        const form_menu = new FormGroup<FormRolMenu>({
          id: new FormControl(0, { nonNullable: true }),
          nombre: new FormControl("", { nonNullable: true }),
          expanded: new FormControl(false, { nonNullable: true }),
          permisos: new FormGroup({
            id: new FormControl(0, { nonNullable: true }),
            p_ver: new FormControl(false, { nonNullable: true }),
            p_crear: new FormControl(false, { nonNullable: true }),
            p_editar: new FormControl(false, { nonNullable: true }),
            p_eliminar: new FormControl(false, { nonNullable: true })
          }),
          submenu: new FormArray<FormGroup>([])
        });

        form_menu.patchValue({
          id: item.id,
          nombre: item.label,
        });

        if (item.items.length > 0) {
          menu_recursivo(item.items, form_menu.controls.submenu, nivel + 1);
        }

        target.push(form_menu);
      }
    }

    menu_recursivo(menu_origin, menu_target, 1);
    return form;
  }
}

export interface RolDto {
  id: number;
  nombre: string;
  descripcion: string;
  es_admin: boolean;
  habilitado: boolean;
  eliminado: boolean;
  editado_por: number;
  fecha_editado: string;
  creado_por: number;
  fecha_sistema: string;
  permisos?: {
    id: number;
    rol_id: number;
    menu_id: number;
    p_ver: boolean;
    p_crear: boolean;
    p_editar: boolean;
    p_eliminar: boolean;
    eliminado: boolean;
    fecha_sistema: string;
  }[]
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
    p_ver: FormControl<boolean>,
    p_crear: FormControl<boolean>,
    p_editar: FormControl<boolean>,
    p_eliminar: FormControl<boolean>,
  }>
  submenu: FormArray<FormGroup<FormRolMenu>>
}
