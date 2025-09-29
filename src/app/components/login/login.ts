import { errorSimpleTemplate, warningTemplate } from "@hook/pretty-sweetalert";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, inject, viewChild } from "@angular/core";
import { HttpErrorResponse } from "@angular/common/http";
import { ChangePass } from "./change-pass/change-pass";
import { Router, RouterLink } from "@angular/router";
import { ReactiveFormsModule } from "@angular/forms";
import { NgOptimizedImage } from "@angular/common";
import { LoginService } from "./login-service";
import { InputText } from "primeng/inputtext";
import { Password } from "primeng/password";
import { Button } from "primeng/button";

@Component({
  selector: "app-login",
  templateUrl: "./login.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100vw;
      height: 100vh;
      overflow: hidden;
    }
  `,
  imports: [
    ReactiveFormsModule,
    NgOptimizedImage,
    SwalComponent,
    RouterLink,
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
            <div class="flex flex-col gap-2 justify-center">
              <p><strong>Usuario</strong> o <Strong>contraseña</Strong> incorrectos.</p>
              <small>Verifique e inténtalo nuevamente.</small>
            </div>
          `));
          swal.fire();
          return;
        }

        if (httpException.error.error.message === "USER_INACTIVE") {
          swal.update(warningTemplate(`
            <div class="flex flex-col gap-2 justify-center">
              <p>Su cuenta ha sido deshabilitada por el administrador.</p>
              <small>Si crees que se trata de un error,<br/> por favor <strong>contacta al soporte</strong>.</small>
            </div>
          `));
          swal.fire();
          return;
        }

        if (httpException.error.error.message == "BLOCKED_ACCOUNT") {
          swal.update(warningTemplate(`
            <div class="flex flex-col gap-2 justify-center">
              <p>Su cuenta está bloquea por superar el número de intentos permitidos.</p>
              <small>Si crees que se trata de un error,<br/> por favor <strong>contacta al soporte</strong>.</small>
            </div>
          `));
          swal.fire();
          return;
        }

        if (httpException.error.error.message === "PASSWORD_CHANGE_REQUIRED") {
          swal.update(warningTemplate(`
            <div class="flex flex-col gap-2 justify-center">
              <p>¡Es hora de actualizar su contraseña!</p>
              <small>Por favor, cambia tu contraseña para mantener tu cuenta segura.</small>
            </div>
          `));
          swal.fire().then(res => {
            if (res.isDismissed) {
              this.open_change_pass = true;
            }
          });
        }
      }
    });
  }

  protected isInvalid(controlName: string) {
    const control = this.loginForm.get(controlName);
    return control && control.invalid && control.touched && control.hasError("required");
  }
}
