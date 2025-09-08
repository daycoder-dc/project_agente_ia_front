import { RolLayoutModal } from "@component/roles/layout/rol-layout-modal";
import { Component, inject, model, viewChild } from "@angular/core";
import { RolLayoutService } from "../layout/rol-layout-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { BlockUIService } from "@service/blockui-service";
import { HttpClient } from "@angular/common/http";
import { RolesService } from "../roles-service";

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
  ],
  providers: [
    RolLayoutService,
  ]
})
export class CrearRol {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly rolLayoutService = inject(RolLayoutService);
  private readonly block = inject(BlockUIService);
  private readonly http = inject(HttpClient);
  private readonly rolesService = inject(RolesService);

  protected reset_form() {
    const form = this.rolLayoutService.formRol;

    const reset_menu_recursivo = (menu: typeof form.controls.menu) => {
      for (const item of menu.controls) {
        item.controls.expanded.reset();
        item.controls.permisos.reset();
        reset_menu_recursivo(item.controls.submenu);
      }
    }

    reset_menu_recursivo(form.controls.menu);
    form.controls.id.reset();
    form.controls.nombre.reset();
  }

  protected guardar_click() {
    const swal = this.swal();
    const form = this.rolLayoutService.formRol;
    let hasError = false;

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
      showCancelButton: true,
      confirmButtonText: 'Sí',
      cancelButtonText: 'No',
    });

    swal.fire().then((res) => {
      if (res) {
        this.block.show();
        this.http.post("v1/roles/create", data).subscribe({
          complete: () => {
            this.block.hide();
            this.reset_form();
            this.cancelar_click();

            swal.update({
              icon: "success",
              text: "¡Guardado exitosamente!",
              showCancelButton: false,
              confirmButtonText: "OK"
            });

            swal.fire().then((ok) => {
              if (ok) {
                this.rolesService.fetch_roles.subscribe();
              }
            });
          },
          error: (error) => {
            console.error(error);

            this.block.hide();
            this.reset_form();
            this.cancelar_click();

            swal.update({
              icon: "error",
              text: `Ocurrio un error interno: ${error.statusText ?? '500'}`,
              showCancelButton: false,
              confirmButtonText: "OK"
            });

            swal.fire();
          }
        });
      }
    });
  }

  protected cancelar_click() {
    this.reset_form();
    this.open.set(false);
  }
}
