import { NgClass } from "@angular/common";
import { Component, input, output } from "@angular/core";

@Component({
  selector: "bandeja-buttonTap",
  templateUrl: "./button-tap.html",
  imports: [
    NgClass
  ]
})
export class BandejaButtonTap {
  public readonly status = input.required<boolean>();
  public readonly onClick = output<void>();
  public readonly icon = input.required<string>();

  protected fn_onClick() {
    this.onClick.emit();
  }
}
