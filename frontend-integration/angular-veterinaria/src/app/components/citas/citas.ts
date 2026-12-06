import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cita, Mascota, Veterinario, Servicio } from '../../core/veterinaria-api.service';

@Component({
  selector: 'app-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './citas.html',
  styleUrl: './citas.css',
})
export class Citas {
  @Input() mascotas: Mascota[] = [];
  @Input() veterinarios: Veterinario[] = [];
  @Input() servicios: Servicio[] = [];
  @Input() citas: Cita[] = [];
  @Input({ required: true }) formCita!: { mascotaId: number; veterinarioId: number; servicioId: number; fechaHoraInicio: string };
  @Output() guardar = new EventEmitter<void>();
  @Output() ver = new EventEmitter<Cita>();
  @Output() cancelar = new EventEmitter<Cita>();
  agendarCita(): void { this.guardar.emit(); }
  verConstancia(cita: Cita): void { this.ver.emit(cita); }
  cancelarCita(cita: Cita): void { this.cancelar.emit(cita); }
}
