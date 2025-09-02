import { Routes } from "@angular/router";

export const HomeRoutes: Routes = [
  {
    path: "",
    loadComponent: () => import("@component/bandeja/bandeja")
      .then(c => c.Bandeja)
  },
  {
    path: "usuarios",
    loadComponent: () => import("@component/usuarios/usuarios")
      .then(c => c.Usuarios)
  },
  {
    path: "roles-y-permisos",
    loadComponent: () => import("@component/roles-permisos/roles/roles")
      .then(c => c.Roles)
  }
];
