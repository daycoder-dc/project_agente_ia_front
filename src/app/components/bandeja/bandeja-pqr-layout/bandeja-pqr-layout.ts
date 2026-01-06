import { ChangeDetectorRef, Component, ElementRef, inject, input, output, signal, viewChild } from "@angular/core";
import { errorSimpleTemplate, errorTemplate, warningTemplate } from "@hook/pretty-sweetalert";
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { BandejaPanelLayout } from "./bandeja-pqr-components/panel-layout/panel-layout";
import { BandejaButtonTap } from "./bandeja-pqr-components/button-tap/button-tap";
import { BandejaItemCheck } from "./bandeja-pqr-components/item-check/item-check";
import { BandejaService, IBandejaChatForm, IPqrForm } from "../bandeja-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UserDataClient } from "@service/user-data-client";
import { ProgressSpinner } from "primeng/progressspinner";
import { DomSanitizer } from "@angular/platform-browser";
import { NgxDocViewerModule } from "ngx-doc-viewer";
import { apiConfig } from "@config/api/api.config";
import { ActivatedRoute } from "@angular/router";
import { StepperModule } from "primeng/stepper";
import { formatDistanceToNow } from "date-fns";
import { SelectModule } from "primeng/select";
import { Textarea } from "primeng/textarea";
import { Tooltip } from "primeng/tooltip";
import { Dialog } from "primeng/dialog";
import { Button } from "primeng/button";
import { io } from "socket.io-client";
import { Panel } from "primeng/panel";
import { es } from "date-fns/locale";
import { marked } from "marked";

@Component({
  selector: "bandeja-pqrLayout",
  templateUrl: "./bandeja-pqr-layout.html",
  styles: `
    :host {
      display: flex;
      flex: 1;
    }
  `,
  imports: [
    ReactiveFormsModule,
    NgxDocViewerModule,
    BandejaPanelLayout,
    BandejaButtonTap,
    BandejaItemCheck,
    ProgressSpinner,
    StepperModule,
    SwalComponent,
    SelectModule,
    Textarea,
    Tooltip,
    Dialog,
    Button,
    Panel,
  ]
})
export class BandejaPqrLayout {
  public readonly pqrForm = input.required<FormGroup<IPqrForm>>();
  public readonly loadPqr = output<File>();

  protected readonly chatContainer = viewChild<ElementRef<HTMLElement>>("chatContainer");
  protected readonly swal = viewChild.required<SwalComponent>("mySwalPqrLayout");

  protected readonly activatedRouter = inject(ActivatedRoute);
  protected readonly bandejaService = inject(BandejaService);
  protected readonly userDataClient = inject(UserDataClient);
  protected readonly sanitizer = inject(DomSanitizer);
  protected readonly cdr = inject(ChangeDetectorRef);

  protected readonly openDocumentModal = signal(false);
  protected readonly document_loaded = signal(false);
  protected readonly buttonBlocked = signal(false);
  protected readonly carta_url = signal("");
  protected readonly mostrar_preguntas = signal(false);

  protected readonly lista_pregunstas = [
    "¿Se cumplen los requisitos para emitir carta?",
    "¿Por qué el caso debe ser escalado a pruebas?",
    "¿Cuáles son los consumos del cliente?",
    "¿Por qué reclama el cliente?",
    "Regalame la información del cliente",
  ];

  protected readonly tipo_anexos = [
    { label: "Consumos", value: "consumos" },
    { label: "Deuda", value: "deuda" },
    { label: "Contexto", value: "contexto" },
    { label: "Evidencia", value: "evidencia" },
    { label: "Webservices", value: "webservice_fallback" }
  ];

  protected readonly formChat = new FormGroup({
    message: new FormControl<string | null>("", Validators.required),
    file: new FormControl<File | null>(null),
    tipo_anexo: new FormControl<string | null>("")
  })

  protected readonly ws = io(`${apiConfig.socket_target}/events`, {
    path: apiConfig.socket,
    transports: ["websocket"],
    withCredentials: apiConfig.credentials
  });

  protected activateStep = 1;

  constructor() {
    this.ws.on("CHAT_MODELO_COMPLETE", (data:any) => {
      const userData = this.userDataClient.get_usuario();
      const container = this.chatContainer();
      const form = this.pqrForm();

      if (userData?.id == data.id) {
        this.bandejaService.fetch_pqr_chat({ caso_id: form.controls.id.value }).subscribe({
          next: async (res) => {
            this.formChat.enable();
            this.buttonBlocked.set(false);

            const model_chat = res.at(-1);

            if (model_chat) {
              const html = await marked(model_chat.text);

              for (const chat of form.controls.chat.controls) {
                if (chat.controls.role.value == "model" && chat.controls.loading.value == true) {

                  chat.patchValue({
                    message: this.sanitizer.bypassSecurityTrustHtml(html),
                    timestamp: model_chat.fecha,
                    loading: false
                  });

                  if (container) {
                    container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
                    this.cdr.detectChanges();
                  }
                  break;
                }
              }
            }
          }
        });
      }
    });
  }

  protected readonly permisos_detalle = signal({
    p_ver: false,
    p_crear: false,
    p_editar: false,
    p_eliminar: false,
  });

  protected readonly permisos_chat = signal({
    p_ver: false,
    p_crear: false,
    p_editar: false,
    p_eliminar: false,
  });

  protected ngOnInit() {
    const swal = this.swal();

    this.userDataClient.fetch_get_permisos.subscribe({
      next: (permisos) => {
        this.activatedRouter.data.subscribe({
          next: (data) => {
            const permisos_detalle = permisos.find(item => item.menu_id == data["detalle_pqr_id"]);
            const permisos_chat = permisos.find(item => item.menu_id == data["chat_bot_id"]);

            if (permisos_detalle) {
              this.permisos_detalle.set({
                p_ver: permisos_detalle.p_ver,
                p_crear: permisos_detalle.p_crear,
                p_editar: permisos_detalle.p_editar,
                p_eliminar: permisos_detalle.p_eliminar
              });
            }

            if (permisos_chat) {
              this.permisos_chat.set({
                p_ver: permisos_chat.p_ver,
                p_crear: permisos_chat.p_crear,
                p_editar: permisos_chat.p_editar,
                p_eliminar: permisos_chat.p_eliminar
              });
            }
          }
        });
      },
      error: (error) => {
        swal.update(errorTemplate(error))
        swal.fire();
      }
    });
  }

  protected fn_preguntar_chat(index: number) {
    this.mostrar_preguntas.update((value) => !value);

    const message = this.lista_pregunstas[index];

    const user = this.userDataClient.get_usuario();
    const container = this.chatContainer();
    const form = this.pqrForm();
    const swal = this.swal();

    const form_data = new FormData();
    const date = new Date();

    const tipo_anexo = this.formChat.controls.tipo_anexo.value;
    const username = `${user?.persona.nombres} ${user?.persona.apellidos}`;

    const formUser = this.bandejaService.createChatForm();
    const formModel = this.bandejaService.createChatForm();

    formUser.patchValue({
      role: "user",
      username: username,
      message: `<p>${message}</p>`,
      timestamp: date.toISOString()
    });

    form_data.append("data", JSON.stringify({
      id: form.controls.id.value,
      username,
      message,
      tipo_anexo,
      timestamp: date.toISOString()
    }));

    formModel.patchValue({
      role: "model",
      username: "Agente",
      loading: true
    });

    form.controls.chat.push(formUser);
    form.controls.chat.push(formModel);

    this.formChat.reset();
    this.formChat.disable();
    this.formChat.updateValueAndValidity();
    this.buttonBlocked.set(true);

    if (container) {
      container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
      this.cdr.detectChanges();
    }

    this.bandejaService.fetch_post_chat(form_data).subscribe({
      error: (httpError) => {
        this.formChat.enable();
        this.buttonBlocked.set(false);

        form.controls.chat.removeAt(
          form.controls.chat.length - 1
        );

        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }

  protected fn_mostrar_preguntas() {
    this.mostrar_preguntas.update((value) => !value);
  }

  protected fn_resaltar() {
    const escapeRegexp = (str: string) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const form = this.pqrForm();

    const words = form.controls.pqr.controls.resaltar.value;
    let lectura = form.controls.lectura.value || "";

    words.forEach(word => {
      const regexp = new RegExp(escapeRegexp(word), "gi");
      lectura = lectura.replace(regexp, `<mark>${word}</mark>`);
    });

    form.controls.lectura.setValue(lectura);
  }

  protected fn_descargar_pqr() {
    const form = this.pqrForm();
    const file = form.controls.pqr.controls.path.value;

    if (file != null) {
      const link = document.createElement("a");
      const path = encodeURIComponent(btoa(file))
      link.href = `${apiConfig.target}/v1/bandeja/download-file/?path=${path}`;
      link.click();
    }
  }

  protected fn_cargar_pqr() {
    const swal = this.swal();
    const allowed_ext = ".doc,.docx,.pdf,.txt,.jpg,.jpeg";
    const exts = allowed_ext.split(",");
    const input = document.createElement("input");
    const regexp = (str: string) => new RegExp(`.*\\${str}$`);

    input.type = "file";
    input.accept = allowed_ext;
    input.multiple = false;

    input.onchange = () => {
      const files = input.files;

      if (files) {
        const file = files.item(0);

        if (file) {
          if (!exts.some(it => regexp(it).test(file.name))) {
            swal.update(errorSimpleTemplate(`El tipo de archivo no es válido.`));
            swal.fire();
            return;
          }

          this.loadPqr.emit(file);
        }
      }
    }

    input.click();
  }

  protected fn_chat_cargar_anexo() {
    const swal = this.swal();
    const allowed_ext = ".pdf,.png,.jpg";
    const exts = allowed_ext.split(",");
    const input = document.createElement("input");
    const regexp = (str: string) => new RegExp(`.*\\${str}`);

    input.type = "file";
    input.accept = allowed_ext;
    input.multiple = false;

    input.onchange = () => {
      const file = input.files?.item(0);

      if (file) {
        if (!exts.some(it => regexp(it).test(file.name))) {
          swal.update(errorSimpleTemplate(`El tipo de archivo no permitido para ${file.name}`));
          swal.fire();
          return;
        }

        this.formChat.patchValue({ file });
        this.formChat.controls.tipo_anexo.setValidators(Validators.required);
        this.formChat.controls.tipo_anexo.updateValueAndValidity();
        this.cdr.detectChanges();
      }
    }

    input.click();
  }

  protected fn_chat_descargar_anexo(item: FormGroup<IBandejaChatForm>) {
    const file = item.value;
    const link = document.createElement("a");

    if (file.file_url) {
      if (file.local == true) {
        link.download = file.file_nombre || "unowk"
        link.href = file.file_url;
      }
      else {
        const path = encodeURIComponent(btoa(file.file_url));
        link.href = `${apiConfig.target}/v1/bandeja/download-file/?path=${path}`;
      }

      link.click();
    }
  }

  protected fn_chat_eliminar_archivo() {
    this.formChat.reset();
    this.formChat.updateValueAndValidity();
  }

  protected fn_chat_img(form: FormGroup<IBandejaChatForm>) {
    const url = form.controls.file_url.value;
    const local = form.controls.local.value;

    if (local == true) {
      return url;
    }

    if (url && url != "#") {
      const path = encodeURIComponent(btoa(url));
      return `${apiConfig.target}/v1/bandeja/download-file/?path=${path}`;
    }

    return "#"
  }

  protected fn_chat_send() {
    const user = this.userDataClient.get_usuario();
    const container = this.chatContainer();
    const form = this.pqrForm();
    const swal = this.swal();

    const form_data = new FormData();
    const date = new Date();

    const tipo_anexo = this.formChat.controls.tipo_anexo.value;
    const archivo = this.formChat.controls.file.value;
    const message = this.formChat.controls.message.value;
    const username = `${user?.persona.nombres} ${user?.persona.apellidos}`;
    let hasErrors = false;

    const formUser = this.bandejaService.createChatForm();
    const formModel = this.bandejaService.createChatForm();

    for (const name in this.formChat.controls) {
      const control = this.formChat.get(name);

      if (control && control.invalid) {
        control.markAsTouched();
        hasErrors = true;
      }
    }

    if (hasErrors) {
      return;
    }

    formUser.patchValue({
      role: "user",
      username: username,
      message: `<p>${message}</p>`,
      timestamp: date.toISOString()
    });

    form_data.append("data", JSON.stringify({
      id: form.controls.id.value,
      username,
      message,
      tipo_anexo,
      timestamp: date.toISOString()
    }));

    if (archivo != null) {
      formUser.patchValue({
        file: archivo,
        file_nombre: archivo.name,
        file_url: URL.createObjectURL(archivo),
        file_type: archivo.type,
        local: true
      });

      form_data.append("file", archivo);
    }

    formModel.patchValue({
      role: "model",
      username: "Agente",
      loading: true
    });

    form.controls.chat.push(formUser);
    form.controls.chat.push(formModel);

    this.formChat.reset();
    this.formChat.disable();
    this.formChat.updateValueAndValidity();
    this.buttonBlocked.set(true);

    if (container) {
      container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
      this.cdr.detectChanges();
    }

    this.bandejaService.fetch_post_chat(form_data).subscribe({
      error: (httpError) => {
        this.formChat.enable();
        this.buttonBlocked.set(false);

        form.controls.chat.removeAt(
          form.controls.chat.length - 1
        );

        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }

  protected fn_chat_paste(event: ClipboardEvent) {
    const items = event.clipboardData?.items;

    if (this.formChat.controls.file.value == null) {
      if (items) {
        const temp = items[0];

        if (temp.type.includes("image")) {
          const file = temp.getAsFile();

          if (file) {
            const rename_file = new File([file], "captura_chat.png", { type: file.type });
            this.formChat.patchValue({ file: rename_file });
            this.formChat.controls.tipo_anexo.setValidators(Validators.required);
            this.formChat.controls.tipo_anexo.updateValueAndValidity();
            this.cdr.detectChanges();
          }
        }
      }
    }
  }

  protected parseRelativeDate(date: string) {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: es });
  }

  protected fn_open_documentsPreview() {
    const swal = this.swal();
    const form = this.pqrForm();
    this.document_loaded.set(false);

    if (form.controls.carta.controls.cargado.value == true) {
      const path = form.controls.carta.controls.path.value;

      if (path) {
        const encode = encodeURIComponent(btoa(path));
        const path_full = `v1/bandeja/download-file/?path=${encode}`;

        this.bandejaService.fetch_download_file(path_full).subscribe({
          next: (res) => {
            const fileUrl = URL.createObjectURL(res);
            this.carta_url.set(fileUrl);
            this.openDocumentModal.set(true);
            this.document_loaded.set(true);
          },
          error: (httpError) => {
            swal.update(errorTemplate(httpError));
            swal.fire();
          }
        });
      }
      else {
        swal.update(warningTemplate("Este caso aún no tiene carta proyectada"));
        swal.fire();
      }
    }
  }

  protected fn_descargar_carta() {
    const swal = this.swal();
    const form = this.pqrForm();

    if (form.controls.carta.controls.cargado.value == true) {
      const path = form.controls.carta.controls.path.value;

      if (path) {
        const encode = encodeURIComponent(btoa(path));
        const link = document.createElement("a");

        link.href = `${apiConfig.target}/v1/bandeja/word-download/?path=${encode}`;
        link.target = "_blank";
        link.click();
      }
      else {
        swal.update(warningTemplate("Este caso aún no tiene carta proyectada"));
        swal.fire();
      }
    }
  }

  protected fn_close_documentsPreview() {
    this.document_loaded.set(false);
    this.openDocumentModal.set(false);
    const fileUrl = this.carta_url();
    URL.revokeObjectURL(fileUrl);
  }

  public fn_disble_chat() {
    this.formChat.disable();
    this.buttonBlocked.set(true);
  }

  public fn_enable_chat() {
    this.formChat.enable();
    this.buttonBlocked.set(false);
  }

  protected fn_step_button(callback: () => {}) {
    callback();

    setTimeout(() => {
      const container = this.chatContainer();
      if (container) {
        container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
        this.cdr.detectChanges();
      }
    }, 900);
  }
}
