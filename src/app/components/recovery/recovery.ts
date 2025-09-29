import { ModalConfirmEmail } from "./modal-confirm-email/modal-confirm-email";
import { ModalChangePass } from "./modal-change-pass/modal-change-pass";
import { RecoveryService } from "./recovery-service";
import { Component, inject } from "@angular/core";

@Component({
  selector: "recovery",
  templateUrl: "./recovery.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100vw;
      height: 100vh;
      overflow: hidden;
    }
  `,
  imports: [
    ModalConfirmEmail,
    ModalChangePass,
  ]
})
export class Recovery {
  protected readonly recoveryService = inject(RecoveryService);

  protected ngOnInit() {
    this.recoveryService.open_modal_confirm_email.set(true);
    this.recoveryService.open_modal_change_pass.set(false);
  }
}
