import { BandejaService } from "@component/bandeja/bandeja-service";
import { Component, inject, input, signal } from "@angular/core";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";

@Component({
  selector: "bandeja-pqrEditar",
  templateUrl: "./bandeja-pqr-editar.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
    }
  `,
  imports: [
    BandejaPqrLayout,
  ]
})
export class BandejaPqrEditar {
  protected readonly bandejaService = inject(BandejaService);
  protected readonly form = this.bandejaService.createQprForm();

  public readonly client = input.required<string>();

  protected ngOnInit() {
    const client = this.client();
    const decode = decodeURIComponent(escape(atob(client)));
    const data = JSON.parse(decode);

    this.form.patchValue({
      modo: "edit",
      datos_cliente: {
        nombre: data.nombre_reclamante,
        direccion: data.direccion_fisica,
        nic: data.nic,
        correo: data.correo
      },
      pqr: {
        cargado: false
      }
    });
  }
}
