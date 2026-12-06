import { Component, Input, Output, EventEmitter } from '@angular/core';

type Seccion = 'inicio' | 'pacientes' | 'citas' | 'historias' | 'inventario';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  @Input() seccion: Seccion = 'inicio';
  @Output() navegar = new EventEmitter<Seccion>();
  cambiar(seccion: Seccion): void { this.navegar.emit(seccion); }
}
