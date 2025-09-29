import { BandejaButtonTap } from "./bandeja-pqr-components/button-tap/button-tap";
import { BandejaItemCheck } from "./bandeja-pqr-components/item-check/item-check";
import { BandejaService } from "../bandeja-service";
import { Component, inject } from "@angular/core";
import { StepperModule } from "primeng/stepper";
import { Panel } from "primeng/panel";

@Component({
  selector: "bandeja-pqrLayout",
  templateUrl: "./bandeja-pqr-layout.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex: 1;
    }
  `,
  imports: [
    BandejaButtonTap,
    BandejaItemCheck,
    StepperModule,
    Panel
  ]
})
export class BandejaPqrLayout {
  protected readonly bandejaService = inject(BandejaService);
  protected activateStep = 1;
}
