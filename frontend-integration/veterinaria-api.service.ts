import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PropietarioRequest {
  dni: string;
  nombres: string;
  apellidos: string;
  telefono?: string;
  email?: string;
  direccion?: string;
}

export interface MascotaRequest {
  nombre: string;
  especie: string;
  raza?: string;
  edadAnios?: number;
  pesoKg?: number;
  propietarioId: number;
}

export interface CitaRequest {
  mascotaId: number;
  veterinarioId: number;
  servicioId: number;
  fechaHoraInicio: string;
}

export interface AtencionRequest {
  mascotaId: number;
  veterinarioId: number;
  motivo: string;
  diagnostico: string;
  tratamiento: string;
  recetaMedica?: string;
}

export interface MovimientoRequest {
  productoId: number;
  tipo: 'ENTRADA' | 'SALIDA';
  cantidad: number;
}

export interface Propietario extends PropietarioRequest { id: number; }
export interface Mascota extends MascotaRequest { id: number; propietario: Propietario; }
export interface Veterinario { id: number; nombres: string; apellidos: string; cmp: string; especialidad?: string; activo: boolean; }
export interface Servicio { id: number; nombre: string; duracionMinutos: number; precio: number; }
export interface Cita extends CitaRequest {
  id: number; codigoReserva: string; fechaHoraFin: string; estado: string;
  mascota: Mascota; veterinario: Veterinario; servicio: Servicio;
}
export interface Producto { id: number; nombre: string; descripcion?: string; stockActual: number; stockMinimo: number; precioUnitario?: number; }
export interface Atencion { id: number; mascota: Mascota; veterinario: Veterinario; fechaAtencion: string; motivo: string; diagnostico: string; tratamiento: string; recetaMedica?: string; }
export interface Movimiento { id: number; producto: Producto; tipo: 'ENTRADA' | 'SALIDA'; cantidad: number; fechaMovimiento: string; alertaStockBajo: boolean; }

@Injectable({ providedIn: 'root' })
export class VeterinariaApiService {
  private readonly apiUrl = 'http://localhost:8080/api';

  constructor(private readonly http: HttpClient) {}

  private headers(rol = 'RECEPCION'): HttpHeaders {
    return new HttpHeaders({ 'X-Rol-Usuario': rol });
  }

  listarPropietarios(): Observable<Propietario[]> {
    return this.http.get<Propietario[]>(`${this.apiUrl}/propietarios`, { headers: this.headers() });
  }

  registrarPropietario(request: PropietarioRequest): Observable<Propietario> {
    return this.http.post<Propietario>(`${this.apiUrl}/propietarios`, request, { headers: this.headers() });
  }

  listarMascotas(propietarioId?: number): Observable<Mascota[]> {
    let params = new HttpParams();
    if (propietarioId !== undefined) params = params.set('propietarioId', propietarioId);
    return this.http.get<Mascota[]>(`${this.apiUrl}/mascotas`, { headers: this.headers(), params });
  }

  registrarMascota(request: MascotaRequest): Observable<Mascota> {
    return this.http.post<Mascota>(`${this.apiUrl}/mascotas`, request, { headers: this.headers() });
  }

  listarServicios(): Observable<Servicio[]> {
    return this.http.get<Servicio[]>(`${this.apiUrl}/servicios`, { headers: this.headers() });
  }

  listarVeterinarios(): Observable<Veterinario[]> {
    return this.http.get<Veterinario[]>(`${this.apiUrl}/veterinarios`, { headers: this.headers() });
  }

  listarCitas(): Observable<Cita[]> {
    return this.http.get<Cita[]>(`${this.apiUrl}/citas`, { headers: this.headers() });
  }

  agendarCita(request: CitaRequest): Observable<Cita> {
    return this.http.post<Cita>(`${this.apiUrl}/citas`, request, { headers: this.headers() });
  }

  cancelarCita(id: number): Observable<Cita> {
    return this.http.patch<Cita>(`${this.apiUrl}/citas/${id}/cancelar`, {}, { headers: this.headers() });
  }

  registrarAtencion(request: AtencionRequest): Observable<Atencion> {
    return this.http.post<Atencion>(`${this.apiUrl}/atenciones`, request, { headers: this.headers('VETERINARIO') });
  }

  listarProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(`${this.apiUrl}/productos`, { headers: this.headers() });
  }

  registrarMovimiento(request: MovimientoRequest): Observable<Movimiento> {
    return this.http.post<Movimiento>(`${this.apiUrl}/movimientos`, request, { headers: this.headers('ADMIN') });
  }
}
