import { FormArray, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { FormRolMenu } from "@component/roles/roles-service";
import { Component, input } from "@angular/core";
import { Checkbox } from "primeng/checkbox";
import { NgClass } from "@angular/common";

@Component({
  selector: "rol-layoutItems",
  templateUrl: "./rol-layout-items.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
  `,
  imports: [
    ReactiveFormsModule,
    Checkbox,
    NgClass
  ]
})
export class RolLayoutItems {
  public readonly formMenu = input.required<FormArray<FormGroup<FormRolMenu>>>();
  public readonly nivel = input.required<number>();
  public readonly expand = input(true);

  protected getMenuClass: Record<string, boolean> = {};
  protected getItemClass: Record<string, boolean> = {};

  protected ngOnInit() {
    this.getItemClass = {
      'bg-neutral-100': this.getNivel == 1,
      'border': this.getNivel == 1,
      'border-neutral-300': this.getNivel == 1
    };
  }

  protected ngOnChanges() {
    this.getMenuClass = {
      'border': this.getNivel > 1 && this.getExpand,
      'border-neutral-300': this.getNivel > 1 && this.getExpand,
      'rounded-lg': this.getNivel > 1 && this.getExpand,
      'gap-2': this.getNivel == 1 && this.getExpand,
      'h-0': this.getExpand == false,
      'animate-fadein': this.getExpand == true
    };
  }

  public get getMenu() {
    return this.formMenu();
  }

  public get getNivel() {
    return this.nivel();
  }

  public get getExpand() {
    return this.expand();
  }

  public item_click(form: FormGroup<FormRolMenu>) {
    const expanded = form.controls.expanded.value;
    form.patchValue({ expanded: !expanded });
  }

  public checkbox_change(form: FormGroup<FormRolMenu>, context: "V"|"C"|"E"|"D") {
    const editar = form.controls.permisos.controls.p_editar.value;
    const crear = form.controls.permisos.controls.p_crear.value;
    const ver = form.controls.permisos.controls.p_ver.value;

    if (context == "C" || context == "E") {
      if (editar && crear) {
        form.controls.permisos.patchValue({
          visible: true,
          p_ver: true
        });
      }
    }

    if (context == "V") {
      if (ver == false) {
        form.controls.permisos.patchValue({
          p_editar: false,
          p_crear: false
        });
      }

      form.controls.permisos.patchValue({
        visible: ver
      });
    }
  }
}
