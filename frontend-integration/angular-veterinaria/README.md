# VetCare – Frontend Angular

Interfaz Angular standalone para integrar con el backend Spring Boot de la clínica veterinaria. Incluye resumen, registro de propietarios y mascotas, agenda, atenciones clínicas e inventario.

## Requisitos

- Node.js compatible con Angular 22.
- Angular CLI 22 (`npm install -g @angular/cli`).
- Backend activo en `http://localhost:8080` y base de datos configurada.

## Ejecución

Desde esta carpeta:

```powershell
npm install
npm start
```

Abrir `http://localhost:4200`. El backend permite por defecto el origen local de Angular en el puerto 4200. El servicio HTTP está en `src/app/core/veterinaria-api.service.ts`.

## Módulos cubiertos

- Resumen con pacientes, citas, atenciones y alertas de stock.
- Registro de propietarios y mascotas.
- Consulta de veterinarios y servicios, y registro de citas.
- Registro y consulta de atenciones clínicas.
- Consulta de productos y registro de movimientos de inventario.

El encabezado `X-Rol-Usuario` se utiliza conforme a la API actual (`RECEPCION`, `VETERINARIO` y `ADMIN`). En una instalación real, debe sustituirse por autenticación segura.
