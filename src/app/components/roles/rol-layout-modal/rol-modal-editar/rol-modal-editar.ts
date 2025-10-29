import { errorSimpleTemplate, errorTemplate, questionTemplate, successTemplate } from "@hook/pretty-sweetalert";
import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolService } from "@component/roles/roles-service";
import { UserDataClient } from "@service/user-data-client";
import { HttpErrorResponse } from "@angular/common/http";
import { RolLayoutModal } from "../rol-layout-modal";

@Component({
  selector: "rol-modalEditar",
  templateUrl: "./rol-modal-editar.html",
  imports: [
    RolLayoutModal,
    SwalComponent,
  ]
})
export class RolModalEditar {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly rolService = inject(RolService);
  private readonly userDataClient = inject(UserDataClient);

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
          visible: item.controls.permisos.controls.visible.value,
          p_ver: item.controls.permisos.controls.p_ver.value,
          p_crear: item.controls.permisos.controls.p_crear.value,
          p_editar: item.controls.permisos.controls.p_editar.value,
          p_eliminar: false
        });

        menu_recursivo(item.controls.submenu);
      }
    }

    menu_recursivo(this.form.controls.menu);

    swal.update(questionTemplate("¿Estás seguro de editar este rol?"));
    swal.fire().then((res) => {
      if (res.isConfirmed) {
        this.rolService.rolId.set(id);
        this.rolService.fetch_patch_rol(data).subscribe({
          complete: () => {
            this.fn_cancel();

            swal.update(successTemplate("¡rol editado!"));
            swal.fire().then(res => {
              if (res.isConfirmed) {
                this.open.set(false);
                this.rolService.fetch_get_roles.subscribe();
                this.rolService.fetch_get_permisos.subscribe();
                this.userDataClient.fetch_get_access();
              }
            });
          },
          error: (httpError) => {
            if (httpError instanceof HttpErrorResponse && httpError.status < 500) {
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
