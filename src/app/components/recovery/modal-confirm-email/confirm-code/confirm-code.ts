import { errorSimpleTemplate, errorTemplate } from "@hook/pretty-sweetalert";
import { HttpErrorResponse, HttpStatusCode } from "@angular/common/http";
import { RecoveryService } from "@component/recovery/recovery-service";
import { Component, inject, input, output, signal } from "@angular/core";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { ReactiveFormsModule } from "@angular/forms";
import { InputOtp } from "primeng/inputotp";
import { DatePipe } from "@angular/common";
import { Button } from "primeng/button";
import { interval } from "rxjs";

@Component({
  selector: "recovery-confirmCode",
  templateUrl: "./confirm-code.html",
  styles: `
    :host {
      display: flex;
      flex-grow: 1;
      overflow: auto;
    }
  `,
  imports: [
    ReactiveFormsModule,
    InputOtp,
    DatePipe,
    Button,
  ]
})
export class ConfirmCode {
  public readonly swal = input.required<SwalComponent>();
  public readonly expired = output<boolean>();

  protected readonly recoveryService = inject(RecoveryService);
  protected readonly time_string = signal("14:59 minutos");
  protected readonly open_reenviar_code = signal(false);
  protected readonly intentos = signal(3);
  protected readonly fecha_bloqueo = signal("");
  protected readonly detener_reloj = signal(false);

  protected readonly form = this.recoveryService.createFormCodeConfirm();

  protected is_invalid(...errors: string[]) {
    const control = this.form.controls.codigo;
    return control.invalid && control.touched && errors.some(it => control.hasError(it))
  }

  protected ngOnInit() {
    this.reloj();
  }

  protected reloj() {
    const EXPIRACION = 15 * 60 * 1000;
    const SECONDS = 1000;
    const start = Date.now();

    const obs = interval(SECONDS).subscribe({
      next: () => {
        const end = Date.now();
        const elapsed = end - start;
        const time = EXPIRACION - elapsed;

        if (this.detener_reloj()) {
          obs.unsubscribe();
        }

        if (time < 1) {
          this.open_reenviar_code.set(true);
          obs.unsubscribe();
          this.expired.emit(true);
        }

        const total_seconds = Math.floor(time / 1000);
        const minutes = Math.floor(total_seconds / 60);
        const seconds = total_seconds % 60;

        const minutesToString = String(minutes).padStart(2, '0');
        const secondsToString = String(seconds).padStart(2, '0');
        const time_name = total_seconds >= 120 ? 'minutos' :
          total_seconds >= 60 ? 'minuto' :
            total_seconds >= 2 ? 'segundos' :
              'segundo';

        this.time_string.set(`${minutesToString}:${secondsToString} ${time_name}`);
      }
    });
  }

  protected fn_reenviar_codigo() {
    const swal = this.swal();

    const data = {
      'email': this.recoveryService.email()
    };

    this.recoveryService.fetch_get_confirm_email(data).subscribe({
      complete: () => {
        this.expired.emit(false);
        this.time_string.set("14:59 minutos");
        this.open_reenviar_code.set(false);
        this.reloj();
      },
      error: (httpError: HttpErrorResponse) => {
        swal.update(errorSimpleTemplate(httpError.error.error))
        swal.fire();
      }
    });
  }

  protected fn_confirmar_codigo() {
    const swal = this.swal();

    this.form.controls.codigo.updateValueAndValidity();

    if (this.form.controls.codigo.invalid) {
      this.form.controls.codigo.markAsTouched();
      return;
    }

    const data = {
      'email': this.recoveryService.email(),
      'code': this.form.controls.codigo.value.trim()
    };

    this.recoveryService.fetch_get_confirm_code(data).subscribe({
      complete: () => {
        this.recoveryService.open_modal_confirm_email.set(false);
        this.recoveryService.open_modal_change_pass.set(true);
      },
      error: (httpError:HttpErrorResponse) => {
        if (httpError.status == HttpStatusCode.BadRequest) {
          this.form.controls.codigo.setErrors({ badCode: true });
          this.form.controls.codigo.markAsTouched();

          if (httpError.error.cause.intents == 3) {
            this.form.disable();
            this.detener_reloj.set(true);
          }

          this.intentos.set(3 - httpError.error.cause.intents);
          this.fecha_bloqueo.set(httpError.error.cause.lockDateUntil);
          return;
        }

        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }
}
