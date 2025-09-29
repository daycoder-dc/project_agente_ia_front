import { BandejaService } from "@component/bandeja/bandeja-service";
import { Component, inject, input } from "@angular/core";
import { BandejaPqrLayout } from "../bandeja-pqr-layout";

@Component({
  selector: "bandeja-pqrEditar",
  templateUrl: "./bandeja-pqr-editar.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
    }
  `,
  imports: [
    BandejaPqrLayout,
  ]
})
export class BandejaPqrEditar {
  public readonly id = input.required<number>();
  protected readonly bandejaService = inject(BandejaService);
}
