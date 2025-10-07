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
    const data = JSON.parse(decodeURIComponent(atob(client)));

    this.form.patchValue({ modo: "edit" });

    this.bandejaService.fetch_pqr_info(data).subscribe({
      next: (res) => {
        this.form.patchValue({
          id: res.id,
          lectura: res.agente_lectura || "",
          clasificacion: res.agente_clasificacion || "",
          decision: res.agente_decision || "",
          datos_cliente: {
            nombre: res.cliente_nombre || "",
            direccion: res.cliente_direccion || "",
            nic: res.cliente_nic || "",
            correo: res.cliente_correo || ""
          },
          pqr: {
            cargado: res.pqr_cargada,
            resaltar: String(res.agente_pclaves).split(",")
          }
        })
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

    const data = {
      id: this.form.controls.id.value
    };

    form.append("file", file);
    form.append("data", JSON.stringify(data));

    this.bandejaService.fetch_post_load_pqr(form).subscribe({
      next: (res) => {
        console.log(res);

        this.form.patchValue({
          lectura: res.lectura,
          clasificacion: res.clasificacion,
          decision: res.decision,
          datos_cliente: {
            nombre: res.cliente.nombre,
            correo: res.cliente.correo,
            direccion: res.cliente.direccion,
            nic: res.cliente.nic
          },
          pqr: {
            cargado: res.pqr.cargada,
            path: URL.createObjectURL(file),
            resaltar: res.pqr.resaltar
          }
        });
      },
      error: (httpError) => {
        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }
}
