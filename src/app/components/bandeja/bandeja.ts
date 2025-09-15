import { Component } from "@angular/core";

@Component({
  selector: "app-bandeja",
  template: `
    <p>Componente bandeja</p>
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      flex-grow: 1;
      overflow: auto;
    }
  `
})
export class Bandeja {}
