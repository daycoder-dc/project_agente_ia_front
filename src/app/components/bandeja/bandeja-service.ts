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
  public readonly filtro_global_buscar = signal("");
  public readonly filtro_global_fecha_inicial = signal<string | null>(null);
  public readonly filtro_global_fecha_final = signal<string | null>(null);
  public readonly filtros_columns = signal<any[]>([]);

  public createQprForm() {
    return new FormGroup<IPqrForm>({
      id: new FormControl(),
      modo: new FormControl("view", { nonNullable: true }),
      estado_id: new FormControl(),
      lectura: new FormControl(""),
      clasificacion: new FormControl(""),
      decision: new FormControl(""),
      is_oficina_virtual: new FormControl(false, { nonNullable: true }),
      is_verbales: new FormControl(false, { nonNullable: true }),
      historial: new FormArray<FormGroup>([]),
      datos_cliente: new FormGroup({
        nombre: new FormControl(""),
        nic: new FormControl(""),
        direccion: new FormControl(""),
        correo: new FormControl("")
      }),
      pqr: new FormGroup({
        cargado: new FormControl(false, { nonNullable: true }),
        path: new FormControl(""),
        resaltar: new FormControl([""], { nonNullable: true })
      }),
      carta: new FormGroup({
        cargado: new FormControl(false, { nonNullable: true }),
        path: new FormControl("")
      }),
      chat: new FormArray<FormGroup>([]),
      checklist: new FormArray<FormGroup>([])
    })
  }

  public createChatForm() {
    return new FormGroup<IBandejaChatForm>({
      role: new FormControl("model"),
      message: new FormControl(null),
      file: new FormControl(null),
      file_nombre: new FormControl(),
      file_url: new FormControl("#"),
      file_type: new FormControl(""),
      username: new FormControl(null),
      timestamp: new FormControl(null),
      loading: new FormControl(false, { nonNullable: true }),
      local: new FormControl(false, { nonNullable: true })
    });
  }

  public createHistorialPqrForm() {
    return new FormGroup({
      id: new FormControl(),
      estado: new FormControl(),
      fecha: new FormControl(),
      marcado: new FormControl(false, { nonNullable: true })
    });
  }

  public createChecklistForm() {
    return new FormGroup<IBandejaFormChecklist>({
      id: new FormControl(),
      descripcion: new FormControl(),
      marcado: new FormControl(false, { nonNullable: true })
    });
  }

  public get fetch_get_bandeja() {
    return new Observable<IBandejaDto[]>((subs) => {
      this.block.show();

      this.http.get<IBandejaDto[]>("v1/bandeja/all").subscribe({
        next: (res) => {
          console.log(res);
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
    });
  }

  public fetch_post_chat(data: FormData) {
    return new Observable((subs) => {
      this.http.post("v1/bandeja/chat", data).subscribe({
        next: (res) => {
          subs.next(res);
        },
        complete: () => {
          subs.complete();
        },
        error: (httpError) => {
          subs.error(httpError);
        }
      });
    });
  }

  public fetch_post_load_pqr(data: FormData) {
    return new Observable(subs => {
      this.block.show();
      this.http.post("v1/bandeja/pqr-upload", data).subscribe({
        next: (res) => {
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
        },
        error: (httpError) => {
          this.block.hide();
          subs.error(httpError);
        }
      });
    });
  }

  public fetch_pqr_info(data: any) {
    return new Observable<PqrInfoDto>(subs => {
      this.block.show();
      this.http.get<PqrInfoDto>("v1/bandeja/pqr-info", { params: data }).subscribe({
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
      });
    });
  }

  public fetch_pqr_chat(data:any) {
    return new Observable<IPqrInfoChatDto[]>(subs => {
      this.http.get<IPqrInfoChatDto[]>("v1/bandeja/chat", { params: data }).subscribe({
        next: (res) => {
          subs.next(res);
        },
        complete: () => {
          subs.complete();
        },
        error: (error) => {
          subs.error(error);
        }
      });
    });
  }

  public fetch_download_file(path: string) {
    return new Observable<any>(subs => {
      this.http.get(path, { responseType: "blob"}).subscribe({
        next: (res) => {
          subs.next(res);
        },
        error: (error) => {
          subs.error(error);
        }
      })
    });
  }

  public fetch_get_download_xlsx() {
    return new Observable<Blob>(subs => {
      this.http.get("v1/bandeja/download-xlsx", { responseType: "blob" }).subscribe({
        next: (res) => {
          subs.next(res);
        },
        error: (err) => {
          subs.error(err);
        }
      });
    });
  }

  public fetch_post_download_zip(body: any) {
    return new Observable<Blob>(subs => {
      this.http.post("v1/bandeja/download-zip", body, { responseType: "blob"}).subscribe({
        next: (res) => {
          subs.next(res);
        },
        error: (error) => {
          subs.error(error);
        }
      });
    });
  }
}

export interface PqrAgenteResponseDto {
  estado_id: number;
  lectura: string | null;
  clasificacion: string | null;
  decision: string | null,
  cliente: {
    nombre: string | null;
    nic: string | null;
    direccion: string | null;
    correo: string | null;
  },
  pqr: {
    cargada: boolean;
    path: string;
    resaltar: string[]
  },
  historial: {
    id: number;
    estado_id: number;
    estado: string;
    marcado: boolean;
    fecha_marcado: string | null
  }[];
  checklist: {
    id: number;
    descripcion: string;
    marcado: boolean;
  }[];
}

export interface PqrInfoDto {
  id: number;
  agente_lectura: string | null;
  agente_pclaves: string[] | null;
  agente_clasificacion: string | null;
  agente_decision: string | null;
  cliente_nombre: string | null;
  cliente_nic: string | null;
  cliente_direccion: string | null;
  cliente_correo: string | null;
  pqr_cargada: boolean;
  carta_url: string | null;
  pqr_url: string | null;
  is_oficina_virtual: boolean;
  is_verbales: boolean;
  estado: {
    id: number;
    descripcion: string;
  };
  historial: {
    id: number;
    estado_id: number;
    estado: string;
    marcado: boolean;
    fecha_marcado: string | null
  }[];
  chat: IPqrInfoChatDto[];
  checklist: {
    id: number;
    descripcion: string;
    marcado: boolean;
  }[];
}

export interface IPqrInfoChatDto {
  id: number;
  rol: string;
  nombre: string;
  text: string;
  archivo_nombre: string | null;
  archivo_url: string | null;
  archivo_type: string | null;
  fecha: string;
}

export interface IBandejaDto {
  id: number;
  tabla_origen: string;
  rad_open: string | null;
  rad_mercurio: string | null;
  asunto: string | null;
  tipo_pqr: string | null;
  tipo_pqr_show: boolean;
  nic: string | null;
  dias_habiles: number | null;
  fecha_vencimiento: string | null;
  fecha_radicacion: string | null;
  resumen_caso: string | null;
  resumen_show: boolean;
  verbales: boolean;
  oficina_virtual: boolean;
  desicion: string | null;
  desicion_show: boolean;
  estado_agente: string;
  estado_agente_color: string;
  carta_url: string | null;
  check_descargar: boolean;
  paso: number | null;
  fecha_procesamiento: string | null;
}

export interface IBandejaChatForm {
  role: FormControl<"user" | "model" | null>;
  message: FormControl;
  file: FormControl<File | null>;
  file_nombre: FormControl<string | null>;
  file_url: FormControl<string | null>;
  file_type: FormControl<string | null>;
  username: FormControl<string | null>;
  timestamp: FormControl<string | null>;
  loading: FormControl<boolean>;
  local: FormControl<boolean>;
}

export interface IBandejaHistorialPqrForm {
  id: FormControl;
  estado: FormControl;
  marcado: FormControl<boolean>;
  fecha: FormControl;
}

export interface IBandejaPqrForm {
  cargado: FormControl<boolean>;
  path: FormControl<string | null>;
  resaltar: FormControl<string[]>;
}

export interface IBandejaCartaProyectada {
  cargado: FormControl<boolean>;
  path: FormControl<string | null>;
}

export interface IBandejaClienteForm {
  nombre: FormControl;
  nic: FormControl;
  direccion: FormControl;
  correo: FormControl;
}

export interface IBandejaFormChecklist {
  id: FormControl<number | null>;
  descripcion: FormControl<string | null>;
  marcado: FormControl<boolean>
}

export interface IPqrForm {
  id: FormControl<number | null>;
  modo: FormControl<"edit" | "view">;
  estado_id: FormControl<number | null>;
  lectura: FormControl<string | null>;
  clasificacion: FormControl<string | null>;
  decision: FormControl<string | null>;
  historial: FormArray<FormGroup<IBandejaHistorialPqrForm>>;
  datos_cliente: FormGroup<IBandejaClienteForm>;
  is_oficina_virtual: FormControl<boolean>;
  is_verbales: FormControl<boolean>;
  pqr: FormGroup<IBandejaPqrForm>;
  chat: FormArray<FormGroup<IBandejaChatForm>>;
  checklist: FormArray<FormGroup<IBandejaFormChecklist>>;
  carta: FormGroup<IBandejaCartaProyectada>
}
