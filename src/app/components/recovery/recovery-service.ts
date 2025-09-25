import { ChangePassValidators } from "@component/login/change-pass/change-pass.validators";
import { FormCodeConfirm, FormEmailConfirm } from "./recovery-interface";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { ModalConfirmEmailValidators } from "./recovery-validators";
import { FormChangePass } from "@component/login/login-service";
import { inject, Injectable, signal } from "@angular/core";
import { BlockUIService } from "@service/blockui-service";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class RecoveryService {
  private readonly http = inject(HttpClient);
  private readonly block = inject(BlockUIService);

  public readonly open_modal_confirm_email = signal(false);
  public readonly open_modal_change_pass = signal(false);

  public readonly email = signal("");

  public fetch_get_confirm_email(data: any) {
    return new Observable(subs => {
      this.block.show()
      this.http.get("v1/auth/confirm-email", { params: data }).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete()
        },
        error: (httpError) => {
          this.block.hide();
          subs.error(httpError);
        }
      })
    });
  }

  public fetch_get_confirm_code(data: any) {
    return new Observable(subs => {
      this.block.show();
      this.http.get("v1/auth/confirm-code", { params: data }).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (httpError) => {
          this.block.hide();
          subs.error(httpError);
        }
      })
    })
  }

  public fetch_put_pass(data:any) {
    return new Observable(subs => {
      this.block.show();
      this.http.put("v1/auth/recovery-pass", data).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (httpError) => {
          this.block.hide();
          subs.error(httpError);
        }
      })
    })
  }

  public createFormEmailConfirm() {
    return new FormGroup<FormEmailConfirm>({
      email: new FormControl("", {
        nonNullable: true, validators: [
          Validators.required,
          ModalConfirmEmailValidators.email
        ]
      })
    });
  }

  public createFormCodeConfirm() {
    return new FormGroup<FormCodeConfirm>({
      codigo: new FormControl<string>("", {
        nonNullable: true, validators: [
          Validators.required,
          Validators.minLength(4)
        ]
      })
    });
  }

  public createFormChangePass() {
    return new FormGroup<FormChangePass>({
      new_password: new FormControl("", {
        nonNullable: true,
        validators: [
          Validators.required,
          ChangePassValidators.minLength(8),
          ChangePassValidators.maxLength(15),
          ChangePassValidators.hasUppers(),
          ChangePassValidators.hasLowers(),
          ChangePassValidators.allowedSimbols(),
          ChangePassValidators.hasNumbers(),
          ChangePassValidators.hasWhitespace(),
        ]
      }),
      confirm_password: new FormControl("", {
        nonNullable: true,
        validators: [
          Validators.required
        ]
      })
    }, {
      validators: [
        ChangePassValidators.matchPasswords("new_password", "confirm_password")
      ]
    });
  }
}
