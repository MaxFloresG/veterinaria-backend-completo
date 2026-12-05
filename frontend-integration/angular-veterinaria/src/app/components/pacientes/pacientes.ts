import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota, Propietario } from '../../core/veterinaria-api.service';

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pacientes.html',
  styleUrl: './pacientes.css',
})
export class Pacientes {
  @Input() propietarios: Propietario[] = [];
  @Input() mascotas: Mascota[] = [];
  @Input({ required: true }) formPropietario!: { dni: string; nombres: string; apellidos: string; telefono: string; email: string; direccion: string };
  @Input({ required: true }) formMascota!: { nombre: string; especie: string; raza: string; edadAnios: number; pesoKg: number; propietarioId: number };
  @Output() guardarPropietario = new EventEmitter<void>();
  @Output() guardarMascota = new EventEmitter<void>();
  registrarPropietario(): void { this.guardarPropietario.emit(); }
  registrarMascota(): void { this.guardarMascota.emit(); }
}
