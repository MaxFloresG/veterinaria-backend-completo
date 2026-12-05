import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascota, Cita, Atencion, Producto } from '../../core/veterinaria-api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  @Input() fechaActual = '';
  @Input() mascotas: Mascota[] = [];
  @Input() citas: Cita[] = [];
  @Input() atenciones: Atencion[] = [];
  @Input() productos: Producto[] = [];
  @Input() alertas = 0;
  @Output() navegar = new EventEmitter<'citas' | 'inventario'>();
  cambiar(seccion: 'citas' | 'inventario'): void { this.navegar.emit(seccion); }
  stockBajo(producto: Producto): boolean { return producto.stockActual <= producto.stockMinimo; }
}
