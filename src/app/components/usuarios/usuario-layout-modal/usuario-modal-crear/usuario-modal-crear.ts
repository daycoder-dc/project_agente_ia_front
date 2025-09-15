import { UsuariosService } from "@component/usuarios/usuarios-service";
import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UsuarioLayoutModal } from "../usuario-layout-modal";

@Component({
  selector: "usuario-modalCrear",
  templateUrl: "./usuario-modal-crear.html",
  styles: `
    :host {
      display: flex;
    }
  `,
  imports: [
    UsuarioLayoutModal,
    SwalComponent
  ]
})
export class UsuarioModalCrear {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly usuariosService = inject(UsuariosService);

  protected readonly form = this.usuariosService.createFormUsuario();

  protected fn_save() {
    const swal = this.swal();
    let hasErrors = false;

    for (const name in this.form.controls) {
      const control = this.form.get(name);

      if (control &&control.invalid) {
        control.markAsTouched();
        hasErrors = true;
      }
    }

    if (hasErrors) {
      return;
    }

    const data: Record<string, any> = {
      'nombres': this.form.controls.nombres.value.trim(),
      'apellidos': this.form.controls.apellidos.value.trim(),
      'identificacion': this.form.controls.identificacion.value.trim(),
      'correo': this.form.controls.correo.value.trim(),
      'rol_id': this.form.controls.rol_id.value,
      'proyecto_id': this.form.controls.proyecto_id.value,
      'sexo_id': 1 // Masculino
    };

    swal.update({
      icon: "question",
      text: "¿Estás seguro de guardar este usuario?",
      showDenyButton: true,
      showConfirmButton: true,
      denyButtonText: 'No',
      confirmButtonText: 'Si'
    });

    swal.fire().then(res => {
      if (res.isConfirmed) {
        this.usuariosService.fetch_post_proyecto(data).subscribe({
          complete: () => {
            swal.update({
              icon: "success",
              text: "¡Guardado exitosamente!",
              showConfirmButton: true,
              showDenyButton: false,
              confirmButtonText: "Cerrar"
            });

            swal.fire().then((res) => {
              if (res.isConfirmed) {
                this.usuariosService.fetch_get_usuarios.subscribe();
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
        })
      }
    });
  }

  protected fn_cancel() {
    this.open.set(false);
  }
}
