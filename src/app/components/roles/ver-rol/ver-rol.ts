import { Component, inject, input, model } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolLayoutModal } from "../layout/rol-layout-modal";
import { RolService } from "../roles-service";
import { RolDto } from "@type/rol-dto";

@Component({
  selector: "rol-ver",
  templateUrl: "./ver-rol.html",
  styles: `
    :host {
      display: flex;
    }
  `,
  imports: [
    RolLayoutModal,
    SwalComponent
  ]
})
export class VerRol {
  public readonly rolDto = input.required<RolDto | null>();
  public readonly open = model.required<boolean>();
  private readonly rolService = inject(RolService);

  protected ngOnInit() {
    const form = this.rolService.nuevoFormRol();
    const data = this.rolDto();

    if (data) {
      form.patchValue({
        id: data.id,
        nombre: data.nombre
      });

      const menu_recursivo = (form_menu: typeof form.controls.menu) => {
        for (const menu of form_menu.controls) {
          const permisos = data.permisos?.find(it => it.menu_id == menu.controls.id.value);

          if (permisos) {
            menu.patchValue({
              permisos: {
                id: permisos.id,
                p_ver: permisos.p_ver,
                p_crear: permisos.p_crear,
                p_editar: permisos.p_editar,
                p_eliminar: permisos.p_eliminar
              }
            });
          }

          menu_recursivo(menu.controls.submenu);
        }
      }

      menu_recursivo(form.controls.menu)
      form.disable();
    }

    this.rolService.formulario.set(form);
  }

  protected cancelar_click() {
    this.open.set(false);
  }
}
