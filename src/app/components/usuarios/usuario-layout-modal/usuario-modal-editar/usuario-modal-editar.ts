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

  }

  protected fn_save() {

  }

  protected fn_cancel() {

  }
}
