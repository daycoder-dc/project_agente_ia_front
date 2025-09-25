import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export class ModalConfirmEmailValidators {
  static get email(): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      if (control.value.length > 0 && !/^[A-Za-z0-9._]+@[A-Za-z0-9.-]+\.com\.co$/g.test(control.value)) {
        return { email_invalid: true };
      }

      return null;
    }
  }
}
