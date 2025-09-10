import { UsuariosService } from "./usuarios-service";
import { Component, inject } from "@angular/core";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { InputText } from "primeng/inputtext";
import { TableModule } from "primeng/table";
import { Button } from "primeng/button";

@Component({
  selector: "usuario",
  templateUrl: "./usuarios.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
  `,
  imports: [
    TableModule,
    IconField,
    InputIcon,
    InputText,
    Button
  ]
})
export class Usuarios {
  protected readonly usuariosService = inject(UsuariosService);
}
