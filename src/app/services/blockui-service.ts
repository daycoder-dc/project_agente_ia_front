import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class BlockUIService {
  private readonly blockUI = signal(false);
  private readonly count = signal(0);

  public get status() {
    return this.blockUI();
  }

  public show() {
    this.count.update(value => value + 1);
    this.blockUI.set(true);
  }

  public hide() {
    this.count.update(value => value - 1);

    if (this.count() < 1) {
      this.blockUI.set(false);
    }
  }
}
