import { FormArray, FormControl, FormGroup } from "@angular/forms";
import { inject, Injectable, signal } from "@angular/core";
import { BlockUIService } from "@service/blockui-service";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class BandejaService {
  private readonly block = inject(BlockUIService);
  private readonly http = inject(HttpClient);
  public readonly bandeja = signal<IBandejaDto[]>([]);

  public createQprForm() {
    return new FormGroup<IPqrForm>({
      modo: new FormControl("view", { nonNullable: true }),
      lectura: new FormControl("", { nonNullable: true }),
      clasificacion: new FormControl("", { nonNullable: true }),
      desicion: new FormControl("", { nonNullable: true }),
      datos_cliente: new FormGroup({
        nombre: new FormControl("", { nonNullable: true }),
        nic: new FormControl("", { nonNullable: true }),
        direccion: new FormControl("", { nonNullable: true }),
        correo: new FormControl("", { nonNullable: true })
      }),
      pqr: new FormGroup({
        cargado: new FormControl(false, { nonNullable: true }),
        path: new FormControl("", { nonNullable: true }),
        resaltar: new FormControl([""], { nonNullable: true })
      }),
      chat: new FormArray<FormGroup>([])
    })
  }

  public createChatForm() {
    return new FormGroup<IBandejaChatForm>({
      role: new FormControl(null),
      message: new FormControl(null),
      original_message: new FormControl(null),
      file: new FormControl(null),
      file_url: new FormControl("#"),
      file_type: new FormControl(null),
      username: new FormControl(null),
      timestamp: new FormControl(null),
      bot: new FormControl(false, { nonNullable: true }),
      loading: new FormControl(false, { nonNullable: true })
    });
  }

  public get fetch_get_bandeja() {
    return new Observable<IBandejaDto[]>((subs) => {
      const bandeja = this.bandeja();
      this.block.show();

      if (bandeja.length == 0) {
        this.http.get<IBandejaDto[]>("v1/bandeja/all").subscribe({
          next: (res) => {
            this.bandeja.set(res);
          },
          complete: () => {
            subs.complete();
            this.block.hide();
          },
          error: (httpError) => {
            this.block.hide();
            subs.error(httpError);
          }
        });
      }
      else {
        this.block.hide();
      }
    });
  }

  public fetch_post_ai_bandeja(data: any) {
    return new Observable((subs) => {
      this.http.post("v1/bandeja/agente", data).subscribe({
        next: (res) => {
          subs.next(res);
        },
        complete: () => {
          subs.complete();
        },
        error: (httpError) => {
          subs.error(httpError);
        }
      })
    });
  }

  public fetch_post_load_pqr(data:any) {
    return new Observable(subs => {
      this.block.show();
      this.http.post("v1/bandeja/load-pqr", data).subscribe({
        next: (res) => {
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
        },
        error: (httpError) => {
          subs.error(httpError);
          this.block.hide();
        }
      });
    });
  }

  public fetch_pqr_info(data:any) {
    return new Observable(subs => {
      this.block.show();
      this.http.get<any>("v1/bandeja/pqr-info", { params: data }).subscribe({
        next: (res) => {
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (errorHttp) => {
          this.block.hide();
          subs.error(errorHttp);
        }
      })
    });
  }
}

export interface IBandejaDto {
  id: number;
  rad_open: string;
  rad_mercurio: string;
  asunto: string;
  tipo_pqr: string;
  nic: string;
  dias_habiles: number;
  fecha_vencimiento: string;
  fecha_radicacion: string;
  resumen_caso: string;
  estado_agente: string;
  tabla: string;
  nombre_reclamante: string;
  direccion_fisica: string;
  correo: string;
}

export interface IBandejaChatForm {
  role: FormControl<"user" | "model" | null>;
  message: FormControl<string | null>;
  original_message: FormControl<string | null>;
  file: FormControl<File | null>;
  file_url: FormControl<string | null>;
  file_type: FormControl<string | null>;
  username: FormControl<string | null>;
  timestamp: FormControl<string | null>;
  bot: FormControl<boolean>;
  loading: FormControl<boolean>;
}

export interface IBandejaPqrForm {
  cargado: FormControl<boolean>;
  path: FormControl<string>;
  resaltar: FormControl<string[]>;
}

export interface IBandejaIAForm {
  role: string,
  parts: { text: string, files?: File }[]
}

export interface IBandejaClienteForm {
  nombre: FormControl;
  nic: FormControl;
  direccion: FormControl;
  correo: FormControl;
}

export interface IPqrForm {
  modo: FormControl<"edit" | "view">;
  lectura: FormControl<string>;
  clasificacion: FormControl<string>;
  desicion: FormControl<string>;
  datos_cliente: FormGroup<IBandejaClienteForm>;
  pqr: FormGroup<IBandejaPqrForm>,
  chat: FormArray<FormGroup<IBandejaChatForm>>
}
