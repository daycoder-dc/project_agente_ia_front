import { Component, inject, input, model, viewChild } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { FormLogin, LoginService } from "../login-service";
import { HttpErrorResponse } from "@angular/common/http";
import { errorTemplate } from "@hook/pretty-sweetalert";
import { Password } from "primeng/password";
import { Router } from "@angular/router";
import { Button } from "primeng/button";
import { Dialog } from "primeng/dialog";

@Component({
  selector: "login-changePass",
  templateUrl: "./change-pass.html",
  styles: `
    :host {
      display: flex;
    }
  `,
  imports: [
    ReactiveFormsModule,
    SwalComponent,
    Password,
    Dialog,
    Button,
  ]
})
export class ChangePass {
  public readonly open = model.required<boolean>();
  public readonly formLogin = input.required<FormGroup<FormLogin>>();

  protected readonly swal = viewChild.required<SwalComponent>("mySwalChangePass");
  protected readonly loginService = inject(LoginService);
  protected readonly router = inject(Router);
  protected readonly form = this.loginService.createFormChangePass();

  protected is_invalid(name: string, error: string) {
    const control = this.form.get(name);
    return control && control.invalid && control.touched && control.hasError(error);
  }

  protected password_errors(error: string) {
    const control = this.form.controls.new_password;
    return control.invalid && control.hasError(error)
  }

  protected fn_save() {
    const formLogin = this.formLogin();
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
      username: formLogin.controls.username.value,
      password: formLogin.controls.password.value,
      new_password: this.form.controls.new_password.value,
    }

    this.loginService.fetch_put_auth(data).subscribe({
      complete: () =>  {
        this.router.navigate(["/home"]);
      },
      error: (httpError:HttpErrorResponse) => {
        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }
}
