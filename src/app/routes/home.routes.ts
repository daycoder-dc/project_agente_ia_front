import { Routes } from "@angular/router";

export const HomeRoutes: Routes = [
  {
    path: "",
    data: { id: 5 },
    loadComponent: () => import("@component/bandeja/bandeja")
      .then(c => c.Bandeja)
  },
  {
    path: "usuarios",
    data: { id: 3 },
    loadComponent: () => import("@component/usuarios/usuarios")
      .then(c => c.Usuarios)
  },
  {
    path: "roles-y-permisos",
    data: { id: 4 },
    loadComponent: () => import("@component/roles/roles")
      .then(c => c.Roles)
  },
  {
    path: "bandeja-ver",
    data: {
      detalle_pqr_id: 6,
      chat_bot_id: 7
    },
    loadComponent: () => import("@component/bandeja/bandeja-pqr-layout/bandeja-pqr-ver/bandeja-pqr-ver")
      .then(c => c.BandejaPprVer)
  },
  {
    path: "bandeja-editar",
    data: {
      detalle_pqr_id: 6,
      chat_bot_id: 7
    },
    loadComponent: () => import("@component/bandeja/bandeja-pqr-layout/bandeja-pqr-editar/bandeja-pqr-editar")
      .then(c => c.BandejaPqrEditar)
  }
];
