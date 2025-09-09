import { RolLayoutModal } from "@component/roles/layout/rol-layout-modal";
import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolService } from "../roles-service";

@Component({
  selector: "rol-crear",
  templateUrl: "./crear-rol.html",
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
export class CrearRol {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly rolService = inject(RolService);

  protected ngOnInit() {
    const form = this.rolService.nuevoFormRol();
    this.rolService.formulario.set(form);
  }

  protected guardar_click() {
    const form = this.rolService.formulario();
    const swal = this.swal();
    let hasError = false;

    if (form == null) {
      console.error("Formulario nulo");
      return;
    }

    for (const name in form.controls) {
      const control = form.get(name);

      if (control && control.invalid) {
        control.markAsTouched();
        hasError = true;
      }
    }

    if (hasError) {
      console.log("🐞 \x1b[0;31mCampos requeridos\x1b[0m");
      return;
    }

    const data: Record<string, any> = {
      'nombre': form.controls.nombre.value,
      'permisos': []
    }

    const menu_recursivo = (menu: typeof form.controls.menu) => {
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

    menu_recursivo(form.controls.menu);

    swal.update({
      icon: "question",
      text: "¿Estás seguro de guardar este rol?",
      showDenyButton: true,
      confirmButtonText: 'Sí',
      denyButtonText: 'No',
    });

    swal.fire().then((res) => {
      if (res.isConfirmed) {
        this.rolService.fetch_guardar_rol(data).subscribe({
          complete: () => {
            swal.update({
              icon: "success",
              text: "¡Guardado exitosamente!",
              showDenyButton: false,
              confirmButtonText: "OK"
            });

            swal.fire().then((res) => {
              if (res.isConfirmed) {
                this.open.set(false);
                this.rolService.fetch_roles.subscribe();
              }
            });
          },
          error: (error) => {
            swal.update({
              icon: "error",
              text: `Error: ${error.statusText ?? '500'}`,
              showDenyButton: false,
              confirmButtonText: "OK"
            });

            if (error.status == 403) {
              swal.update({
                text: `Error: ${ error.error?.error?.message ?? 'No se pudo guardar el rol' }`,
              });
            }

            swal.fire();
          }
        });
      }
    });
  }

  protected cancelar_click() {
    this.open.set(false);
  }
}
