import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, inject, viewChild } from "@angular/core";
import { BlockUIService } from "@service/blockui-service";
import { NgOptimizedImage } from "@angular/common";
import { HttpClient } from "@angular/common/http";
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
      flex-direction: column;
      flex-grow: 1;
      overflow: auto;
    }
  `,
  imports: [
    ReactiveFormsModule,
    NgOptimizedImage,
    SwalComponent,
    InputText,
    Password,
    Button,
  ]
})
export class Login {
  private readonly swal = viewChild.required<SwalComponent>("mySwal");

  private readonly blockUI = inject(BlockUIService);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  protected readonly loginForm = new FormGroup({
    username: new FormControl<string>("", {
      nonNullable: true, validators: [
        Validators.required
      ]
    }),
    password: new FormControl<string>("", {
      nonNullable: true, validators: [
        Validators.required
      ]
    })
  });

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
      console.error("campos requeridos");
      return;
    }

    this.blockUI.show()
    const obs = this.http.post("v1/auth/log-in", {
      username: form.controls.username.value,
      password: form.controls.password.value
    });

    obs.subscribe({
      next: () => {
        this.blockUI.hide();
        this.router.navigate(['/home']);
      },
      error: (error) => {
        console.error(error);

        this.blockUI.hide();

        swal.update({
          icon: "error",
          showCancelButton: false,
          confirmButtonText: "OK",
          html: `
            <div>
              <p class="text-sm"><strong>Usuario</strong> o <Strong>contraseña</Strong> incorrectos.</p>
              <p class="text-xs">Verifica e inténtalo nuevamente.</p>
            </div>
          `
        });

        swal.fire();
      },
    });
  }

  protected isInvalid(controlName: string) {
    const control = this.loginForm.get(controlName);

    if (control) {
      return control.hasError("required") && control.touched;
    }

    return true;
  }
}
