import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../core/veterinaria-api.service';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './inventario.html',
  styleUrl: './inventario.css',
})
export class Inventario {
  @Input() productos: Producto[] = [];
  @Input({ required: true }) formMovimiento!: { productoId: number; tipo: 'ENTRADA' | 'SALIDA'; cantidad: number };
  @Output() guardar = new EventEmitter<void>();
  registrarMovimiento(): void { this.guardar.emit(); }
  stockBajo(producto: Producto): boolean { return producto.stockActual <= producto.stockMinimo; }
}
