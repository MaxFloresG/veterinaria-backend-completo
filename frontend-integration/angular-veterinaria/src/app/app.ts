import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, signal } from '@angular/core';
import { Footer } from './components/footer/footer';
import { Sidebar } from './components/sidebar/sidebar';
import { Dashboard } from './components/dashboard/dashboard';
import { Pacientes } from './components/pacientes/pacientes';
import { Citas } from './components/citas/citas';
import { HistoriasClinicas } from './components/historias-clinicas/historias-clinicas';
import { Inventario } from './components/inventario/inventario';
import { Constancia } from './components/constancia/constancia';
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
  imports: [CommonModule, Footer, Sidebar, Dashboard, Pacientes, Citas, HistoriasClinicas, Inventario, Constancia],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  seccion: Seccion = 'inicio';

  // FECHA DINÁMICA
  fechaActual = new Date().toLocaleDateString('es-PE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).toUpperCase();

  // DATOS DEL SISTEMA
  propietarios: Propietario[] = [];
  mascotas: Mascota[] = [];
  citas: Cita[] = [];
  servicios: Servicio[] = [];
  veterinarios: Veterinario[] = [];
  atenciones: Atencion[] = [];
  productos: Producto[] = [];

  // ESTADO DEL SISTEMA
  cargando = signal(false);
  conexionOk = signal(false);

  mensaje = '';
  error = '';

  // FORMULARIOS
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

  // CARGA GENERAL Y ESTADO DE CONEXIÓN
  cargarTodo(): void {
    if (this.cargando()) {
      return;
    }

    this.cargando.set(true);
    this.error = '';

    let consultasPendientes = 7;
    let huboError = false;

    const finalizarConsulta = (correcta: boolean): void => {
      if (!correcta) {
        huboError = true;
      }

      consultasPendientes--;

      if (consultasPendientes === 0) {
        this.conexionOk.set(!huboError);
        this.cargando.set(false);
      }

      this.cdr.markForCheck();
    };

    this.api.propietarios().subscribe({
      next: (datos) => {
        this.propietarios = datos;
        finalizarConsulta(true);
      },
      error: (e) => {
        this.manejarError(e);
        finalizarConsulta(false);
      },
    });

    this.api.mascotas().subscribe({
      next: (datos) => {
        this.mascotas = datos;
        finalizarConsulta(true);
      },
      error: (e) => {
        this.manejarError(e);
        finalizarConsulta(false);
      },
    });

    this.api.citas().subscribe({
      next: (datos) => {
        this.citas = datos;
        finalizarConsulta(true);
      },
      error: (e) => {
        this.manejarError(e);
        finalizarConsulta(false);
      },
    });

    this.api.servicios().subscribe({
      next: (datos) => {
        this.servicios = datos;
        finalizarConsulta(true);
      },
      error: (e) => {
        this.manejarError(e);
        finalizarConsulta(false);
      },
    });

    this.api.veterinarios().subscribe({
      next: (datos) => {
        this.veterinarios = datos;
        finalizarConsulta(true);
      },
      error: (e) => {
        this.manejarError(e);
        finalizarConsulta(false);
      },
    });

    this.api.atenciones().subscribe({
      next: (datos) => {
        this.atenciones = datos;
        finalizarConsulta(true);
      },
      error: (e) => {
        this.manejarError(e);
        finalizarConsulta(false);
      },
    });

    this.api.productos().subscribe({
      next: (datos) => {
        this.productos = datos;
        finalizarConsulta(true);
      },
      error: (e) => {
        this.manejarError(e);
        finalizarConsulta(false);
      },
    });
  }

  // REGISTRO DE PROPIETARIOS
  registrarPropietario(): void {
    const f = this.formPropietario;

    if (!f.dni.trim() || !f.nombres.trim() || !f.apellidos.trim()) {
      this.mostrarError(
        'Completa el DNI, los nombres y los apellidos del propietario.'
      );
      return;
    }

    if (
      f.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())
    ) {
      this.mostrarError('Ingresa un correo electrónico válido.');
      return;
    }

    this.api.crearPropietario({
      dni: f.dni.trim(),
      nombres: f.nombres.trim(),
      apellidos: f.apellidos.trim(),
      telefono: f.telefono.trim(),
      email: f.email.trim(),
      direccion: f.direccion.trim(),
    }).subscribe({
      next: (propietario) => {
        this.propietarios = [propietario, ...this.propietarios];

        this.formPropietario = {
          dni: '',
          nombres: '',
          apellidos: '',
          telefono: '',
          email: '',
          direccion: '',
        };

        this.ok('Propietario registrado.');
      },
      error: (e) => this.manejarError(e),
    });
  }

  // REGISTRO DE MASCOTAS
  registrarMascota(): void {
    const f = this.formMascota;

    if (!f.nombre.trim() || !f.especie || !(f.propietarioId > 0)) {
      this.mostrarError(
        'Completa el nombre, la especie y el propietario de la mascota.'
      );
      return;
    }

    if (
      f.edadAnios != null &&
      (!Number.isInteger(f.edadAnios) || f.edadAnios < 0)
    ) {
      this.mostrarError('La edad debe ser un número entero mayor o igual a cero.');
      return;
    }

    if (
      f.pesoKg != null &&
      (!Number.isFinite(f.pesoKg) || f.pesoKg <= 0)
    ) {
      this.mostrarError('El peso debe ser mayor a cero.');
      return;
    }

    this.api.crearMascota({
      ...f,
      nombre: f.nombre.trim(),
      raza: f.raza.trim(),
    }).subscribe({
      next: (mascota) => {
        this.mascotas = [mascota, ...this.mascotas];

        this.formMascota = {
          nombre: '',
          especie: 'Canino',
          raza: '',
          edadAnios: 1,
          pesoKg: 1,
          propietarioId: 0,
        };

        this.ok('Mascota registrada.');
      },
      error: (e) => this.manejarError(e),
    });
  }

  // REGISTRO DE CITAS
  agendarCita(): void {
    const f = this.formCita;

    if (
      !(f.mascotaId > 0) ||
      !(f.veterinarioId > 0) ||
      !(f.servicioId > 0) ||
      !f.fechaHoraInicio
    ) {
      this.mostrarError(
        'Selecciona la mascota, el veterinario, el servicio y la fecha de la cita.'
      );
      return;
    }

    if (Number.isNaN(new Date(f.fechaHoraInicio).getTime())) {
      this.mostrarError('Ingresa una fecha y hora válidas.');
      return;
    }

    this.api.crearCita(f).subscribe({
      next: (cita) => {
        this.citas = [cita, ...this.citas];

        this.formCita = {
          mascotaId: 0,
          veterinarioId: 0,
          servicioId: 0,
          fechaHoraInicio: '',
        };

        this.ok(`Cita ${cita.codigoReserva} agendada.`);
      },
      error: (e) => this.manejarError(e),
    });
  }

  // REGISTRO DE ATENCIONES CLÍNICAS
  registrarAtencion(): void {
    const f = this.formAtencion;

    if (
      !(f.mascotaId > 0) ||
      !(f.veterinarioId > 0) ||
      !f.motivo.trim() ||
      !f.diagnostico.trim() ||
      !f.tratamiento.trim()
    ) {
      this.mostrarError(
        'Completa la mascota, el veterinario, el motivo, el diagnóstico y el tratamiento.'
      );
      return;
    }

    this.api.crearAtencion({
      ...f,
      motivo: f.motivo.trim(),
      diagnostico: f.diagnostico.trim(),
      tratamiento: f.tratamiento.trim(),
      recetaMedica: f.recetaMedica.trim(),
    }).subscribe({
      next: (atencion) => {
        this.atenciones = [atencion, ...this.atenciones];

        this.formAtencion = {
          mascotaId: 0,
          veterinarioId: 0,
          motivo: '',
          diagnostico: '',
          tratamiento: '',
          recetaMedica: '',
        };

        this.ok('Atención clínica registrada.');
      },
      error: (e) => this.manejarError(e),
    });
  }

  // MOVIMIENTOS DE INVENTARIO
  registrarMovimiento(): void {
    const f = this.formMovimiento;

    if (!(f.productoId > 0)) {
      this.mostrarError('Selecciona un producto.');
      return;
    }

    if (!Number.isInteger(f.cantidad) || f.cantidad <= 0) {
      this.mostrarError(
        'La cantidad debe ser un número entero mayor a cero.'
      );
      return;
    }

    this.api.crearMovimiento(f).subscribe({
      next: () => {
        this.formMovimiento = {
          productoId: 0,
          tipo: 'ENTRADA',
          cantidad: 1,
        };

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

  // MENSAJES DE ÉXITO
  private ok(texto: string): void {
    this.mensaje = texto;
    this.error = '';
    this.cdr.markForCheck();
  }

  // MENSAJES DE VALIDACIÓN
  private mostrarError(texto: string): void {
    this.error = texto;
    this.mensaje = '';
    this.cdr.markForCheck();
  }

  // MANEJO DE ERRORES DEL BACKEND
  private manejarError(e: any): void {
    if (
      e?.status === 0 ||
      e?.message === 'Failed to fetch' ||
      e?.error?.message === 'Failed to fetch'
    ) {
      this.conexionOk.set(false);

      this.mostrarError(
        'No se pudo conectar con el servidor. Verifica la conexión e inténtalo nuevamente.'
      );
      return;
    }

    if (typeof e?.error?.message === 'string' && e.error.message) {
      this.mostrarError(e.error.message);
      return;
    }

    if (e?.status === 400) {
      this.mostrarError('Los datos ingresados no son válidos.');
      return;
    }

    if (e?.status === 403 || e?.status === 401) {
      this.mostrarError('No tienes autorización para realizar esta operación.');
      return;
    }

    if (e?.status === 404) {
      this.mostrarError('No se encontró el recurso solicitado.');
      return;
    }

    if (e?.status === 409) {
      this.mostrarError('La operación genera un conflicto con los registros existentes.');
      return;
    }

    if (e?.status >= 500) {
      this.mostrarError('Ocurrió un error interno en el servidor.');
      return;
    }

    this.mostrarError('No se pudo completar la operación.');
  }

    // CANCELACIÓN DE CITAS
  cancelarCita(cita: Cita): void {
    if (cita.estado !== 'PROGRAMADA') {
      this.mostrarError(
        'Solo se pueden cancelar citas programadas.'
      );
      return;
    }

    const confirmar = window.confirm(
      `¿Deseas cancelar la cita ${cita.codigoReserva} de ${cita.mascota.nombre}?`
    );

    if (!confirmar) {
      return;
    }

    this.api.cancelarCita(cita.id).subscribe({
      next: (actualizada) => {
        this.citas = this.citas.map((c) =>
          c.id === actualizada.id ? actualizada : c
        );

        this.ok(
          `Cita ${actualizada.codigoReserva} cancelada correctamente.`
        );
      },
      error: (e) => this.manejarError(e),
    });
  }  
  // CONSTANCIA DE CITA
  citaSeleccionada: Cita | null = null;

  verConstancia(cita: Cita): void {
    this.citaSeleccionada = cita;
    this.cdr.markForCheck();
  }

  cerrarConstancia(): void {
    this.citaSeleccionada = null;
    this.cdr.markForCheck();
  }

  imprimirConstancia(): void {
    if (this.citaSeleccionada) {
      window.print();
    }
  }
    
  // VALIDACIÓN DE STOCK
  stockBajo(producto: Producto): boolean {
    return producto.stockActual <= producto.stockMinimo;
  }

  // TOTAL DE ALERTAS DE INVENTARIO
  get alertas(): number {
    return this.productos.filter(
      (producto) => this.stockBajo(producto)
    ).length;
  }
}
