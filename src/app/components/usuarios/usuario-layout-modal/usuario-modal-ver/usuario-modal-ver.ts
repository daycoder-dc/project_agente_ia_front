import { UsuariosService } from "@component/usuarios/usuarios-service";
import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UsuarioLayoutModal } from "../usuario-layout-modal";

@Component({
  selector: "usuario-modalVer",
  templateUrl: "./usuario-modal-ver.html",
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
export class UsuarioModalVer {
  public readonly open = model.required<boolean>();

  private readonly swal = viewChild.required<SwalComponent>("mySwal");
  private readonly usuariosService = inject(UsuariosService);

  protected readonly form = this.usuariosService.createFormUsuario();

  protected ngOnInit() {
    const swal = this.swal();

    this.form.disable();
    this.usuariosService.fetch_get_usuario_byId.subscribe({
      next: (res) => {
        this.form.patchValue({
          id: res.id,
          usuario: res.username,
          nombres: res.persona.nombres,
          apellidos: res.persona.apellidos,
          identificacion: res.persona.identificacion,
          rol_id: res.persona.rol.id,
          proyecto_id: res.persona.proyecto.id,
          correo: res.persona.correo
        });
      },
      error: (error) => {
        console.error(error);

        swal.update({
          icon: "error",
          text: `Error: ${error?.statusText ||error?.toString()}`,
          showDenyButton: true,
          showConfirmButton: false,
          denyButtonText: "Cerrar"
        });

        swal.fire();
      }
    })
  }

  protected fn_cancel() {
    this.open.set(false);
  }
}
