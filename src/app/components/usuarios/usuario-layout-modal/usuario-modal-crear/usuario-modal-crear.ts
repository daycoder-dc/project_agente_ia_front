import { errorSimpleTemplate, errorTemplate, questionTemplate, successTemplate } from "@hook/pretty-sweetalert";
import { UsuariosService } from "@component/usuarios/usuarios-service";
import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UsuarioLayoutModal } from "../usuario-layout-modal";
import { HttpErrorResponse } from "@angular/common/http";

@Component({
  selector: "usuario-modalCrear",
  templateUrl: "./usuario-modal-crear.html",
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

      if (control && control.invalid) {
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
      'sexo_id': 1, // Masculino
      "area_id": this.form.controls.area_id.value,
    };

    swal.update(questionTemplate("¿Estás seguro de guardar este usuario?"));
    swal.fire().then(res => {
      if (res.isConfirmed) {
        this.usuariosService.fetch_post_usuario(data).subscribe({
          complete: () => {
            swal.update(successTemplate("¡usuario creado, al correo se le ha enviado sus credenciales!"));
            swal.fire().then((res) => {
              if (res.isConfirmed) {
                this.open.set(false);
                this.usuariosService.fetch_get_usuarios.subscribe();
              }
            });
          },
          error: (httpError:HttpErrorResponse) => {
            if (httpError.error.error == "IDENTIFICATION_ALLREADY_EXISTS") {
              swal.update(errorSimpleTemplate(`Ya existe un usuario asociado a este número de documento (<strong>${data['identificacion']}</strong>)`));
              swal.fire();
              return;
            }

            if (httpError.error.error == "EMAIL_ALLREADY_EXISTS") {
              swal.update(errorSimpleTemplate(`Ya existe un usuario asociado a este correo (<strong>${data['correo']}</strong>)`));
              swal.fire();
              return;
            }

            swal.update(errorTemplate(httpError));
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
