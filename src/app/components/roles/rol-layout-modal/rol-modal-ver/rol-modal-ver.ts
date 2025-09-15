import { RolService } from "@component/roles/roles-service";
import { Component, inject,model } from "@angular/core";
import { RolLayoutModal } from "../rol-layout-modal";

@Component({
  selector: "rol-modalVer",
  templateUrl: "./rol-modal-ver.html",
  styles: `
    :host {
      display: flex;
    }
  `,
  imports: [
    RolLayoutModal,
  ]
})
export class RolModalVer {
  public readonly open = model.required<boolean>();

  private readonly rolService = inject(RolService);

  protected readonly form = this.rolService.createFormRol();

  protected ngOnInit() {
    this.rolService.fetch_get_roles_byId.subscribe({
      next: (res) => {
        this.form.patchValue({
          id: res.id,
          nombre: res.nombre
        });

        const menu_recursivo = (form_menu: typeof this.form.controls.menu) => {
          for (const menu of form_menu.controls) {
            const permisos = res.permisos?.find(it => it.menu_id == menu.controls.id.value);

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

        menu_recursivo(this.form.controls.menu)
        this.form.disable();
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  protected fn_cancel() {
    this.open.set(false);
  }
}
