import { ToggleSwitch, ToggleSwitchChangeEvent } from "primeng/toggleswitch";
import { Component, inject, signal, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { EditarRol } from "./editar-rol/editar-rol";
import { CrearRol } from "./crear-rol/crear-rol";
import { TooltipModule } from "primeng/tooltip";
import { RolService, } from "./roles-service";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { InputText } from "primeng/inputtext";
import { FormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";
import { VerRol } from "./ver-rol/ver-rol";
import { DatePipe } from "@angular/common";
import { Button } from "primeng/button";
import { RolDto } from "@type/rol-dto";

@Component({
  selector: "roles",
  templateUrl: "./roles.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
  `,
  imports: [
    SwalComponent,
    TooltipModule,
    ToggleSwitch,
    FormsModule,
    TableModule,
    EditarRol,
    IconField,
    InputText,
    InputIcon,
    DatePipe,
    CrearRol,
    VerRol,
    Button,
  ],
})
export class Roles {
  private readonly swal = viewChild.required<SwalComponent>("mySwal");

  protected readonly rolService = inject(RolService);
  protected readonly rolDto = signal<RolDto | null>(null);

  protected open_agregar_rol = false;
  protected open_editar_rol = false;
  protected open_ver_rol = false;

  protected ngOnInit() {
    const swal = this.swal();

    this.rolService.fetch_roles.subscribe({
      error: (error) => {
        swal.update({
          icon: "error",
          text: `Ocurrio un error interno: ${error.statusText ?? '500'}`,
          showCancelButton: false,
          showConfirmButton: true,
          confirmButtonText: "OK"
        });

        swal.fire();
      }
    });
  }

  protected agregar_rol() {
    this.open_agregar_rol = true;
  }

  protected ver_rol(id: number) {
    const request = this.rolService.fetch_rolById(id);

    request.subscribe({
      next: (res) => {

        this.rolDto.set(res);
        this.open_ver_rol = true;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  protected editar_rol(id: number) {
    const request = this.rolService.fetch_rolById(id);

    request.subscribe({
      next: (res) => {

        this.rolDto.set(res);
        this.open_editar_rol = true;
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  protected habilitar_rol(event: ToggleSwitchChangeEvent, rolDto: RolDto) {
    const estado = ['deshabilita', 'habilita'];
    const checked = Number(event.checked);
    const swal = this.swal();

    swal.update({
      icon: "question",
      text: `¿Estás seguro de ${estado[checked]}r este rol?`,
      showConfirmButton: true,
      showDenyButton: true,
      denyButtonText: "No",
      confirmButtonText: "Si"
    });

    swal.fire().then((result) => {
      if (result.isConfirmed) {
        const id = rolDto.id;
        const data = { 'habilitado': event.checked };

        this.rolService.fetch_editar_rol(id, data).subscribe({
          complete: () => {
            swal.update({
              icon: "success",
              text: `¡Rol ${estado[checked]}do exitosamente!`,
              showDenyButton: false,
              confirmButtonText: "Ok"
            });

            swal.fire();
          },
          error: (error) => {
            swal.update({
              icon: "error",
              text: `Error: ${error.statusText || "500"}`,
              showDenyButton: false,
              confirmButtonText: "Ok"
            });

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
