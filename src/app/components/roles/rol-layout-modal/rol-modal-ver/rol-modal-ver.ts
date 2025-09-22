import { Component, inject,model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolService } from "@component/roles/roles-service";
import { errorTemplate } from "@hook/pretty-sweetalert";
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
    SwalComponent,
  ]
})
export class RolModalVer {
  public readonly open = model.required<boolean>();

  private readonly rolService = inject(RolService);
  private readonly swal = viewChild.required<SwalComponent>("mySwal");

  protected readonly form = this.rolService.createFormRol();

  protected async ngOnInit() {
    const swal = this.swal();
    const id = this.rolService.rolId();
    const filter = `$.id eq ${id}`;

    await this.rolService.loadMenu(this.form);

    this.rolService.fetch_get_rol(filter).subscribe({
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
                  visible: permisos.visible,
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
        this.fn_cancel();
        swal.update(errorTemplate(error));
        swal.fire();
      }
    });
  }

  protected fn_cancel() {
    this.open.set(false);
  }
}
