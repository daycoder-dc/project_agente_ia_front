import { ToggleSwitch, ToggleSwitchChangeEvent } from "primeng/toggleswitch";
import { Component, inject, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RolDto, RolesService } from "./roles-service";
import { CrearRol } from "./crear-rol/crear-rol";
import { TooltipModule } from "primeng/tooltip";
import { FormsModule } from "@angular/forms";
import { TableModule } from "primeng/table";
import { DatePipe } from "@angular/common";
import { Button } from "primeng/button";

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
    DatePipe,
    CrearRol,
    Button,
  ],
  providers: [
    RolesService
  ]
})
export class Roles {
  private readonly swal = viewChild.required<SwalComponent>("mySwal");

  protected readonly rolesService = inject(RolesService);
  protected open_agregar_rol= false;

  protected ngOnInit() {
    const swal = this.swal();

    this.rolesService.fetch_roles.subscribe({ error: (error) => {
      console.error(error);

      swal.update({
        icon: "error",
        text: `Ocurrio un error interno: ${error.statusText ?? '500' }`,
        showCancelButton: false,
        showConfirmButton: true,
        confirmButtonText: "OK"
      });
    }})
  }

  protected agregar_rol() {
    this.open_agregar_rol = true;
  }

  protected ver_rol() {

  }

  protected editar_rol() {

  }

  protected habilitar_rol(event: ToggleSwitchChangeEvent, rolDto: RolDto) {
    rolDto.habilitado = event.checked;
  }
}

