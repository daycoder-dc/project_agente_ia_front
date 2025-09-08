import { RolLayoutItems } from "./rol-layout-items/rol-layout-items";
import { FormArray, FormGroup } from "@angular/forms";
import { FormRolMenu } from "../rol-layout-service";
import { Component, input } from "@angular/core";

@Component({
  selector: "rol-layoutMenu",
  templateUrl: "./rol-layout-menu.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      margin: 1rem 0;
    }
  `,
  imports: [
    RolLayoutItems
  ]
})
export class RolLayoutMenu {
  public readonly formMenu = input.required<FormArray<FormGroup<FormRolMenu>>>();

  protected get form() {
    return this.formMenu();
  }
}
