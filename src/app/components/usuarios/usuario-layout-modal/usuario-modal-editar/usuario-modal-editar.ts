import { errorTemplate, questionTemplate, successTemplate } from "@hook/pretty-sweetalert";
import { UsuariosService } from "@component/usuarios/usuarios-service";
import { Component, inject, model, viewChild } from "@angular/core";
import { UsuarioLayoutModal } from "../usuario-layout-modal";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";

@Component({
  selector: "usuario-modalEditar",
  templateUrl: "./usuario-modal-editar.html",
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
export class UsuarioModalEditar {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly usuariosService = inject(UsuariosService);

  protected readonly form = this.usuariosService.createFormUsuario();

  protected ngOnInit() {
    const id = this.usuariosService.usuarioId();
    const swal = this.swal();
    const filter = `$.id eq ${id}`;
    const select = `
      $.id, $.username, persona.nombres, persona.apellidos, persona.identificacion,
      persona.correo, rol.id, proyecto.id,
    `;

    this.form.disable();

    this.usuariosService.fetch_get_usuario(filter, select).subscribe({
      next: (res) => {
        this.form.patchValue({
          id: res.id,
          usuario: res.username,
          nombres: res.persona.nombres,
          apellidos: res.persona.apellidos,
          identificacion: res.persona.identificacion,
          rol_id: res.persona.rol?.id,
          proyecto_id: res.persona.proyecto?.id,
          correo: res.persona.correo
        });
      },
      error: (error) => {
        swal.update(errorTemplate(error));
        swal.fire();
      }
    });
  }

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
      'proyecto_id': this.form.controls.proyecto_id.value
    };

    swal.update(questionTemplate("¿Estás seguro de editar este usuario?"));

    swal.fire().then(res => {
      if (res.isConfirmed) {
        this.usuariosService.fetch_patch_usurio(data).subscribe({
          complete: () => {
            swal.update(successTemplate("¡usuario editado!"));

            swal.fire().then(res => {
              if (res.isConfirmed) {
                this.open.set(false);
                this.usuariosService.fetch_get_usuarios.subscribe();
              }
            });
          },
          error: (error) => {
            swal.update(errorTemplate(error));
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
