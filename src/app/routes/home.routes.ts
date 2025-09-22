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
  }
];
