import { UsuarioModalEditar } from "./usuario-layout-modal/usuario-modal-editar/usuario-modal-editar";
import { UsuarioModalCrear } from "./usuario-layout-modal/usuario-modal-crear/usuario-modal-crear";
import { UsuarioModalVer } from "./usuario-layout-modal/usuario-modal-ver/usuario-modal-ver";
import { errorTemplate, questionTemplate, successTemplate } from "@hook/pretty-sweetalert";
import { ToggleSwitch, ToggleSwitchChangeEvent } from "primeng/toggleswitch";
import { Component, inject, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UsuariosService } from "./usuarios-service";
import { UsuarioDto } from "@type/usuario-dto";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { InputText } from "primeng/inputtext";
import { FormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";
import { DatePipe } from "@angular/common";
import { Tooltip } from "primeng/tooltip";
import { Button } from "primeng/button";

@Component({
  selector: "app-usuario",
  templateUrl: "./usuarios.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
      overflow: auto;
    }
  `,
  imports: [
    UsuarioModalEditar,
    UsuarioModalCrear,
    UsuarioModalVer,
    SwalComponent,
    FormsModule,
    ToggleSwitch,
    TableModule,
    IconField,
    InputIcon,
    InputText,
    DatePipe,
    Tooltip,
    Button,
  ]
})
export class Usuarios {
  private readonly swal = viewChild.required<SwalComponent>("mySwal");

  protected readonly usuariosService = inject(UsuariosService);

  protected open_modal_crea_usuario = false;
  protected open_modal_editar_usuario = false;
  protected open_modal_ver_usuario = false;

  protected ngOnInit() {
    const swal = this.swal();

    this.usuariosService.fetch_get_usuarios.subscribe({
      error: (error) => {
        swal.update(errorTemplate(error));
        swal.fire();
      }
    });
  }

  protected fn_crear_usuario() {
    this.open_modal_crea_usuario = true;
  }

  protected fn_editar_usuario(id: number) {
    this.usuariosService.usuarioId.set(id);
    this.open_modal_editar_usuario = true;
  }

  protected fn_ver_usuario(id: number) {
    this.usuariosService.usuarioId.set(id);
    this.open_modal_ver_usuario = true;
  }

  protected fn_habiltiar_usuario(event: ToggleSwitchChangeEvent, usuarioDto: UsuarioDto) {
    const estado = ["deshabilita", "habilita"];
    const checked = Number(event.checked);
    const swal = this.swal();

    swal.update(questionTemplate(`
      ¿Estás seguro de ${estado[checked]}r este usuario?
    `));

    swal.fire().then(res => {
      if (res.isConfirmed) {
        const data = {
          "habilitado": event.checked,
          "estado_id": event.checked == true ? 1: 2
        };

        this.usuariosService.usuarioId.set(usuarioDto.id);
        this.usuariosService.fetch_patch_usurio(data).subscribe({
          complete: () => {
            swal.update(successTemplate(`¡usuario ${estado[checked]}do!`));

            swal.fire().then(res => {
              if (res.isConfirmed) {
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
      else if (res.isDenied) {
        usuarioDto.habilitado = !event.checked;
      }
    });
  }
}
