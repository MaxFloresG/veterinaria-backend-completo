INSERT INTO veterinarios (id, nombres, apellidos, cmp, especialidad, activo) VALUES
  (1, 'Ana', 'Torres', 'VET-1001', 'Cirugía', true),
  (2, 'Carlos', 'Mendoza', 'VET-8945', 'Medicina General', true)
ON DUPLICATE KEY UPDATE cmp = VALUES(cmp);

INSERT INTO servicios (id, nombre, duracion_minutos, precio) VALUES
  (1, 'Consulta general', 30, 80.00),
  (2, 'Vacunación', 20, 60.00)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO productos (id, nombre, descripcion, stock_actual, stock_minimo, precio_unitario) VALUES
  (1, 'Amoxicilina 250 mg', 'Antibiótico de uso veterinario', 50, 10, 15.50),
  (2, 'Antiparasitario canino', 'Pipeta para perros', 5, 10, 35.00)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);

INSERT INTO propietarios (id, dni, nombres, apellidos, telefono, email, direccion) VALUES
  (1, '45879632', 'Juan', 'Pérez', '987654321', 'juan.perez@example.com', 'Av. Primavera 123')
ON DUPLICATE KEY UPDATE dni = VALUES(dni);

INSERT INTO mascotas (id, nombre, especie, raza, edad_anios, peso_kg, propietario_id) VALUES
  (1, 'Boby', 'Canino', 'Mestizo', 3, 12.5, 1)
ON DUPLICATE KEY UPDATE nombre = VALUES(nombre);
