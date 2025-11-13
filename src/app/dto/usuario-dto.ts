export interface UsuarioDto {
  id: number;
  username: string;
  actualiza_password: boolean;
  actualiza_usuario: boolean;
  habilitado: boolean;
  eliminado: boolean;
  fecha_sistema: string;
  persona: {
    id: number;
    nombres: string;
    apellidos: string;
    identificacion: string;
    correo: string;
    sexo_id: number;
    area_id: string | null;
    editado_por: number;
    fecha_editado: string;
    rol?: {
      id: number;
      nombre: string;
    },
    proyecto?: {
      id: number;
      nombre: string;
    }
  },
  estado: {
    id: number;
    nombre: string;
  }
}
