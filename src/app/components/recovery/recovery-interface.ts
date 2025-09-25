import { FormControl } from "@angular/forms";

export interface FormEmailConfirm {
  email: FormControl<string>
};

export interface FormCodeConfirm {
  codigo: FormControl<string>
}
