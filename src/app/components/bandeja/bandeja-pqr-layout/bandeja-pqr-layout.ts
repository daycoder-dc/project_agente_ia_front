import { BandejaButtonTap } from "./bandeja-pqr-components/button-tap/button-tap";
import { BandejaItemCheck } from "./bandeja-pqr-components/item-check/item-check";
import { BandejaService, IPqrForm } from "../bandeja-service";
import { Component, inject, input } from "@angular/core";
import { StepperModule } from "primeng/stepper";
import { FormGroup } from "@angular/forms";
import { Tooltip } from "primeng/tooltip";
import { Button } from "primeng/button";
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
    Tooltip,
    Button,
    Panel
  ]
})
export class BandejaPqrLayout {
  public readonly pqrForm = input.required<FormGroup<IPqrForm>>();
  protected readonly bandejaService = inject(BandejaService);
  protected activateStep = 1;
}
