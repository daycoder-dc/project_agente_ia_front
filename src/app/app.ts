import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { Component, effect, inject, viewChild } from '@angular/core';
import { ProgressSpinner } from "primeng/progressspinner";
import { BlockUIService } from "@service/blockui-service";
import { SwalService } from "@service/swal-service";
import { RouterOutlet } from '@angular/router';
import { BlockUI } from "primeng/blockui";

@Component({
  selector: 'app-root',
  templateUrl: "./app.html",
  imports: [
    ProgressSpinner,
    SwalComponent,
    RouterOutlet,
    BlockUI,
  ],
})
export class App {
  private readonly swalAlert = viewChild.required<SwalComponent>("mySwal");
  private readonly blockUIService = inject(BlockUIService);
  private readonly swalService = inject(SwalService);

  constructor() {
    effect(async () => {
      if (this.swalService.status) {
        const alert = this.swalAlert();
        const options = this.swalService.options;

        if (options)  {
          await alert.update(options)
        }

        alert.fire();
      }
    });
  }

  protected get blockUI() {
    return this.blockUIService.status;
  }

  protected swalClosed() {
    this.swalService.hide();
  }
}
