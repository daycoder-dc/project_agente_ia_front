import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class UsuariosService {
  public readonly dtUsuarios = signal([]);
}
