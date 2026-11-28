# Backend del sistema de gestión veterinaria

API REST desarrollada con Java, Spring Boot, Spring Data JPA y MySQL. Expone operaciones para propietarios, mascotas, citas, atenciones clínicas, inventario y catálogos de servicios y veterinarios.

## Requisitos

- JDK 25, según la configuración original del proyecto en `pom.xml`.
- MySQL 8 o compatible.
- La base de datos `db_veterinaria` creada antes de iniciar la aplicación.

## Configuración local

En PowerShell, define las credenciales de MySQL antes de ejecutar la aplicación:

```powershell
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "tu_clave_local"
./mvnw.cmd spring-boot:run
```

La API inicia en `http://localhost:8080`. Angular puede consumirla desde `http://localhost:4200`; el origen permitido se cambia con `CORS_ALLOWED_ORIGINS`.

Hibernate crea o actualiza las tablas. `src/main/resources/data.sql` carga registros de ejemplo de forma repetible. El SQL para crear la base de datos está en `database/00_create_database.sql`.

## Cabecera de rol del prototipo

Las rutas protegidas esperan la cabecera `X-Rol-Usuario` con uno de estos valores: `RECEPCION`, `VETERINARIO` o `ADMIN`, según la operación. Esta cabecera reproduce el control descrito para el prototipo académico; por sí sola no autentica al usuario ni debe considerarse una solución de seguridad para producción.

## Endpoints

| Método | Ruta | Uso |
|---|---|---|
| GET, POST | `/api/propietarios` | Listar y registrar propietarios |
| GET, PUT | `/api/propietarios/{id}` | Consultar y actualizar un propietario |
| GET, POST | `/api/mascotas` | Listar y registrar mascotas; `GET` admite `?propietarioId=` |
| GET, PUT | `/api/mascotas/{id}` | Consultar y actualizar una mascota |
| GET, POST | `/api/citas` | Listar y agendar citas |
| GET | `/api/citas/{id}` | Consultar una cita |
| PATCH | `/api/citas/{id}/cancelar` | Cancelar una cita programada |
| GET, POST | `/api/atenciones` | Consultar y registrar atenciones; `GET` admite `?mascotaId=` |
| GET, POST | `/api/productos` | Listar productos y registrar un producto (ADMIN) |
| GET, POST | `/api/movimientos` | Consultar y registrar movimientos de inventario |
| GET | `/api/servicios` | Catálogo de servicios para agendar |
| GET | `/api/veterinarios` | Veterinarios activos para agendar |

Las citas calculan su hora de fin según la duración del servicio y rechazan traslapes para el mismo veterinario. El bloqueo de la fila del veterinario serializa las reservas concurrentes. Las salidas de inventario bloquean el producto, validan el stock disponible y actualizan la alerta de stock bajo dentro de una misma transacción.

## Errores

Las validaciones de entrada responden `400`, los recursos inexistentes `404`, las reglas de negocio y conflictos de unicidad `409`, y los roles no permitidos `403`. La respuesta incluye `timestamp`, `status`, `error`, `message` y `path`.

## Colección Postman

Importa `postman/veterinaria-backend.postman_collection.json`. La colección incluye solicitudes de ejemplo para el registro de propietario, agenda, inventario y los casos de conflicto descritos para el proyecto. Las solicitudes no se han ejecutado desde este entorno.

## Consumo desde Angular

`frontend-integration/veterinaria-api.service.ts` contiene un servicio Angular de referencia para llamar los endpoints desde `HttpClient`. Copia el archivo al módulo de servicios del frontend y asegúrate de importar `HttpClientModule` (o proveer `provideHttpClient()` en aplicaciones standalone). La URL base está configurada para desarrollo local.
