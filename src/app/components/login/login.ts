import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ProgressSpinner } from "primeng/progressspinner";
import { Component, inject, signal } from "@angular/core";
import { NgOptimizedImage } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { FloatLabel } from "primeng/floatlabel";
import { InputText } from "primeng/inputtext";
import { Password } from "primeng/password";
import { BlockUI } from "primeng/blockui";
import { Router } from "@angular/router";
import { Button } from "primeng/button";

@Component({
  selector: "app-login",
  templateUrl: "./login.html",
  styles: `
    :host {
      display: flex;
      flex-grow: 1;
      flex-direction: column;
    }
  `,
  imports: [
    ReactiveFormsModule,
    ProgressSpinner,
    FloatLabel,
    NgOptimizedImage,
    InputText,
    Password,
    BlockUI,
    Button,
],
})
export class Login {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  protected readonly blockUI = signal(false);

  protected readonly loginForm = new FormGroup({
    username: new FormControl<string>("", { nonNullable: true, validators: [
      Validators.required
    ] }),
    password: new FormControl<string>("", { nonNullable: true, validators: [
      Validators.required
    ] })
  });

  protected auth_click() {
    this.blockUI.set(true);

    const obs = this.http.post("v1/usuarios/auth", {
      correo: this.loginForm.controls.username.value,
      password: this.loginForm.controls.password.value
    });

    obs.subscribe({
      next: () => {
        this.blockUI.set(false);
        this.router.navigate(['/home']);
      },
      error: (_) => {
        this.blockUI.set(false);
      },
    })
  }
}
