import { AbstractControl, FormGroup, ValidationErrors, ValidatorFn } from "@angular/forms";

export class ChangePassValidators {
  static minLength(min:number): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const val = control.value?.length;
      return val < min ? { minlength: true } : null;
    }
  }

  static maxLength(max: number): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const val = control.value?.length;
      return val > max || val < 1 ? { maxlength: true } : null;
    }
  }

  static hasUppers(): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const val = control.value;
      return !/[A-ZÑ]+/g.test(val) ? { uppers: true } : null;
    }
  }

  static hasLowers(): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const val = control.value;
      return !/[a-zñ]+/g.test(val) ? { lowers: true } : null;
    }
  }

  static allowedSimbols(): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const val = control.value;
      return !/[$@!%\*?&]+/g.test(val) ? { simbols: true } : null;
    }
  }

  static hasNumbers(): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const val = control.value;
      return !/[0-9]+/g.test(val) ? { numbers: true } : null;
    }
  }

  static hasWhitespace(): ValidatorFn {
    return (control: AbstractControl<string>): ValidationErrors | null => {
      const val = control.value;
      return val == "" || /\s+/g.test(val) ? { whitespaces: true } : null;
    }
  }

  static matchPasswords(passField:string, confirmPassField: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const password = control.get(passField)?.value;
      const confirmPassword = control.get(confirmPassField)?.value;

      if (password !== confirmPassword) {
        control.get(confirmPassField)?.setErrors({ nomatching: true })
        return { nomatching: true };
      }

      return null;
    }
  }
}
