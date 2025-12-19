import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { errorTemplate, warningTemplate } from "@hook/pretty-sweetalert";
import { Component, inject, signal, viewChild } from "@angular/core";
import { BandejaService, IBandejaDto } from "./bandeja-service";
import { ProgressSpinnerModule } from "primeng/progressspinner";
import { SwalComponent } from "@sweetalert2/ngx-sweetalert2";
import { HttpErrorResponse } from "@angular/common/http";
import { apiConfig } from "@config/api/api.config";
import { Table, TableModule } from "primeng/table";
import { CheckboxModule } from "primeng/checkbox";
import { DatePicker } from "primeng/datepicker";
import { MessageModule } from "primeng/message"
import { InputText } from "primeng/inputtext";
import { IconField } from "primeng/iconfield";
import { InputIcon } from "primeng/inputicon";
import { SlicePipe } from "@angular/common";
import { FilterService } from "primeng/api";
import { Tooltip } from "primeng/tooltip";
import { Router } from "@angular/router";
import { Button } from "primeng/button";
import { TagModule } from "primeng/tag";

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
    ProgressSpinnerModule,
    ReactiveFormsModule,
    CheckboxModule,
    SwalComponent,
    MessageModule,
    FormsModule,
    FormsModule,
    TableModule,
    DatePicker,
    SlicePipe,
    InputText,
    IconField,
    InputIcon,
    TagModule,
    Tooltip,
    Button,
  ]
})
export class Bandeja {
  protected readonly com_dtBandeja = viewChild.required<Table<IBandejaDto>>("dtBandeja");

  protected readonly swal = viewChild.required<SwalComponent>("mySwalBandeja");
  protected readonly bandejaService = inject(BandejaService);
  protected readonly filterService = inject(FilterService);
  protected readonly router = inject(Router);

  protected readonly info_row = signal<IBandejaDto | null>(null);
  protected readonly zip_download = signal(false);
  protected readonly xlsx_download = signal(false);

  protected readonly formFilter = new FormGroup({
    buscar_all: new FormControl<string>(""),
    fecha_inicial: new FormControl<string>(""),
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

    if (this.bandejaService.bandeja().length == 0) {
      this.bandejaService.fetch_get_bandeja.subscribe({
        error: (httpError: HttpErrorResponse) => {
          swal.update(errorTemplate(httpError));
          swal.fire();
        }
      });
    }
    else {
      const com_dtBandeja = this.com_dtBandeja();

      const buscar = this.bandejaService.filtro_global_buscar();
      const fecha_inicial = this.bandejaService.filtro_global_fecha_inicial();
      const fecha_final = this.bandejaService.filtro_global_fecha_final();
      const filtros_columnas = this.bandejaService.filtros_columns();

      if (this.bandejaService.bandeja().length > 0) {
        if (buscar.length > 0) {
          com_dtBandeja.filterGlobal(buscar, "contains");
          this.formFilter.controls.buscar_all.setValue(buscar);
        }

        if (fecha_inicial && !fecha_final) {
          com_dtBandeja.filter({fecha_inicial}, "fecha_radicacion", "range_date");
          this.formFilter.controls.fecha_inicial.setValue(fecha_inicial);
          this.formFilter.controls.fecha_final.enable();
        }

        if (fecha_inicial && fecha_final) {
          com_dtBandeja.filter({fecha_inicial, fecha_final}, "fecha_radicacion", "range_date");

          this.formFilter.controls.fecha_inicial.setValue(fecha_inicial);
          this.formFilter.controls.fecha_final.enable();
          this.formFilter.controls.fecha_final.setValue(fecha_final);
        }

        for (const columna of filtros_columnas) {
          com_dtBandeja.filter(columna.value, columna.name, columna.mode);
        }
      }
    }
  }

  protected fn_filtro_buscar(dt: Table<IBandejaDto>, event: Event) {
    const input = event.target as HTMLInputElement;
    dt.filterGlobal(input.value, 'contains');

    this.bandejaService.filtro_global_buscar.set(input.value);
  }

  protected fn_filtro_fecha_inicial(dt: Table<IBandejaDto>) {
    const fecha_inicial = this.formFilter.controls.fecha_inicial.value;

    if (this.formFilter.controls.fecha_inicial.valid) {
      this.formFilter.controls.fecha_final.enable();
    }

    if (this.formFilter.controls.fecha_inicial.invalid) {
      this.formFilter.controls.fecha_final.reset();
      this.formFilter.controls.fecha_final.disable();
    }

    dt.filter({fecha_inicial}, "fecha_radicacion", "range_date");
    this.bandejaService.filtro_global_fecha_inicial.set(fecha_inicial);
  }

  protected fn_filtro_fecha_final(dt: Table<IBandejaDto>) {
    const fecha_inicial = this.formFilter.controls.fecha_inicial.value;
    const fecha_final = this.formFilter.controls.fecha_final.value;

    dt.filter({fecha_inicial, fecha_final}, "fecha_radicacion", "range_date");
    this.bandejaService.filtro_global_fecha_final.set(fecha_final);
  }

  protected fn_ver(dto:IBandejaDto) {
    const client = { id: dto.id, rad_open: dto.rad_open };
    const tbBandeja = this.com_dtBandeja();

    const json = JSON.stringify(client);
    const encode = encodeURIComponent(btoa(json));

    this.router.navigate(["/home/bandeja-ver/"], {
      queryParams: {  client: encode }
    });

    const filtros_columns: Record<string, any>[] = [];
    this.bandejaService.filtros_columns.set([]);

    for (const column in tbBandeja.filters) {
      const items = tbBandeja.filters[column];

      if (!Array.isArray(items)) {
        if (items.value) {
          filtros_columns.push({ name: column, value: items.value, mode: items.matchMode });
        }
      }
    }

    this.bandejaService.filtros_columns.set(filtros_columns);
  }

  protected fn_editar(dto:IBandejaDto) {
    const client = { id: dto.id, rad_open: dto.rad_open };
    const tbBandeja = this.com_dtBandeja();

    const json = JSON.stringify(client);
    const encode = encodeURIComponent(btoa(json));

    this.router.navigate(["/home/bandeja-editar/"], {
      queryParams: { client: encode }
    });

    const filtros_columns: Record<string, any>[] = [];
    this.bandejaService.filtros_columns.set([]);

    for (const column in tbBandeja.filters) {
      const items = tbBandeja.filters[column];

      if (!Array.isArray(items)) {
        if (items.value) {
          filtros_columns.push({ name: column, value: items.value, mode: items.matchMode });
        }
      }
    }

    this.bandejaService.filtros_columns.set(filtros_columns);
  }

  protected fn_descargar(dto:IBandejaDto) {
    const swal = this.swal();
    const path = dto.carta_url;

    if (path) {
      const encode = encodeURIComponent(btoa(path));
      const link = document.createElement("a");

      link.href = `${apiConfig.target}/v1/bandeja/word-download/?path=${encode}`;
      link.click();
    }
    else {
      swal.update(warningTemplate("Este caso aún no tiene carta proyectada"));
      swal.fire();
    }
  }

  protected get get_fecha_inicial() {
    const fecha_inicial = this.formFilter.controls.fecha_inicial.value;

    if (fecha_inicial) {
      return new Date(fecha_inicial)
    }

    return null;
  }

  protected fn_descargar_reporte() {
    const swal = this.swal();

    this.xlsx_download.set(true);

    this.bandejaService.fetch_get_download_xlsx().subscribe({
      next: (res) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(res);
        link.download = `bandeja_reporte_${this.timeStamp()}.xlsx` ;
        link.click();

        this.xlsx_download.set(false);
      },
      error: (err) => {
        this.xlsx_download.set(false);

        swal.update(errorTemplate(err));
        swal.fire();
      }
    });
  }

  protected fn_open_close_resume(item:IBandejaDto) {
    item.resumen_show = !item.resumen_show;
  }

  protected fn_open_close_tipo_pqr(item:IBandejaDto) {
    item.tipo_pqr_show = !item.tipo_pqr_show;
  }

  protected fn_truncate_text(text:string | null, len: number) {
    return text ? text.slice(0, len).concat(" ... ") : "";
  }

  protected fn_open_close_desicion(item:IBandejaDto) {
    item.desicion_show = !item.desicion_show;
  }

  protected fn_row_mouseover(item:IBandejaDto) {
    this.info_row.set(item);
  }

  protected fn_row_mouseleave() {
    this.info_row.set(null)
  }

  protected fn_descargar_zip() {
    const swal = this.swal();
    const bandeja = this.bandejaService.bandeja();
    const items = bandeja.filter(it => it.check_descargar == true);
    const count = items.length;

    if (count < 3) {
      swal.update(warningTemplate("Para descargar el zip, se requiere minímo 3 casos con carta a proyectada."));
      swal.fire();
      return;
    }

    if (count > 50) {
      swal.update(warningTemplate("Solo se puede descargar en el zip hasta 50 casos con carta proyectada."));
      swal.fire();
      return;
    }

    const data = items.map(it => it.id);

    this.zip_download.set(true);

    this.bandejaService.fetch_post_download_zip(data).subscribe({
      next: (res) => {
        const link = document.createElement("a");
        link.href = URL.createObjectURL(res);
        link.download = `archivo_${this.timeStamp()}.zip`;
        link.click();

        this.zip_download.set(false);
      },
      error: (err) => {
        this.zip_download.set(false);

        swal.update(errorTemplate(err));
        swal.fire();
      }
    });
  }

  private timeStamp() {
    const date = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDay());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());

    return `${year}${month}${day}_${hours}${minutes}${seconds}`;
  }
}
