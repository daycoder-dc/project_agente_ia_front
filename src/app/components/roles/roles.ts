import { errorTemplate, questionTemplate, successTemplate, warningTemplate } from "@hook/pretty-sweetalert";
import { RolModalEditar } from "./rol-layout-modal/rol-modal-editar/rol-modal-editar";
import { RolModalCrear } from "./rol-layout-modal/rol-modal-crear/rol-modal-crear";
import { RolModalVer } from "./rol-layout-modal/rol-modal-ver/rol-modal-ver";
import { ToggleSwitch, ToggleSwitchChangeEvent } from "primeng/toggleswitch";
import { UsuariosService } from "@component/usuarios/usuarios-service";
import { Component, inject, signal, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { ActivatedRoute } from "@angular/router";
import { TooltipModule } from "primeng/tooltip";
import { RolService, } from "./roles-service";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { InputText } from "primeng/inputtext";
import { FormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";
import { DatePipe } from "@angular/common";
import { Button } from "primeng/button";
import { RolDto } from "@type/rol-dto";
import { lastValueFrom } from "rxjs";

@Component({
  selector: "app-roles",
  templateUrl: "./roles.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
      overflow: auto;
    }
  `,
  imports: [
    SwalComponent,
    RolModalEditar,
    RolModalCrear,
    TooltipModule,
    ToggleSwitch,
    RolModalVer,
    FormsModule,
    TableModule,
    IconField,
    InputText,
    InputIcon,
    DatePipe,
    Button,
  ],
})
export class Roles {
  private readonly swal = viewChild.required<SwalComponent>("mySwal");

  private readonly usuariosService = inject(UsuariosService);
  private readonly activatedRouter = inject(ActivatedRoute);
  protected readonly rolService = inject(RolService);

  protected open_modal_crear_rol = false;
  protected open_modal_editar_rol = false;
  protected open_modal_ver_rol = false;

  protected ngOnInit() {
    const swal = this.swal();
    this.activatedRouter.data.subscribe({
      next: (data) => {
        this.rolService.menuId.set(data["id"]);
        this.rolService.fetch_get_permisos.subscribe({
          error: (error) => {
            swal.update(errorTemplate(error))
            swal.fire();
          }
        });
      }
    });

    this.rolService.fetch_get_roles.subscribe({
      error: (error) => {
        swal.update(errorTemplate(error));
        swal.fire();
      }
    });
  }

  protected fn_crear_rol() {
    this.open_modal_crear_rol = true;
  }

  protected fn_ver_rol(id: number) {
    this.rolService.rolId.set(id);
    this.open_modal_ver_rol = true;
  }

  protected fn_editar_rol(id: number) {
    this.rolService.rolId.set(id);
    this.open_modal_editar_rol = true;
  }

  protected fn_habilitar_rol(event: ToggleSwitchChangeEvent, rolDto: RolDto) {
    const estado = ['deshabilita', 'habilita'];
    const checked = Number(event.checked);
    const swal = this.swal();

    swal.update(questionTemplate(`¿Estás seguro de ${estado[checked]}r este rol?`));

    swal.fire().then(async (result) => {
      if (result.isConfirmed) {
        const data = { 'habilitado': event.checked };
        const filter = `rol.id eq ${rolDto.id} and $.habilitado eq true`;

        this.rolService.rolId.set(rolDto.id);

        if (event.checked == false) {
          const result = await lastValueFrom(
            this.usuariosService.fetch_get_usuario(filter, "$.id")
          );

          if (result != null) {
            rolDto.habilitado = true;

            swal.update(warningTemplate(`
              <p>No puedes <strong>deshabilitar</strong> este rol porque ya está siendo usado.</p>
              <small>Revisa primero qué usuarios lo están utilizando.</small>
            `));
            swal.fire();
            return;
          }
        }

        this.rolService.fetch_patch_rol(data).subscribe({
          complete: () => {
            swal.update(successTemplate(`¡Rol ${estado[checked]}do!`));
            swal.fire();
          },
          error: (error) => {
            swal.update(errorTemplate(error));
            swal.fire();
          }
        });
      }
      else if (result.isDenied) {
        rolDto.habilitado = !event.checked;
      }
    });
  }
}
