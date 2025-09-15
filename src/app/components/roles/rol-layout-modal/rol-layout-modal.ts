import { Component, input, model, output, signal } from "@angular/core";
import { RolLayoutMenu } from "./rol-layout-menu/rol-layout-menu";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { InputText } from "primeng/inputtext";
import { FormRol } from "../roles-service";
import { Button } from "primeng/button";
import { Dialog } from "primeng/dialog";

@Component({
  selector: "rol-layoutModal",
  templateUrl: "./rol-layout-modal.html",
  styles: `
    :host {
      display: flex;
    }
  `,
  imports: [
    ReactiveFormsModule,
    RolLayoutMenu,
    InputText,
    Button,
    Dialog,
  ]
})
export class RolLayoutModal {
  public readonly formRol = input.required<FormGroup<FormRol>>();
  public readonly modo = input.required<"CREATE" | "VIEW" | "EDIT">();
  public readonly open = model.required<boolean>();
  public readonly title = input.required<string>();

  public readonly onCancel = output<void>();
  public readonly onSave = output<void>();

  protected readonly habilitar_guardar = signal(false);

  protected get form() {
    return this.formRol();
  }

  protected get getModo() {
    return this.modo();
  }

  protected fn_edit() {
    this.form.enable();
    this.habilitar_guardar.set(true);
  }

  protected fn_save() {
    this.onSave.emit();
  }

  protected fn_cancel() {
    this.onCancel.emit();
  }

  protected fn_is_invalid(name:string, ...errors: string[]) {
    const control = this.form.get(name);
    return control && control.invalid && control.touched && errors.some(e => control.hasError(e));
  }
}

