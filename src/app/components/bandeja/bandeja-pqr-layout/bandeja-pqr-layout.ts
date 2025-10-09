import { ChangeDetectorRef, Component, ElementRef, inject, input, output, signal, viewChild } from "@angular/core";
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { BandejaPanelLayout } from "./bandeja-pqr-components/panel-layout/panel-layout";
import { BandejaButtonTap } from "./bandeja-pqr-components/button-tap/button-tap";
import { BandejaItemCheck } from "./bandeja-pqr-components/item-check/item-check";
import { errorSimpleTemplate, errorTemplate } from "@hook/pretty-sweetalert";
import { BandejaService, IPqrForm } from "../bandeja-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { UserDataClient } from "@service/user-data-client";
import { ProgressSpinner } from "primeng/progressspinner";
import { NgxDocViewerModule } from "ngx-doc-viewer";
import apiConfig from "@config/env/api.config.json";
import { StepperModule } from "primeng/stepper";
import { formatDistanceToNow } from "date-fns";
import { Textarea } from "primeng/textarea";
import { Tooltip } from "primeng/tooltip";
import { Dialog } from "primeng/dialog";
import { Button } from "primeng/button";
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

  protected readonly chatContainer = viewChild.required<ElementRef<HTMLElement>>("chatContainer");
  protected readonly swal = viewChild.required<SwalComponent>("mySwalPqrLayout");

  protected readonly bandejaService = inject(BandejaService);
  protected readonly userDataClient = inject(UserDataClient);
  protected readonly cdr = inject(ChangeDetectorRef);

  protected readonly file_uploaded = signal<File | null>(null);
  protected readonly openDocumentModal = signal(false);
  protected readonly document_loaded = signal(false);
  protected readonly buttonBlocked = signal(false);

  protected activateStep = 1;

  protected readonly inputMsg = new FormControl("", {
    nonNullable: true,
    validators: [Validators.required]
  });

  protected ngOnInit() {
    const form = this.pqrForm();

    if (form.controls.modo.value == "view") {
      this.buttonBlocked.set(true);
      this.buttonBlocked.set(true);
      this.inputMsg.disable();
    }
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
      link.href = `${apiConfig.backend}/v1/bandeja/download-file/?path=${path}`;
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
    const allowed_ext = ".doc,.docx,.pdf,.txt,.jpg,.jpeg";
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

        this.file_uploaded.set(file);
      }
    }

    input.click();
  }

  protected fn_chat_descargar_anexo() {

  }

  protected fn_chat_eliminar_archivo() {
    this.file_uploaded.set(null);
  }

  protected fn_chat_send() {
    const container = this.chatContainer();
    const user = this.userDataClient.get_usuario();
    const file = this.file_uploaded();
    const form = this.pqrForm();
    const swal = this.swal();

    const form_data = new FormData();
    const date = new Date();

    const message = this.inputMsg.value;
    const username = `${user?.persona.nombres} ${user?.persona.apellidos}`;

    const formUser = this.bandejaService.createChatForm();
    const formModel = this.bandejaService.createChatForm();

    if (this.inputMsg.invalid) {
      this.inputMsg.markAllAsTouched();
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
      username: username,
      message: message,
      timestamp: date.toISOString()
    }));

    if (file != null) {
      formUser.patchValue({
        file: file,
        file_nombre: file.name,
        file_url: URL.createObjectURL(file),
        file_type: file.type
      });

      form_data.append("file", file);
    }

    formModel.patchValue({
      role: "model",
      username: "Agente",
      loading: true
    });

    form.controls.chat.push(formUser);
    form.controls.chat.push(formModel);

    this.inputMsg.reset();
    this.inputMsg.disable();
    this.buttonBlocked.set(true);
    this.file_uploaded.set(null);
    container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
    this.cdr.detectChanges();

    this.bandejaService.fetch_post_chat(form_data).subscribe({
      next: async (res: any) => {
        this.inputMsg.enable();
        this.buttonBlocked.set(false);

        formModel.patchValue({
          message: await marked(res.message),
          timestamp: res.timestamp,
          loading: false
        });

        container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
        this.cdr.detectChanges();
      },
      error: (httpError) => {
        this.inputMsg.enable();
        this.buttonBlocked.set(false);

        form.controls.chat.removeAt(
          form.controls.chat.length - 1
        );

        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }

  protected parseRelativeDate(date: string) {
    return formatDistanceToNow(new Date(date), { addSuffix: true, locale: es });
  }

  protected fn_open_documentsPreview() {
    this.document_loaded.set(false);
    this.openDocumentModal.set(true);
  }

  protected fn_close_documentsPreview() {
    this.document_loaded.set(false);
    this.openDocumentModal.set(false);
  }

  protected fn_document_loaded() {
    this.document_loaded.set(true);
  }
}
