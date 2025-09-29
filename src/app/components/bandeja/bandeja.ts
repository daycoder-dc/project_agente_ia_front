import { BandejaService } from "./bandeja-service";
import { Component, inject } from "@angular/core";
import { DatePicker } from "primeng/datepicker";
import { InputText } from "primeng/inputtext";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { TableModule } from "primeng/table";
import { Tooltip } from "primeng/tooltip";
import { Router } from "@angular/router";
import { Button } from "primeng/button";

@Component({
  selector: "app-bandeja",
  templateUrl: "./bandeja.html",
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
    }
  `,
  imports: [
    TableModule,
    DatePicker,
    InputText,
    IconField,
    InputIcon,
    Tooltip,
    Button,
  ]
})
export class Bandeja {
  protected readonly bandejaService = inject(BandejaService);
  private readonly router = inject(Router);

  protected get dataset() {
    return [];
  }

  protected fn_ver(id: number) {
    this.router.navigate(["/home/bandeja-ver/", id]);
  }

  protected fn_editar(id: number) {
    this.router.navigate(["/home/bandeja-editar/", id]);
  }
}
