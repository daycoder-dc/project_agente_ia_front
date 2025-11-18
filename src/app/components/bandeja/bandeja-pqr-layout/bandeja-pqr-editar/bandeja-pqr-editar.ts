import { ChangeDetectorRef, Component, inject, input, viewChild } from "@angular/core";
import { errorSimpleTemplate, errorTemplate } from "@hook/pretty-sweetalert";
import { BandejaService } from "@component/bandeja/bandeja-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UserDataClient } from "@service/user-data-client";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";
import { apiConfig } from "@config/api/api.config";
import { io } from "socket.io-client";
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
  protected readonly userDataClient = inject(UserDataClient);

  protected readonly ws = io(`${apiConfig.socket_target}/events`, {
    path: apiConfig.socket,
    transports: ["websocket"],
    withCredentials: apiConfig.credentials
  });

  protected readonly bandejaService = inject(BandejaService);
  protected readonly cdt = inject(ChangeDetectorRef);

  protected readonly form = this.bandejaService.createQprForm();

  protected ngOnInit() {
    const bandeja = this.bandejaPqrEditar();
    bandeja.fn_disble_chat();

    const client = this.client();
    const swal = this.swal();
    const data = JSON.parse(atob(decodeURIComponent(client)));

    this.form.patchValue({ modo: "edit" });

    this.ws.on("MODEL_PQR_COMPLETED", (res:any) => {
      const userData = this.userDataClient.get_usuario();

      if (userData?.id == res.id && data.rad_open == res.rad_open) {
        this.fn_cargar_info();
      }
    });

    this.ws.on("MODEL_PQR_ERROR", (res:any) => {
      const userData = this.userDataClient.get_usuario();

      if (userData?.id == res.id && data.rad_open == res.rad_open) {
        swal.update(errorSimpleTemplate(res?.message));
        swal.fire();
      }
    });

    this.ws.on("MODEL_CHAT_ERROR", (res:any) => {
      const userData = this.userDataClient.get_usuario();

      if (userData?.id == res.id && data.rad_open == res.rad_open) {
        for (const chat of this.form.controls.chat.controls) {
          if (chat.controls.role.value == "model" && chat.controls.loading.value == true) {
            const fecha = new Date();

            chat.patchValue({
              loading: false,
              message: "Error: " + res?.message,
              username: "agente",
              timestamp: fecha.toISOString()
            });

            this.cdt.detectChanges();

            break;
          }
        }
      }
    });
  }

  protected ngAfterViewInit() {
    this.fn_cargar_info();
  }

  protected fn_cargar_info() {
    const bandeja = this.bandejaPqrEditar();
    const swal = this.swal();
    const client = this.client();
    const data = JSON.parse(atob(decodeURIComponent(client)));

    this.bandejaService.fetch_pqr_info(data).subscribe({
      next: async (res) => {
        this.form.patchValue({
          id: res.id,
          estado_id: res.estado.id,
          lectura: await marked(res.agente_lectura || ""),
          clasificacion: await marked(res.agente_clasificacion || ""),
          decision: await marked(res.agente_decision || ""),
          is_oficina_virtual: res.is_oficina_virtual,
          is_verbales: res.is_verbales,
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
          },
          carta: {
            cargado: res.carta_url != null || res.carta_url != "",
            path: res.carta_url
          }
        });

        this.form.controls.historial.clear();
        this.form.controls.chat.clear();
        this.form.controls.checklist.clear();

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

        res.checklist.sort((a, b) => a.id - b.id);
        for (const item of res.checklist) {
          const form_checklist = this.bandejaService.createChecklistForm();

          form_checklist.patchValue({
            id: item.id,
            descripcion: item.descripcion,
            marcado: item.marcado
          });

          this.form.controls.checklist.push(form_checklist);
        }

        if (res.estado.id > 2) {
          bandeja.fn_enable_chat();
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
    const swal = this.swal();
    const form = new FormData();
    const data = { id: this.form.controls.id.value };

    form.append("file", file);
    form.append("data", JSON.stringify(data));

    this.bandejaService.fetch_post_load_pqr(form).subscribe({
      error: (httpError) => {
        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }
}
