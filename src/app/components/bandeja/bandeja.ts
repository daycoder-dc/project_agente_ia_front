import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Component, inject, signal, viewChild } from "@angular/core";
import { BandejaService, IBandejaDto } from "./bandeja-service";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { HttpErrorResponse } from "@angular/common/http";
import { errorTemplate } from "@hook/pretty-sweetalert";
import apiConfig from "@config/env/api.config.json";
import { Table, TableModule } from "primeng/table";
import { DatePicker } from "primeng/datepicker";
import { InputText } from "primeng/inputtext";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { FilterService } from "primeng/api";
import { DatePipe } from "@angular/common";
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
    ReactiveFormsModule,
    SwalComponent,
    TableModule,
    DatePicker,
    InputText,
    IconField,
    InputIcon,
    DatePipe,
    Tooltip,
    Button,
  ]
})
export class Bandeja {
  private readonly swal = viewChild.required<SwalComponent>("mySwalBandeja");
  private readonly filterService = inject(FilterService);
  private readonly router = inject(Router);

  protected readonly bandejaService = inject(BandejaService);

  protected readonly formDateFilter = new FormGroup({
    fecha_inicial: new FormControl<string>("", { validators: [Validators.required]}),
    fecha_final: new FormControl<string>({ value: "", disabled: true })
  });

  protected ngOnInit() {
    const swal = this.swal();

    this.filterService.register("range_date", (value: string, filter: { fecha_inicial?:string, fecha_final?:string }) => {
      if (!filter?.fecha_inicial) {
        return true;
      }

      if (!value) {
        return false;
      }

      const fecha_campo = new Date(value);
      const fecha_inicial = new Date(filter.fecha_inicial);

      if (!filter?.fecha_final) {
        return fecha_campo >= fecha_inicial
      }
      else {
        const fecha_final = new Date(filter.fecha_final);
        return fecha_campo >= fecha_inicial && fecha_campo <= fecha_final
      }
    });

    this.bandejaService.fetch_get_bandeja.subscribe({
      error: (httpError: HttpErrorResponse) => {
        swal.update(errorTemplate(httpError));
        swal.fire();
      }
    });
  }

  protected fn_filtro_buscar(dt: Table<IBandejaDto>, event: Event) {
    const input = event.target as HTMLInputElement;
    dt.filterGlobal(input.value, 'contains')
  }

  protected fn_filtro_fecha_inicial(dt: Table<IBandejaDto>) {
    const fecha_inicial = this.formDateFilter.controls.fecha_inicial.value;

    if (this.formDateFilter.controls.fecha_inicial.valid) {
      this.formDateFilter.controls.fecha_final.enable();
    }

    if (this.formDateFilter.controls.fecha_inicial.invalid) {
      this.formDateFilter.controls.fecha_final.reset();
      this.formDateFilter.controls.fecha_final.disable();
    }

    dt.filter({fecha_inicial}, "fecha_radicacion", "range_date");
  }

  protected fn_filtro_fecha_final(dt: Table<IBandejaDto>) {
    const fecha_inicial = this.formDateFilter.controls.fecha_inicial.value;
    const fecha_final = this.formDateFilter.controls.fecha_final.value;

    dt.filter({fecha_inicial, fecha_final}, "fecha_radicacion", "range_date");
  }

  protected fn_ver(dto:IBandejaDto) {
    const client = {
      id: dto.id,
      table: dto.tabla,
      nombre_reclamante: dto.nombre_reclamante || "No aporta",
      nic: dto.nic || "No aporta",
      direccion_fisica: dto.direccion_fisica ||"No aporta",
      correo: dto.correo || "No aporta"
    }

    const json = JSON.stringify(client);
    const encode =  encodeURIComponent(btoa(unescape(json)))

    this.router.navigate(["/home/bandeja-ver/"], {
      queryParams: {  client: encode }
    });
  }

  protected fn_editar(dto:IBandejaDto) {
    const client = {
      id: dto.id,
      table: dto.tabla,
      nombre_reclamante: dto.nombre_reclamante || "No aporta",
      nic: dto.nic || "No aporta",
      direccion_fisica: dto.direccion_fisica || "No aporta",
      correo: dto.correo || "No aporta"
    };

    const json = JSON.stringify(client);
    const encode = encodeURIComponent(btoa(unescape(json)));

    this.router.navigate(["/home/bandeja-editar/"], {
      queryParams: { client: encode }
    });
  }

  protected fn_descargar(dto:IBandejaDto) {
    console.log(dto);
  }

  protected get get_fecha_inicial() {
    const fecha_inicial = this.formDateFilter.controls.fecha_inicial.value;

    if (fecha_inicial) {
      return new Date(fecha_inicial)
    }

    return null;
  }

  protected fn_descargar_reporte() {
    const link = document.createElement("a");
    link.href = `${apiConfig.backend}/v1/bandeja/download-report`;
    link.click();
  }
}
