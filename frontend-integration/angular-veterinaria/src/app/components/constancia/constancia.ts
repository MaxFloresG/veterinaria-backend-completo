import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cita } from '../../core/veterinaria-api.service';

@Component({
  selector: 'app-constancia',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './constancia.html',
  styleUrl: './constancia.css',
})
export class Constancia {
  @Input({ required: true }) cita!: Cita;
  @Output() cerrar = new EventEmitter<void>();
  @Output() imprimir = new EventEmitter<void>();
  cerrarConstancia(): void { this.cerrar.emit(); }
  imprimirConstancia(): void { this.imprimir.emit(); }
}
