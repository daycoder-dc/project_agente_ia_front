import { ChangeDetectorRef, Component, inject, input, viewChild } from "@angular/core";
import { BandejaService } from "@component/bandeja/bandeja-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";
import { errorTemplate } from "@hook/pretty-sweetalert";
import { marked } from "marked";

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
  public readonly client = input.required<string>();

  protected readonly bandejaPqrEditar = viewChild.required<BandejaPqrLayout>("bandejaPqrEditar");
  protected readonly swal = viewChild.required<SwalComponent>("mySwalEditarPqr");

  protected readonly bandejaService = inject(BandejaService);
  protected readonly cdt = inject(ChangeDetectorRef);

  protected readonly form = this.bandejaService.createQprForm();

  protected ngOnInit() {
    this.form.patchValue({ modo: "edit" });
  }

  protected ngAfterViewInit() {
    const bandejaPqr = this.bandejaPqrEditar();
    const swal = this.swal();
    const client = this.client();
    const data = JSON.parse(atob(decodeURIComponent(client)));

    this.bandejaService.fetch_pqr_info(data).subscribe({
      next: async (res) => {
        this.form.patchValue({
          id: res.id,
          lectura: await marked(res.agente_lectura || ""),
          clasificacion: await marked(res.agente_clasificacion || ""),
          decision: await marked(res.agente_decision || ""),
          datos_cliente: {
            nombre: res.cliente_nombre || "",
            direccion: res.cliente_direccion || "",
            nic: res.cliente_nic || "",
            correo: res.cliente_correo || ""
          },
          pqr: {
            cargado: res.pqr_cargada,
            path: res.pqr_url,
            resaltar: res.agente_pclaves || []
          }
        });

        res.historial.sort((a, b) => a.estado_id - b.estado_id);
        res.historial.forEach(item => {
          const estadoForm = this.bandejaService.createHistorialPqrForm();

          estadoForm.patchValue({
            id: item.id,
            estado: item.estado,
            fecha: item.fecha_marcado || "",
            marcado: item.marcado
          });

          this.form.controls.historial.push(estadoForm);
        });

        res.chat.sort((a, b) => a.id - b.id);
        for (const item of res.chat) {
          const chatForm = this.bandejaService.createChatForm();

          chatForm.patchValue({
            role: item.rol == "user" ? "user" : "model",
            message: item.rol == "user" ? item.text : await marked(item.text || ""),
            file_nombre: item.archivo_nombre,
            file_url: item.archivo_url,
            file_type: item.archivo_type,
            username: item.nombre,
            timestamp: item.fecha
          });

          this.form.controls.chat.push(chatForm);
        }

        if (res.pqr_cargada == false) {
          bandejaPqr.fn_disble_chat();
        }

        this.cdt.detectChanges();
      },
      error: (errorHttp) => {
        swal.update(errorTemplate(errorHttp));
        swal.fire();
      }
    });
  }

  protected fn_cargar_pqr(file: File) {
    const bandejaPqr = this.bandejaPqrEditar();
    const swal = this.swal();
    const form = new FormData();
    const data = { id: this.form.controls.id.value };

    form.append("file", file);
    form.append("data", JSON.stringify(data));

    this.bandejaService.fetch_post_load_pqr(form).subscribe({
      next: (res) => {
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
            path: res.pqr.path,
            resaltar: res.pqr.resaltar
          }
        });

        this.form.controls.historial.clear();

        res.historial.sort((a, b) => a.estado_id - b.estado_id);
        res.historial.forEach(item => {
          const estadoForm = this.bandejaService.createHistorialPqrForm();

          estadoForm.patchValue({
            id: item.id,
            estado: item.estado,
            fecha: item.fecha_marcado || "",
            marcado: item.marcado
          });

          this.form.controls.historial.push(estadoForm);
        });

        bandejaPqr.fn_enable_chat();
      },
      error: (httpError) => {
        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }
}
