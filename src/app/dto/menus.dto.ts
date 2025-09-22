export interface MenuDto {
  id: number;
  nombre: string;
  ruta?: string;
  icon?: string;
  orden: number;
  base: boolean;
  tipo_id: number;
  visible: boolean;
  eliminado: boolean;
  fecha_sistema: string;
}

export interface MenuAccesoDto {
  id: number;
  nombre: string;
  orden: number;
  visible: boolean;
  base: boolean;
  icon?: string;
  path?: string;
  toggle: boolean;
  permisos: {
    ver: boolean;
    crear: boolean;
    editar: boolean;
    eliminars: boolean;
  }
  submenu: MenuAccesoDto[];
}

export interface MenuRelacionDto {
  padre_menu_id: number;
  hijo_menu_id: number;
}

export interface MenuAccesoMap {
  id: number;
  nombre: string;
  submenu: MenuAccesoMap[]
}

export interface MenuPermisosDto {
  menu_id: number;
  p_ver: boolean;
  p_crear: boolean;
  p_editar: boolean;
  p_eliminar: boolean;
}
