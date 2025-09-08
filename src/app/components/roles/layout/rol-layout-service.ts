import { FormArray, FormControl, FormGroup, Validators } from "@angular/forms";
import { UsuarioService } from "@service/usuario-service";
import { inject, Injectable } from "@angular/core";

@Injectable({ providedIn: "platform" })
export class RolLayoutService {
  private readonly usuairoService = inject(UsuarioService);

  public readonly formRol = new FormGroup<FormRol>({
    id: new FormControl(0, { nonNullable: true }),
    nombre: new FormControl("", { nonNullable: true, validators: [Validators.required] }),
    menu: new FormArray<FormGroup<FormRolMenu>>([])
  });

  public cargar_menu() {
    const menu_origin = this.usuairoService.getMenus();
    const menu_target = this.formRol.controls.menu;

    const menu_recursivo = (origin: typeof menu_origin, target: typeof menu_target, nivel: number) => {
      for (const item of origin) {
        if (item.base) {
          continue;
        }

        const form = this.nuevoFormRolMenu();

        form.patchValue({
          id: item.id,
          nombre: item.label,
        });

        if (item.items.length > 0) {
          menu_recursivo(item.items, form.controls.submenu, nivel + 1);
        }

        target.push(form);
      }
    }

    menu_recursivo(menu_origin, menu_target, 1);
  }

  public nuevoFormRolMenu() {
    return new FormGroup<FormRolMenu>({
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
    p_ver: FormControl<boolean>,
    p_crear: FormControl<boolean>,
    p_editar: FormControl<boolean>,
    p_eliminar: FormControl<boolean>,
  }>
  submenu: FormArray<FormGroup<FormRolMenu>>
}
