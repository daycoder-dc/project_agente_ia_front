import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolService } from "@component/roles/roles-service";
import { RolLayoutModal } from "../rol-layout-modal";

@Component({
  selector: "rol-modalEditar",
  templateUrl: "./rol-modal-editar.html",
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
export class RolModalEditar {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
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

    const id = this.form.controls.id.value;
    const data: Record<string, any> = {
      'nombre': this.form.controls.nombre.value,
      'permisos': []
    }

    const menu_recursivo = (menu: typeof this.form.controls.menu) => {
      for (const item of menu.controls) {
        data["permisos"].push({
          id: item.controls.permisos.controls.id.value,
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
      text: "¿Estás seguro de editar este rol?",
      showDenyButton: true,
      confirmButtonText: 'Sí',
      denyButtonText: 'No',
    });

    swal.fire().then((res) => {
      if (res.isConfirmed) {
        this.rolService.rolId.set(id);
        this.rolService.fetch_patch_rol(data).subscribe({
          complete: () => {
            this.fn_cancel();

            swal.update({
              icon: "success",
              text: "¡Editado exitosamente!",
              showDenyButton: false,
              showConfirmButton: true,
              confirmButtonText: "Cerrar"
            });

            swal.fire();
          },
          error: (error) => {
            swal.update({
              icon: "error",
              text: `Error: ${error.statusText ?? error.toString()}`,
              showDenyButton: true,
              showConfirmButton: false,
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
