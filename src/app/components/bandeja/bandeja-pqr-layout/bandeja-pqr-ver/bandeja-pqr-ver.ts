import { BandejaService } from "@component/bandeja/bandeja-service";
import { Component, inject, input } from "@angular/core";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";

@Component({
  selector: "bandeja-pqrVer",
  templateUrl: "./bandeja-pqr-ver.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100%
    }
  `,
  imports: [
    BandejaPqrLayout,
  ]
})
export class BandejaPprVer {
  public readonly id = input.required<number>();
  protected readonly bandejaService = inject(BandejaService);

  protected ngOnInit() {
    const id = this.id();
  }
}
