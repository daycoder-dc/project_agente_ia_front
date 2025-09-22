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
  permisos?: {
    id: number;
    rol_id: number;
    menu_id: number;
    visible: boolean | null;
    p_ver: boolean;
    p_crear: boolean;
    p_editar: boolean;
    p_eliminar: boolean;
    eliminado: boolean;
    fecha_sistema: string;
  }[]
}
