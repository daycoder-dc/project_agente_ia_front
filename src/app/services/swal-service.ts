import { Injectable, signal } from "@angular/core";
import { SweetAlertOptions, SweetAlertUpdatableParameters } from "sweetalert2";

@Injectable({ providedIn: "root" })
export class SwalService {
  private swalOptions: Record<string, any> | null = null;
  private readonly swalAlert = signal(false);

  public get status() {
    return this.swalAlert();
  }

  public get options() {
    return this.swalOptions;
  }

  public show(options?: Pick<SweetAlertOptions, SweetAlertUpdatableParameters>) {
    if (options) {
      this.swalOptions = options
    }

    this.swalAlert.set(true);
  }

  public hide() {
    this.swalAlert.set(false);
  }
}
