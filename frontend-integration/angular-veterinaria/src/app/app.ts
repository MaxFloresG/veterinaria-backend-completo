import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Atencion,
  Cita,
  Mascota,
  Producto,
  Propietario,
  Servicio,
  VeterinariaApiService,
  Veterinario,
} from './core/veterinaria-api.service';

type Seccion = 'inicio' | 'pacientes' | 'citas' | 'historias' | 'inventario';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  seccion: Seccion = 'inicio';

  propietarios: Propietario[] = [];
  mascotas: Mascota[] = [];
  citas: Cita[] = [];
  servicios: Servicio[] = [];
  veterinarios: Veterinario[] = [];
  atenciones: Atencion[] = [];
  productos: Producto[] = [];

  cargando = signal(false);
  mensaje = '';
  error = '';

  formPropietario = {
    dni: '',
    nombres: '',
    apellidos: '',
    telefono: '',
    email: '',
    direccion: '',
  };

  formMascota = {
    nombre: '',
    especie: 'Canino',
    raza: '',
    edadAnios: 1,
    pesoKg: 1,
    propietarioId: 0,
  };

  formCita = {
    mascotaId: 0,
    veterinarioId: 0,
    servicioId: 0,
    fechaHoraInicio: '',
  };

  formAtencion = {
    mascotaId: 0,
    veterinarioId: 0,
    motivo: '',
    diagnostico: '',
    tratamiento: '',
    recetaMedica: '',
  };

  formMovimiento: {
    productoId: number;
    tipo: 'ENTRADA' | 'SALIDA';
    cantidad: number;
  } = {
    productoId: 0,
    tipo: 'ENTRADA',
    cantidad: 1,
  };

  constructor(
    private readonly api: VeterinariaApiService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarTodo();
  }

  cambiar(seccion: Seccion): void {
    this.seccion = seccion;
    this.mensaje = '';
    this.error = '';
  }

  cargarTodo(): void {
    this.cargando.set(true);

    this.api.propietarios().subscribe({
      next: (datos) => {
        this.propietarios = datos;
        this.cargando.set(false);
      },
      error: (e) => {
        this.cargando.set(false);
        this.manejarError(e);
      },
    });

    this.api.mascotas().subscribe({
      next: (datos) => {
        this.mascotas = datos;
        this.cargando.set(false);
      },
      error: (e) => {
        this.cargando.set(false);
        this.manejarError(e);
      },
    });

    this.api.citas().subscribe({
      next: (datos) => {
        this.citas = datos;
        this.cargando.set(false);
      },
      error: (e) => {
        this.cargando.set(false);
        this.manejarError(e);
      },
    });

    this.api.servicios().subscribe({
      next: (datos) => {
        this.servicios = datos;
        this.cargando.set(false);
      },
      error: (e) => {
        this.cargando.set(false);
        this.manejarError(e);
      },
    });

    this.api.veterinarios().subscribe({
      next: (datos) => {
        this.veterinarios = datos;
        this.cargando.set(false);
      },
      error: (e) => {
        this.cargando.set(false);
        this.manejarError(e);
      },
    });

    this.api.atenciones().subscribe({
      next: (datos) => {
        this.atenciones = datos;
        this.cargando.set(false);
      },
      error: (e) => {
        this.cargando.set(false);
        this.manejarError(e);
      },
    });

    this.api.productos().subscribe({
      next: (datos) => {
        this.productos = datos;
        this.cargando.set(false);
      },
      error: (e) => {
        this.cargando.set(false);
        this.manejarError(e);
      },
    });
  }

  registrarPropietario(): void {
    this.api.crearPropietario(this.formPropietario).subscribe({
      next: (propietario) => {
        this.formPropietario = {
          dni: '',
          nombres: '',
          apellidos: '',
          telefono: '',
          email: '',
          direccion: '',
        };
        this.propietarios = [propietario, ...this.propietarios];
        this.ok('Propietario registrado.');
      },
      error: (e) => this.manejarError(e),
    });
  }

  registrarMascota(): void {
    this.api.crearMascota(this.formMascota).subscribe({
      next: (mascota) => {
        this.mascotas = [mascota, ...this.mascotas];
        this.ok('Mascota registrada.');
      },
      error: (e) => this.manejarError(e),
    });
  }

  agendarCita(): void {
    this.api.crearCita(this.formCita).subscribe({
      next: (cita) => {
        this.citas = [cita, ...this.citas];
        this.ok(`Cita ${cita.codigoReserva} agendada.`);
      },
      error: (e) => this.manejarError(e),
    });
  }

  registrarAtencion(): void {
    this.api.crearAtencion(this.formAtencion).subscribe({
      next: (atencion) => {
        this.atenciones = [atencion, ...this.atenciones];
        this.ok('Atención clínica registrada.');
      },
      error: (e) => this.manejarError(e),
    });
  }

  registrarMovimiento(): void {
    this.api.crearMovimiento(this.formMovimiento).subscribe({
      next: () => {
        this.ok('Movimiento de inventario registrado.');

        this.api.productos().subscribe({
          next: (productos) => {
            this.productos = productos;
            this.cdr.markForCheck();
          },
          error: (e) => this.manejarError(e),
        });
      },
      error: (e) => this.manejarError(e),
    });
  }

  private ok(texto: string): void {
    this.mensaje = texto;
    this.error = '';
    this.cdr.markForCheck();
  }

  private manejarError(e: any): void {
    this.error =
      e?.error?.message ||
      e?.message ||
      'No se pudo completar la operación.';
    this.mensaje = '';
    this.cdr.markForCheck();
  }

  stockBajo(producto: Producto): boolean {
    return producto.stockActual <= producto.stockMinimo;
  }

  get alertas(): number {
    return this.productos.filter((producto) => this.stockBajo(producto)).length;
  }
}