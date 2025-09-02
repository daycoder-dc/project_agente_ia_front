import { BlockUIService } from "@service/blockui-service";
import { inject, Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Router } from "@angular/router";
import { timer } from "rxjs";

@Injectable()
export class TopBarService {
  private readonly blockUIService = inject(BlockUIService);
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  public readonly defualtAvatar = "https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png";

  public cerrar_sesion() {
    this.blockUIService.show();
    this.http.get("v1/usuarios/auth/log-out").subscribe(() => {
      timer(1000).subscribe(() => {
        this.blockUIService.hide();
        this.router.navigate(["/"]);
      });
    });
  }
}
