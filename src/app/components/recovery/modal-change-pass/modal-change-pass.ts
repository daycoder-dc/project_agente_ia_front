import { Component, inject, model, viewChild } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { RecoveryService } from "../recovery-service";
import { ReactiveFormsModule } from "@angular/forms";
import { CheckPass } from "./check-pass/check-pass";
import { Password } from "primeng/password";
import { Button } from "primeng/button";
import { Dialog } from "primeng/dialog";
import { Router } from "@angular/router";
import { errorSimpleTemplate, errorTemplate } from "@hook/pretty-sweetalert";
import { HttpErrorResponse, HttpStatusCode } from "@angular/common/http";

@Component({
  selector: "recovery-modalChangePass",
  templateUrl: "./modal-change-pass.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      overflow: auto;
    }
  `,
  imports: [
    ReactiveFormsModule,
    SwalComponent,
    CheckPass,
    Password,
    Button,
    Dialog
  ]
})
export class ModalChangePass {
  public readonly open = model.required<boolean>();

  protected readonly swal = viewChild.required<SwalComponent>("mySwalChangePass");
  protected readonly recoveryService = inject(RecoveryService);
  protected readonly router = inject(Router);
  protected readonly form = this.recoveryService.createFormChangePass();

  protected is_invalid(name: string, error: string) {
    const control = this.form.get(name);
    return control && control.invalid && control.touched && control.hasError(error);
  }

  protected password_errors(error: string) {
    const control = this.form.controls.new_password;
    return control.invalid && control.hasError(error)
  }

  protected fn_save() {
    const swal = this.swal();
    let hasErrors = false;

    for (const name in this.form.controls) {
      const control = this.form.get(name);

      if (control) {
        control.markAsTouched();
        if (control.hasError("required")) {
          hasErrors = true;
        }
      }
    }

    if (hasErrors || this.form.invalid) {
      return;
    }

    const data = {
      email: this.recoveryService.email(),
      password: this.form.controls.new_password.value,
    }

    this.recoveryService.fetch_put_pass(data).subscribe({
      complete: () => {
        this.router.navigate(["/"]);
        this.recoveryService.open_modal_change_pass.set(false);
      },
      error: (httpError:HttpErrorResponse) => {
        if (httpError.status == HttpStatusCode.BadRequest) {
          swal.update(errorSimpleTemplate("Ingrese una contraseña diferente a la anterior"));
          swal.fire();
          return;
        }

        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }
}
