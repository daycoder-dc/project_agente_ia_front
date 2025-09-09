import { Component, inject, input, model, output, signal } from "@angular/core";
import { RolLayoutMenu } from "./rol-layout-menu/rol-layout-menu";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { RolService } from "../roles-service";
import { InputText } from "primeng/inputtext";
import { Button } from "primeng/button";
import { Dialog } from "primeng/dialog";

@Component({
  selector: "rol-layuoutModal",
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
  private readonly rolService = inject(RolService);

  public readonly modo = input.required<"CREAR" | "VER" | "EDITAR">();
  public readonly open = model.required<boolean>();
  public readonly title = input.required<string>();
  public readonly onCancel = output<void>();
  public readonly onSave = output<void>();
  public readonly editable = signal(false);

  protected get form() {
    const form = this.rolService.formulario();

    return form!;
  }

  protected get editar_modo() {
    const modo = this.modo();
    return modo == "EDITAR";
  }

  protected get crear_modo() {
    const modo = this.modo();
    return modo == "CREAR";
  }

  protected get ver_modo() {
    const modo = this.modo();
    return modo == "VER";
  }

  protected editar_click() {
    const form = this.rolService.formulario();

    if (form) {
      form.enable();
      this.editable.set(true);
    }
  }

  protected guardar_click() {
    this.onSave.emit();
  }

  protected cancelar_click() {
    this.onCancel.emit();
  }

  protected isInvalid(name:string, form:FormGroup) {
    const control = form.get(name);

    if (control) {
      return control.hasError("required") && control.touched
    }

    return false;
  }
}

