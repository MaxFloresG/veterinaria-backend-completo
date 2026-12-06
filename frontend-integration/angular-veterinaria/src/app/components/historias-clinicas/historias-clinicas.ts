import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota, Veterinario, Atencion } from '../../core/veterinaria-api.service';

@Component({
  selector: 'app-historias-clinicas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historias-clinicas.html',
  styleUrl: './historias-clinicas.css',
})
export class HistoriasClinicas {
  @Input() mascotas: Mascota[] = [];
  @Input() veterinarios: Veterinario[] = [];
  @Input() atenciones: Atencion[] = [];
  @Input({ required: true }) formAtencion!: { mascotaId: number; veterinarioId: number; motivo: string; diagnostico: string; tratamiento: string; recetaMedica: string };
  @Output() guardar = new EventEmitter<void>();
  registrarAtencion(): void { this.guardar.emit(); }
}
