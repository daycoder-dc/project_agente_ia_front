import { errorSimpleTemplate, warningTemplate } from "@hook/pretty-sweetalert";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, inject, viewChild } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { ChangePass } from "./change-pass/change-pass";
import { ReactiveFormsModule } from "@angular/forms";
import { NgOptimizedImage } from "@angular/common";
import { LoginService } from "./login-service";
import { InputText } from "primeng/inputtext";
import { Password } from "primeng/password";
import { Router } from "@angular/router";
import { Button } from "primeng/button";

@Component({
  selector: "app-login",
  templateUrl: "./login.html",
  styles: `
    :host {
      display: flex;
      flex-grow: 1;
    }
  `,
  imports: [
    ReactiveFormsModule,
    NgOptimizedImage,
    SwalComponent,
    ChangePass,
    InputText,
    Password,
    Button,
  ]
})
export class Login {
  protected readonly swal = viewChild.required<SwalComponent>("mySwalLogin");
  protected readonly loginService = inject(LoginService);
  protected readonly router = inject(Router);
  protected readonly loginForm =  this.loginService.createFormLogin();

  protected open_change_pass = false;

  protected auth_click() {
    const swal = this.swal();
    const form = this.loginForm;
    let hasError = false;

    for (const controlName in form.controls) {
      const control = form.get(controlName);

      if (control) {
        control.markAsTouched();
        if (control.hasError("required")) {
          hasError = true;
        }
      }
    }

    if (hasError) {
      return;
    }

    const data = {
      username: form.controls.username.value,
      password: form.controls.password.value
    };

    this.loginService.fetch_post_auth(data).subscribe({
      complete: () => {
        this.router.navigate(['/home']);
      },
      error: (httpException:HttpErrorResponse) => {
        if (httpException.error.error.message === "LOGIN_INCORRECT") {
          swal.update(errorSimpleTemplate(`
            <p><strong>Usuario</strong> o <Strong>contraseña</Strong> incorrectos.</p>
            <small>Verifica e inténtalo nuevamente.</small>
          `));
          swal.fire();
        }
        else if (httpException.status == 403) {
          if (httpException.error.error.message === "USER_INACTIVE") {
            swal.update(warningTemplate(`
              <p>Tu cuenta ha sido deshabilitada por el administrador.</p>
              <small>Si crees que se trata de un error,<br/> por favor <strong>contacta al soporte</strong>.</small>
            `));
            swal.fire();
          }
          else if (httpException.error.error.message === "PASSWORD_CHANGE_REQUIRED") {
            swal.update(warningTemplate(`
              <p>¡Es hora de actualizar tu contraseña!</p>
              <small>Por favor, cambia tu contraseña para mantener tu cuenta segura.</small>
            `));
            swal.fire().then(res => {
              if (res.isDismissed) {
                this.open_change_pass = true;
              }
            });
          }
        }
      }
    });
  }

  protected isInvalid(controlName: string) {
    const control = this.loginForm.get(controlName);
    return control && control.invalid && control.touched && control.hasError("required");
  }
}
