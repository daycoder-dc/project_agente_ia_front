import { RouterOutlet } from "@angular/router";
import { Component } from "@angular/core";
import { TopBar } from "./topbar/topbar";
import { MenuCustom } from "./menu/menu";

@Component({
  selector: "app-home",
  templateUrl: "./home.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }
  `,
  imports: [
    RouterOutlet,
    MenuCustom,
    TopBar,
  ]
})
export class Home { }
