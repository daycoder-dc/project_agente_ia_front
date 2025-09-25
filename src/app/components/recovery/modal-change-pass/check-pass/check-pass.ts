import { Component, input } from "@angular/core";

@Component({
  selector: "recovery-checkPass",
  templateUrl: "./check-pass.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      overflow: auto;
    }
  `
})
export class CheckPass {
  public readonly status = input.required<boolean>();
}
