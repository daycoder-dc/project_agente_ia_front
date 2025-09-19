import { ChangePassValidators } from "./change-pass/change-pass.validators";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { BlockUIService } from "@service/blockui-service";
import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class LoginService {
  private readonly blockUI = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  public createFormLogin() {
    return new FormGroup<FormLogin>({
      username: new FormControl("", {
        nonNullable: true, validators: [
          Validators.required
        ]
      }),
      password: new FormControl("", {
        nonNullable: true, validators: [
          Validators.required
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

  public fetch_post_auth(data:Record<string, string>) {
    return new Observable<object>((subs) => {
      this.blockUI.show();
      this.http.post("v1/auth/log-in", data).subscribe({
        next: (res) => {
          subs.next(res);
          this.blockUI.hide();
        },
        complete: () => {
          subs.complete();
          this.blockUI.hide();
        },
        error: (httpError) => {
          subs.error(httpError);
          this.blockUI.hide();
        }
      })
    });
  }

  public fetch_put_auth(data: Record<string, string>) {
    return new Observable<object>(subs => {
      this.blockUI.show();
      this.http.put("v1/auth/update", data).subscribe({
        next: (res) => {
          subs.next(res);
          this.blockUI.hide();
        },
        complete: () => {
          subs.complete();
          this.blockUI.hide();
        },
        error: (httpError) => {
          subs.error(httpError);
          this.blockUI.hide();
        }
      })
    });
  }
}

export interface FormLogin {
  username: FormControl<string>;
  password: FormControl<string>;
}

export interface FormChangePass {
  new_password: FormControl<string>;
  confirm_password: FormControl<string>;
}
