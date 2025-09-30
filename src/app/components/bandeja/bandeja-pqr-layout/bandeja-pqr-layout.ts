import { BandejaButtonTap } from "./bandeja-pqr-components/button-tap/button-tap";
import { BandejaItemCheck } from "./bandeja-pqr-components/item-check/item-check";
import { Component, inject, input, viewChild } from "@angular/core";
import { BandejaService, IPqrForm } from "../bandeja-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { StepperModule } from "primeng/stepper";
import { FormGroup } from "@angular/forms";
import { Tooltip } from "primeng/tooltip";
import { Button } from "primeng/button";
import { Panel } from "primeng/panel";
import { errorSimpleTemplate } from "@hook/pretty-sweetalert";

@Component({
  selector: "bandeja-pqrLayout",
  templateUrl: "./bandeja-pqr-layout.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
    }
  `,
  imports: [
    BandejaButtonTap,
    BandejaItemCheck,
    StepperModule,
    SwalComponent,
    Tooltip,
    Button,
    Panel,
  ]
})
export class BandejaPqrLayout {
  public readonly pqrForm = input.required<FormGroup<IPqrForm>>();

  protected readonly swal = viewChild.required<SwalComponent>("mySwalPqrLayout");
  protected readonly bandejaService = inject(BandejaService);
  protected activateStep = 1;

  protected fn_resaltar() {
    const escapeRegexp = (str:string) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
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

  protected fn_cargar() {
    const swal = this.swal();
    const allowed_ext = ".doc,.docx,.dpf,.txt,.jpg,.jpeg";
    const exts = allowed_ext.split(",");
    const input = document.createElement("input");
    const regexp = (str:string) => new RegExp(`.*\\${str}$`);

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
          }
        }
      }
    }

    input.click();
  }
}
