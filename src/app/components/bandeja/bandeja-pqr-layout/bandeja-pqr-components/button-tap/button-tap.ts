import { Component, input, output } from "@angular/core";
import { NgClass } from "@angular/common";
import { Tooltip } from "primeng/tooltip";

@Component({
  selector: "bandeja-buttonTap",
  templateUrl: "./button-tap.html",
  imports: [
    Tooltip,
    NgClass,
  ]
})
export class BandejaButtonTap {
  public readonly status = input.required<boolean>();
  public readonly onClick = output<void>();
  public readonly tooltip = input.required<string>();
  public readonly icon = input.required<string>();

  protected fn_onClick() {
    this.onClick.emit();
  }
}
