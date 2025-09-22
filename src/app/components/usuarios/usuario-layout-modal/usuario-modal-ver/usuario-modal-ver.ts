import { UsuariosService } from "@component/usuarios/usuarios-service";
import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UsuarioLayoutModal } from "../usuario-layout-modal";
import { errorTemplate } from "@hook/pretty-sweetalert";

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

  protected fn_cancel() {
    this.open.set(false);
  }
}
