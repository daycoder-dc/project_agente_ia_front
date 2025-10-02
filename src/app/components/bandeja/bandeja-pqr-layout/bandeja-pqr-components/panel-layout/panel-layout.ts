import { Component, ContentChild, input, TemplateRef } from "@angular/core";
import { NgTemplateOutlet } from "@angular/common";

@Component({
  selector: "bandeja-panelLayout",
  templateUrl: "./panel-layout.html",
  styles: `
    :host {
      display: flex;
    }
  `,
  imports: [
    NgTemplateOutlet
  ]
})
export class BandejaPanelLayout {
  public readonly header = input<string>();

  @ContentChild("header")
  protected readonly headerTemplate?: TemplateRef<any>;
  @ContentChild("content")
  protected readonly contentTemplate?: TemplateRef<any>;
}
