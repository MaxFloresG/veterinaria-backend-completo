import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Propietario { id: number; dni: string; nombres: string; apellidos: string; telefono?: string; email?: string; direccion?: string; }
export interface Mascota { id: number; nombre: string; especie: string; raza?: string; edadAnios?: number; pesoKg?: number; propietario: Propietario; }
export interface Veterinario { id: number; nombres: string; apellidos: string; cmp: string; especialidad?: string; activo: boolean; }
export interface Servicio { id: number; nombre: string; duracionMinutos: number; precio: number; }
export interface Cita { id: number; codigoReserva: string; mascota: Mascota; veterinario: Veterinario; servicio: Servicio; fechaHoraInicio: string; fechaHoraFin: string; estado: string; }
export interface Producto { id: number; nombre: string; descripcion?: string; stockActual: number; stockMinimo: number; precioUnitario?: number; }
export interface Atencion { id: number; mascota: Mascota; veterinario: Veterinario; fechaAtencion: string; motivo: string; diagnostico: string; tratamiento: string; recetaMedica?: string; }

@Injectable({ providedIn: 'root' })
export class VeterinariaApiService {
  private readonly api =
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? 'http://localhost:8080/api'
    : 'https://veterinaria-backend-completo-production.up.railway.app/api';
  constructor(private readonly http: HttpClient) {}
  private headers(rol = 'RECEPCION'): HttpHeaders { return new HttpHeaders({ 'X-Rol-Usuario': rol }); }
  propietarios(): Observable<Propietario[]> { return this.http.get<Propietario[]>(`${this.api}/propietarios`, { headers: this.headers() }); }
  crearPropietario(body: Omit<Propietario, 'id'>): Observable<Propietario> { return this.http.post<Propietario>(`${this.api}/propietarios`, body, { headers: this.headers() }); }
  mascotas(): Observable<Mascota[]> { return this.http.get<Mascota[]>(`${this.api}/mascotas`, { headers: this.headers() }); }
  crearMascota(body: { nombre: string; especie: string; raza: string; edadAnios: number; pesoKg: number; propietarioId: number }): Observable<Mascota> { return this.http.post<Mascota>(`${this.api}/mascotas`, body, { headers: this.headers() }); }
  veterinarios(): Observable<Veterinario[]> { return this.http.get<Veterinario[]>(`${this.api}/veterinarios`, { headers: this.headers() }); }
  servicios(): Observable<Servicio[]> { return this.http.get<Servicio[]>(`${this.api}/servicios`, { headers: this.headers() }); }
  citas(): Observable<Cita[]> { return this.http.get<Cita[]>(`${this.api}/citas`, { headers: this.headers() }); }
  crearCita(body: { mascotaId: number; veterinarioId: number; servicioId: number; fechaHoraInicio: string }): Observable<Cita> { return this.http.post<Cita>(`${this.api}/citas`, body, { headers: this.headers() }); }
    cancelarCita(id: number): Observable<Cita> {
    return this.http.patch<Cita>(
      `${this.api}/citas/${id}/cancelar`,
      null,
      { headers: this.headers() }
    );
  }
  atenciones(mascotaId?: number): Observable<Atencion[]> { let params = new HttpParams(); if (mascotaId) params = params.set('mascotaId', mascotaId); return this.http.get<Atencion[]>(`${this.api}/atenciones`, { headers: this.headers('VETERINARIO'), params }); }
  crearAtencion(body: { mascotaId: number; veterinarioId: number; motivo: string; diagnostico: string; tratamiento: string; recetaMedica: string }): Observable<Atencion> { return this.http.post<Atencion>(`${this.api}/atenciones`, body, { headers: this.headers('VETERINARIO') }); }
  productos(): Observable<Producto[]> { return this.http.get<Producto[]>(`${this.api}/productos`, { headers: this.headers('ADMIN') }); }
  crearMovimiento(body: { productoId: number; tipo: 'ENTRADA' | 'SALIDA'; cantidad: number }): Observable<unknown> { return this.http.post(`${this.api}/movimientos`, body, { headers: this.headers('ADMIN') }); }
}
