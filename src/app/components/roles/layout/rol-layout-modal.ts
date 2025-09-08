import { Component, inject, input, model, output } from "@angular/core";
import { RolLayoutMenu } from "./rol-layout-menu/rol-layout-menu";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { RolLayoutService } from "./rol-layout-service";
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
  private readonly rolLayoutService = inject(RolLayoutService);

  public readonly open = model.required<boolean>();
  public readonly title = input.required<string>();
  public readonly onCancel = output<void>();
  public readonly onSave = output<void>();

  protected get form() {
    return this.rolLayoutService.formRol;
  }

  protected ngOnInit() {
    this.rolLayoutService.cargar_menu();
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

