import { DatePipe, NgClass } from "@angular/common";
import { Component, input } from "@angular/core";

@Component({
  selector: "bandeja-itemCheck",
  templateUrl: "./item-check.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
    }
  `,
  imports: [
    NgClass,
    DatePipe,
  ]
})
export class BandejaItemCheck {
  public readonly description = input.required<string | null>();
  public readonly date = input<string | null>();
  public readonly checked = input.required<boolean>();
}
