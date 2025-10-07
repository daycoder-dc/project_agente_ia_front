import { BandejaService } from "@component/bandeja/bandeja-service";
import { Component, inject, input, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";
import { errorTemplate } from "@hook/pretty-sweetalert";

@Component({
  selector: "bandeja-pqrVer",
  templateUrl: "./bandeja-pqr-ver.html",
  styles: `
    :host {
      display: flex;
      width: 100%;
      height: 100%;
    }
  `,
  imports: [
    BandejaPqrLayout,
    SwalComponent,
  ]
})
export class BandejaPprVer {
  protected readonly swal = viewChild.required<SwalComponent>("mySwalPqrVer");
  protected readonly bandejaService = inject(BandejaService);
  protected readonly form = this.bandejaService.createQprForm();

  public readonly client = input.required<string>();

  protected ngOnInit() {
    const swal = this.swal();
    const client = this.client();
    const data = JSON.parse(decodeURIComponent(atob(client)));

    this.bandejaService.fetch_pqr_info(data).subscribe({
      next: (res) => {
        console.log(res);

      // this.form.patchValue({
      //   modo: "view",
      //   lectura: `
      //     <p>En mi condición de Apoderado de PACTIA S.A.S. empresa usuaria
      //     del servicio identificado con el NIC 7663394, presento Memorial
      //     por el que aporto los documentos requeridos por medio de
      //     Consecutivo No. 202570513758 del 29 de julio de 2025,
      //     Petición No. 59003351, aportando los documentos que se me requieren</p>
      //   `,
      //   clasificacion: `
      //     <ol>
      //       <li>Petición</li>
      //       <li>Cambio de titularidad (ME)</li>
      //     </ol>
      //   `,
      //   desicion: `
      //     <ol>
      //       <li>resolver por mercados especiales</li>
      //       <li>Evacuar por IPO</li>
      //       <li>falta información del NIC</li>
      //     </ol>
      //   `,
      //   datos_cliente: {
      //     nombre: "Maria becerro",
      //     direccion: "Cra. 34 #90-23",
      //     nic: "12365893",
      //     correo: "amibe@gmail.com"
      //   },
      //   pqr: {
      //     cargado: true,
      //     resaltar: [
      //       "requeridos", "petición", "documentos",  "memorial", "empresa", "servicio"
      //     ]
      //   }
      // });
      },
      error: (errorHttp) => {
        swal.update(errorTemplate(errorHttp));
        swal.fire();
      }
    });
  }
}
