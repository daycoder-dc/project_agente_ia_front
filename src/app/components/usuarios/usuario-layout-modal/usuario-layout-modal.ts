import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Component, inject, input, output, signal } from "@angular/core";
import { FormUsuario, UsuariosService } from "../usuarios-service";
import { Select, SelectChangeEvent } from "primeng/select";
import { ProyectoDto } from "@type/proyecto-dto";
import { InputText } from "primeng/inputtext";
import { KeyFilter } from "primeng/keyfilter";
import { Button } from "primeng/button";
import { Dialog } from "primeng/dialog";
import { RolDto } from "@type/rol-dto";

@Component({
  selector: "usuario-layoutModal",
  templateUrl: "./usuario-layout-modal.html",
  imports: [
    ReactiveFormsModule,
    InputText,
    KeyFilter,
    Button,
    Dialog,
    Select,
  ]
})
export class UsuarioLayoutModal {
  public readonly formUsuario = input.required<FormGroup<FormUsuario>>();
  public readonly modo = input.required<'CREATE'|'VIEW'|'EDIT'>();
  public readonly open = input.required<boolean>();
  public readonly title = input.required<string>();

  public readonly onCancel = output<void>();
  public readonly onSave = output<void>();

  private readonly usuariosService = inject(UsuariosService);

  protected readonly proyectos = signal<ProyectoDto[]>([]);
  protected readonly roles = signal<RolDto[]>([]);
  protected readonly habilitar_guardar = signal(false);

  protected readonly keyFilterText = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]+$/;

  protected readonly area_items = [
    { value: "escritas", label: "Escritas" },
    { value: "verbales", label: "Verbales" },
    { value: "todos", label: "Todos"}
  ];

  protected get form() {
    return this.formUsuario();
  }

  protected get getModo() {
    return this.modo();
  }

  protected ngOnInit() {
    this.usuariosService.fetch_get_roles.subscribe({
      next: (res) => {
        const roles = res.filter(it => it.habilitado == true);
        this.roles.set(roles);
      },
      error: (error) => {
        console.error(error);
      }
    });

    this.usuariosService.fetch_get_proyectos.subscribe({
      next: (res) => {
        const proyectos = res.filter(it => it.habilitado == true);
        this.proyectos.set(proyectos);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  protected fn_save() {
    this.onSave.emit();
  }

  protected fn_cancel() {
    this.onCancel.emit();
  }

  protected fn_edit() {
    this.form.controls.nombres.enable();
    this.form.controls.apellidos.enable();
    this.form.controls.identificacion.enable();
    this.form.controls.rol_id.enable();
    this.form.controls.proyecto_id.enable();
    this.form.controls.correo.enable();
    this.form.controls.area_id.enable();

    this.habilitar_guardar.set(true);
  }

  protected fn_is_invalid(name:string, ...errors: string[]) {
    const control =  this.form.get(name);
    return control && control.invalid && control.touched && errors.some(e => control.hasError(e));
  }

  protected fn_proyecto_change(event: SelectChangeEvent) {
    this.form.controls.area_id.clearValidators();
    this.form.controls.area_id.reset();

    if (event.value == 1) { // Afinia
      this.form.controls.area_id.setValidators(Validators.required);
    }

    this.form.controls.area_id.updateValueAndValidity();
  }
}
