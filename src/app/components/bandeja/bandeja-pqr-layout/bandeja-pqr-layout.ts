import { ChangeDetectorRef, Component, ElementRef, inject, input, output, signal, viewChild } from "@angular/core";
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from "@angular/forms";
import { BandejaPanelLayout } from "./bandeja-pqr-components/panel-layout/panel-layout";
import { BandejaButtonTap } from "./bandeja-pqr-components/button-tap/button-tap";
import { BandejaItemCheck } from "./bandeja-pqr-components/item-check/item-check";
import { BandejaService, IBandejaIAForm, IPqrForm } from "../bandeja-service";
import { errorSimpleTemplate, errorTemplate } from "@hook/pretty-sweetalert";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { GlobalService } from "@service/global-service";
import { NgxDocViewerModule } from "ngx-doc-viewer";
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
  protected readonly buttonBlocked = signal(false);
  protected readonly openDocumentModal = signal(false);
  protected readonly global = inject(GlobalService);
  protected readonly cdr = inject(ChangeDetectorRef);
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
    let lectura = form.controls.lectura.value;

    words.forEach(word => {
      const regexp = new RegExp(escapeRegexp(word), "gi");
      lectura = lectura.replace(regexp, `<mark>${word}</mark>`);
    });

    form.controls.lectura.setValue(lectura);
  }

  protected fn_descargar() {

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

  protected fn_chat_cargar() {
    const date = new Date();
    const form = this.pqrForm();
    const swal = this.swal();
    const allowed_ext = ".doc,.docx,.pdf,.txt,.jpg,.jpeg";
    const exts = allowed_ext.split(",");
    const input = document.createElement("input");
    const user = this.global.usuario();
    const username = `${user?.persona.nombres} ${user?.persona.apellidos}`;
    const formUser = this.bandejaService.createChatForm();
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

        formUser.patchValue({
          role: "user",
          username: username,
          timestamp: date.toISOString(),
          file: file,
          file_url: URL.createObjectURL(file),
          loading: true
        });

        form.controls.chat.push(formUser);
        this.cdr.detectChanges();
      }
    }

    input.click();
  }

  protected fn_chat_send() {
    const container = this.chatContainer();
    const swal = this.swal();
    const form = this.pqrForm();
    const user = this.global.usuario();
    const username = `${user?.persona.nombres} ${user?.persona.apellidos}`;

    if (this.inputMsg.invalid) {
      return;
    }

    const date = new Date();
    const content: IBandejaIAForm[] = [];
    const message = `<p>${this.inputMsg.value}</p>`;
    const cliente = form.controls.datos_cliente.value;

    const formUser = this.bandejaService.createChatForm();

    formUser.patchValue({
      role: "user",
      message: message,
      original_message: this.inputMsg.value,
      username: username,
      timestamp: date.toISOString()
    });

    const formModel = this.bandejaService.createChatForm();

    formModel.patchValue({
      role: "model",
      username: "Agente",
      bot: true,
      loading: true
    });

    form.controls.chat.push(formUser);

    for (const chat of form.controls.chat.controls) {
      content.push({
        role: chat.controls.role.value!,
        parts: [{ text: this.inputMsg.value }]
      });
    }

    form.controls.chat.push(formModel);

    this.inputMsg.reset();
    this.inputMsg.disable();
    this.buttonBlocked.set(true);

    setTimeout(() => {
      container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
    }, 100);

    this.bandejaService.fetch_post_ai_bandeja(content).subscribe({
      next: async (res: any) => {
        this.inputMsg.enable();
        this.buttonBlocked.set(false);
        const date = new Date();

        formModel.patchValue({
          message: await marked(res.message),
          original_message: res.message,
          timestamp: date.toISOString(),
          loading: false
        });

        setTimeout(() => {
          container.nativeElement.scrollTop = container.nativeElement.scrollHeight;
        }, 100);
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
    this.openDocumentModal.set(true);
  }

  protected fn_close_documentsPreview() {
    this.openDocumentModal.set(false);
  }
}
