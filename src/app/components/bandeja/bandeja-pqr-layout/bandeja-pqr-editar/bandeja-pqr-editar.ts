import { Component, inject, input, viewChild } from "@angular/core";
import { BandejaService } from "@component/bandeja/bandeja-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";
import { errorTemplate } from "@hook/pretty-sweetalert";

@Component({
  selector: "bandeja-pqrEditar",
  templateUrl: "./bandeja-pqr-editar.html",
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
export class BandejaPqrEditar {
  protected readonly swal = viewChild.required<SwalComponent>("mySwalEditarPqr");
  protected readonly bandejaService = inject(BandejaService);
  protected readonly form = this.bandejaService.createQprForm();

  public readonly client = input.required<string>();

  protected ngOnInit() {
    const swal = this.swal();
    const client = this.client();
    const data = decodeURIComponent(atob(client));

    this.bandejaService.fetch_pqr_info(data).subscribe({
      next: (res) => {
        console.log(res);

        this.form.patchValue({
          modo: "edit",
          pqr: {
            cargado: false
          }
        });
      },
      error: (errorHttp) => {
        swal.update(errorTemplate(errorHttp));
        swal.fire();
      }
    });
  }

  protected fn_cargar_pqr(file: File) {
    const swal = this.swal();
    const form = new FormData();
    form.append("file", file);

    this.bandejaService.fetch_post_load_pqr(form).subscribe({
      next: (res: any) => {
        console.log(res);

        this.form.patchValue({
          lectura: res?.processing_data?.claim_summary,
          clasificacion: `
            <ol>
              <li>${res?.processing_data?.classification_result?.claim_category}</li>
              <li>${res?.processing_data?.classification_result?.claim_subcategory}</li>
            </ol>
          `,
          desicion: `
            <p>${res?.response}</p>
            <ul>
              <li>${res?.processing_data?.decision_result?.decision}</li>
            </ul>
          `,
          datos_cliente: {
            nombre: res?.processing_data?.extraction_data?.nombre_usuario,
            correo: res?.processing_data?.extraction_data?.email,
            direccion: res?.processing_data?.extraction_data?.direccion,
            nic: res?.processing_data?.extraction_data?.nic
          },
          pqr: {
            cargado: true,
            path: URL.createObjectURL(file),
            resaltar: res?.processing_data?.classification_metadata?.keywords_found
          }
        })
      },
      error: (httpError) => {
        console.log(httpError);
        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }
}
