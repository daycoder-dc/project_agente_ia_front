import { Component, inject, model, signal, viewChild } from "@angular/core";
import { HttpErrorResponse, HttpStatusCode } from "@angular/common/http";
import { errorSimpleTemplate, errorTemplate } from "@hook/pretty-sweetalert";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { ConfirmCode } from "./confirm-code/confirm-code";
import { RecoveryService } from "../recovery-service";
import {  ReactiveFormsModule } from "@angular/forms";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { InputText } from "primeng/inputtext";
import { DatePipe } from "@angular/common";
import { Button } from "primeng/button";
import { Dialog } from "primeng/dialog";

@Component({
  selector: "recovery-modalConfirmEmail",
  templateUrl: "./modal-confirm-email.html",
  imports: [
    ReactiveFormsModule,
    SwalComponent,
    ConfirmCode,
    InputText,
    IconField,
    InputIcon,
    DatePipe,
    Button,
    Dialog,
  ]
})
export class ModalConfirmEmail {
  public readonly open = model.required<boolean>();

  protected readonly swal = viewChild.required<SwalComponent>("mySwalConfirmEmail");
  protected readonly recoveryService = inject(RecoveryService);
  protected readonly open_code_confirm = signal(false);
  protected readonly fecha_bloqueo = signal("");

  protected readonly form = this.recoveryService.createFormEmailConfirm();

  protected is_invalid(...error:string[]) {
    const control = this.form.controls.email;
    return control.invalid && control.touched && error.some(it => control.hasError(it));
  }

  protected fn_expired(expired:boolean) {
    if (expired) {
      this.form.disable();
    } else {
      this.form.enable();
    }
  }

  protected fn_send() {
    const swal = this.swal();
    let hasErrors = false;

    this.form.controls.email.updateValueAndValidity();

    for (const name in this.form.controls) {
      const control = this.form.get(name);

      if (control && control.invalid) {
        control.markAsTouched();
        hasErrors = true;
      }
    }

    if (hasErrors) {
      return;
    }

    const data = {
      'email': this.form.controls.email.value.trim()
    };

    this.recoveryService.fetch_get_confirm_email(data).subscribe({
      complete: () => {
        this.recoveryService.email.set(
          this.form.controls.email.value.trim()
        );

        this.form.controls.email.disable();
        this.open_code_confirm.set(true);
      },
      error: (httpError:HttpErrorResponse) => {
        if (httpError.status == HttpStatusCode.Unauthorized) {
          this.form.controls.email.setErrors({ blocked_account: true });
          this.fecha_bloqueo.set(
            httpError.error.cause.lockDateUntil
          );

          return;
        }

        if (httpError.error.error == "EMAIL_NOT_VALID") {
          swal.update(errorSimpleTemplate(`
            <div class="flex flex-col items-center text-gray-700">
              <h2 class="text-lg font-semibold mb-2">Correo no válido</h2>
              <p class="text-sm text-gray-500 mb-4">
                Verifica que el correo ingresado sea correcto y cumpla con el formato <strong>usuario@dominio.com.co</strong>.
              </p>
            </div>
          `));
          swal.fire();
          return;
        }

        swal.update(errorTemplate(httpError.error));
        swal.fire();
      }
    })
  }
}
