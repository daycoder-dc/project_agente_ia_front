import { ProgressSpinner } from "primeng/progressspinner";
import { Component, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { BlockUI } from "primeng/blockui";
import { Router } from "@angular/router";
import { Button } from "primeng/button";
import { timer } from "rxjs";

@Component({
  selector: "app-home",
  templateUrl: "./home.html",
  styles: `
    :host {
      display: flex;
      flex-grow: 1;
    }
  `,
  imports: [
    ProgressSpinner,
    BlockUI,
    Button,
  ]
})
export class Home {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  protected readonly blockUI = signal(false);

  protected logout_click() {
    this.blockUI.set(true);

    const res = this.http.get("v1/usuarios/auth/log-out");

    res.subscribe(() => {
      timer(1000).subscribe(() => {
        this.blockUI.set(false);
        this.router.navigate(["/"])
      });
    });
  }
}
