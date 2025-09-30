import { BandejaService } from "@component/bandeja/bandeja-service";
import { Component, inject, input, signal } from "@angular/core";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";

@Component({
  selector: "bandeja-pqrVer",
  templateUrl: "./bandeja-pqr-ver.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100%
    }
  `,
  imports: [
    BandejaPqrLayout,
  ]
})
export class BandejaPprVer {
  protected readonly bandejaService = inject(BandejaService);
  protected readonly form = this.bandejaService.createQprForm();

  public readonly client = input.required<string>();

  protected ngOnInit() {
    const client = this.client();
    const decode = decodeURIComponent(escape(atob(client)));
    const data = JSON.parse(decode);

    this.form.patchValue({
      modo: "view",
      lectura: `
        <p>En mi condición de Apoderado de PACTIA S.A.S. empresa usuaria
        del servicio identificado con el NIC 7663394, presento Memorial
        por el que aporto los documentos requeridos por medio de
        Consecutivo No. 202570513758 del 29 de julio de 2025,
        Petición No. 59003351, aportando los documentos que se me requieren</p>
      `,
      clasificacion: `
        <ol>
          <li>Petición</li>
          <li>Cambio de titularidad (ME)</li>
        </ol>
      `,
      desicion: `
        <ol>
          <li>resolver por mercados especiales</li>
          <li>Evacuar por IPO</li>
          <li>falta información del NIC</li>
        </ol>
      `,
      datos_cliente: {
        nombre: data.nombre_reclamante,
        direccion: data.direccion_fisica,
        nic: data.nic,
        correo: data.correo
      },
      pqr: {
        cargado: true,
        resaltar: [
          "requeridos", "petición", "documentos",  "memorial", "empresa", "servicio"
        ]
      }
    });
  }
}
