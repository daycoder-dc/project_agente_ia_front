import { BlockUIService } from "@service/blockui-service";
import { inject, Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({ providedIn: "platform" })
export class RolesService {
  public readonly tablaDto = signal<RolDto[]>([]);
  private readonly block = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  public get fetch_roles() {
    return new Observable<RolDto[]>((subcriber) => {
      this.block.show();

      this.http.get<RolDto[]>("v1/roles/all").subscribe({
        next: (res) => {
          this.block.hide();
          this.tablaDto.set(res);

          subcriber.complete();
        },
        error: (error) => {
          this.block.hide();

          subcriber.error(error);
        }
      });
    });
  }
}

export interface RolDto {
  id: number;
  nombre: string;
  descripcion: string;
  es_admin: boolean;
  habilitado: boolean;
  eliminado: boolean;
  editado_por: number;
  fecha_editado: string;
  creado_por: number;
  fecha_sistema: string;
  permisos: []
}
