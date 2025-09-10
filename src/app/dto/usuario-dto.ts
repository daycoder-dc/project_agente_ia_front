export interface UsuarioDto {
  id: number;
  estado_id: number;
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
    rol_id: number;
    proyecto_id: number;
    sexo_id: number;
    editado_por: number;
    fecha_editado: string;
  }
}
