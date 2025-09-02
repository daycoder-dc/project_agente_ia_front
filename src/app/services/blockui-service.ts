import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class BlockUIService {
  private readonly blockUI = signal(false);

  public get status() {
    return this.blockUI();
  }

  public show() {
    this.blockUI.set(true);
  }

  public hide() {
    this.blockUI.set(false);
  }
}
