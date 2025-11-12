import { FormControl, FormGroup, Validators } from "@angular/forms";
import { inject, Injectable, signal } from "@angular/core";
import { BlockUIService } from "@service/blockui-service";
import { HttpClient } from "@angular/common/http";
import { ProyectoDto } from "@type/proyecto-dto";
import { UsuarioDto } from "@type/usuario-dto";
import { RolDto } from "@type/rol-dto";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class UsuariosService {
  private readonly block = inject(BlockUIService);
  private readonly http = inject(HttpClient);

  public readonly usuariosDto = signal<UsuarioDto[]>([]);
  public readonly usuarioId = signal(0);

  public createFormUsuario() {
    return new FormGroup<FormUsuario>({
      id: new FormControl(0, { nonNullable: true }),
      usuario: new FormControl({ value: "", disabled: true }, { nonNullable: true }),
      identificacion: new FormControl("", { nonNullable: true, validators: [Validators.required]}),
      nombres: new FormControl("", { nonNullable: true, validators: [Validators.required]}),
      apellidos: new FormControl("", { nonNullable: true, validators: [Validators.required]}),
      rol_id: new FormControl(0, { nonNullable: true, validators: [
        Validators.required,
        Validators.min(1)
      ]}),
      proyecto_id: new FormControl(0, { nonNullable: true, validators: [
        Validators.required,
        Validators.min(1)
      ]}),
      correo: new FormControl("", { nonNullable: true, validators: [
        Validators.required,
        Validators.email,
        Validators.pattern('^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.com\.co$')
      ]}),
      area_id: new FormControl(null)
    });
  }

  public get fetch_get_roles() {
    return new Observable<RolDto[]>((subs) => {
      this.block.show();

      this.http.get<RolDto[]>("v1/roles/all").subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      });
    });
  }

  public get fetch_get_proyectos() {
    return new Observable<ProyectoDto[]>((subs) => {
      this.block.show();

      this.http.get<ProyectoDto[]>("v1/proyectos/all").subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      })
    })
  }

  public get fetch_get_usuarios() {
    return new Observable<UsuarioDto[]>((subs) => {
      this.block.show();

      this.http.get<UsuarioDto[]>("v1/usuarios/all").subscribe({
        next: (res) => {
          this.block.hide();
          this.usuariosDto.set(res);
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      })
    })
  }

  public fetch_post_usuario(data:any) {
    return new Observable((subs) => {
      this.block.show();

      this.http.post("v1/usuarios/create", data).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      })
    });
  }

  public fetch_get_usuario(filter:string, select:string) {
    return new Observable<UsuarioDto>((subs) => {
      this.block.show();

      this.http.get<UsuarioDto>(`v1/usuarios/find`, { params: { filter, select }}).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      });
    });
  }

  public fetch_patch_usurio(data:any) {
    const id = this.usuarioId();

    return new Observable((subs) => {
      this.block.show();

      this.http.patch("v1/usuarios/update", data, { params: { id }}).subscribe({
        next: (res) => {
          this.block.hide();
          subs.next(res);
        },
        complete: () => {
          this.block.hide();
          subs.complete();
        },
        error: (error) => {
          this.block.hide();
          subs.error(error);
        }
      })
    });
  }
}

export interface FormUsuario {
  id: FormControl<number>;
  usuario: FormControl<string>;
  identificacion: FormControl<string>;
  nombres: FormControl<string>;
  apellidos: FormControl<string>;
  rol_id: FormControl<number>;
  proyecto_id: FormControl<number>;
  correo: FormControl<string>;
  area_id: FormControl<string | null>
}
