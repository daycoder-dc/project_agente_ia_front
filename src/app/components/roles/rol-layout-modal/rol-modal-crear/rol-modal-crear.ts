import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolService } from "@component/roles/roles-service";
import { RolLayoutModal } from "../rol-layout-modal";

@Component({
  selector: "rol-modalCrear",
  templateUrl: "./rol-modal-crear.html",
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
export class RolModalCrear {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly rolService = inject(RolService);

  protected form = this.rolService.createFormRol();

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
      'nombre': this.form.controls.nombre.value,
      'permisos': []
    }

    const menu_recursivo = (menu: typeof this.form.controls.menu) => {
      for (const item of menu.controls) {
        data["permisos"].push({
          menu_id: item.controls.id.value,
          p_ver: item.controls.permisos.controls.p_ver.value,
          p_crear: item.controls.permisos.controls.p_crear.value,
          p_editar: item.controls.permisos.controls.p_editar.value,
          p_eliminar: false
        });

        menu_recursivo(item.controls.submenu);
      }
    }

    menu_recursivo(this.form.controls.menu);

    swal.update({
      icon: "question",
      text: "¿Estás seguro de guardar este rol?",
      showDenyButton: true,
      confirmButtonText: 'Si',
      denyButtonText: 'No',
    });

    swal.fire().then((res) => {
      if (res.isConfirmed) {
        this.rolService.fetch_post_rol(data).subscribe({
          complete: () => {
            swal.update({
              icon: "success",
              text: "¡Guardado exitosamente!",
              showDenyButton: false,
              showConfirmButton: true,
              confirmButtonText: "Cerrar"
            });

            swal.fire().then((res) => {
              if (res.isConfirmed) {
                this.rolService.fetch_get_roles.subscribe();
                this.open.set(false);
              }
            });
          },
          error: (error) => {
            swal.update({
              icon: "error",
              text: `Error: ${error.statusText ?? '500'}`,
              showConfirmButton: false,
              showDenyButton: true,
              denyButtonText: "Cerrar"
            });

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
