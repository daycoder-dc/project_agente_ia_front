import { errorSimpleTemplate, errorTemplate, questionTemplate, successTemplate } from "@hook/pretty-sweetalert";
import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolService } from "@component/roles/roles-service";
import { RolLayoutModal } from "../rol-layout-modal";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: "rol-modalCrear",
  templateUrl: "./rol-modal-crear.html",
  imports: [
    RolLayoutModal,
    SwalComponent,
  ]
})
export class RolModalCrear {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly rolService = inject(RolService);

  protected form = this.rolService.createFormRol();

  protected async ngOnInit() {
    await this.rolService.loadMenu(this.form);
  }

  protected fn_save() {
    const swal = this.swal();
    let hasError = false;

    for (const name in this.form.controls) {
      const control = this.form.get(name);

      if (control && control.invalid) {
        control.markAsTouched();
        hasError = true;
      }
    }

    if (hasError) {
      return;
    }

    const data: Record<string, any> = {
      'nombre': this.form.controls.nombre.value.trim(),
      'permisos': []
    }

    const menu_recursivo = (menu: typeof this.form.controls.menu) => {
      for (const item of menu.controls) {
        const permiso = {
          menu_id: item.controls.id.value,
          visible: item.controls.permisos.controls.visible.value,
          p_ver: item.controls.permisos.controls.p_ver.value,
          p_crear: item.controls.permisos.controls.p_crear.value,
          p_editar: item.controls.permisos.controls.p_editar.value,
          p_eliminar: false
        }

        if (item.controls.expanded.value == false) {
          if (permiso.p_ver == false && permiso.p_crear == false && permiso.p_editar == false) {
            permiso.visible = false;
          }
        }

        data["permisos"].push(permiso);

        menu_recursivo(item.controls.submenu);
      }
    }

    menu_recursivo(this.form.controls.menu);

    swal.update(questionTemplate("¿Estás seguro de guardar este rol?"));
    swal.fire().then((res) => {
      if (res.isConfirmed) {
        this.rolService.fetch_post_rol(data).subscribe({
          complete: () => {
            swal.update(successTemplate("¡rol guardado!"));
            swal.fire().then((res) => {
              if (res.isConfirmed) {
                this.open.set(false);
                this.rolService.fetch_get_roles.subscribe();
              }
            });
          },
          error: (httpError) => {
            if (httpError instanceof HttpErrorResponse) {
              swal.update(errorSimpleTemplate(httpError.error?.error));
            }
            else {
              swal.update(errorTemplate(httpError));
            }

            swal.fire();
          }
        });
      }
    });
  }

  protected fn_cancel() {
    this.open.set(false);
  }
}
