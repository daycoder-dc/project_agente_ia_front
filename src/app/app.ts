import { ProgressSpinner } from "primeng/progressspinner";
import { BlockUIService } from "@service/blockui-service";
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BlockUI } from "primeng/blockui";

@Component({
  selector: 'app-root',
  templateUrl: "./app.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
      overflow: auto;
    }
  `,
  imports: [
    ProgressSpinner,
    RouterOutlet,
    BlockUI,
  ],
})
export class App {
  private readonly blockUIService = inject(BlockUIService);

  protected get blockUI() {
    return this.blockUIService.status;
  }
}
