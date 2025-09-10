import { Component, inject, input, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolLayoutModal } from "../layout/rol-layout-modal";
import { RolService } from "../roles-service";
import { RolDto } from "@type/rol-dto";

@Component({
  selector: "rol-editar",
  templateUrl: "./editar-rol.html",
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
export class EditarRol {
  public readonly open = model.required<boolean>();
  public readonly rolDto = input.required<RolDto | null>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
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

    const id = form.controls.id.value;

    const data: Record<string, any> = {
      'nombre': form.controls.nombre.value,
      'permisos': []
    }

    const menu_recursivo = (menu: typeof form.controls.menu) => {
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

    menu_recursivo(form.controls.menu);

    swal.update({
      icon: "question",
      text: "¿Estás seguro de editar este rol?",
      showDenyButton: true,
      confirmButtonText: 'Sí',
      denyButtonText: 'No',
    });

    swal.fire().then((res) => {
      if (res.isConfirmed) {
        this.rolService.fetch_editar_rol(id, data).subscribe({
          complete: () => {
            this.cancelar_click();

            swal.update({
              icon: "success",
              text: "¡Editado exitosamente!",
              showDenyButton: false,
              confirmButtonText: "OK"
            });

            swal.fire().then((ok) => {
              if (ok) {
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
