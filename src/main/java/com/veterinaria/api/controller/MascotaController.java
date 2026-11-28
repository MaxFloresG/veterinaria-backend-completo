package com.veterinaria.api.controller;

import com.veterinaria.api.dto.MascotaRequestDTO;
import com.veterinaria.api.model.Mascota;
import com.veterinaria.api.service.PropietarioMascotaService;
import com.veterinaria.api.service.RoleGuard;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/mascotas")
@RequiredArgsConstructor
public class MascotaController {
    private final PropietarioMascotaService service;
    private final RoleGuard roleGuard;

    @GetMapping
    public ResponseEntity<List<Mascota>> listar(@RequestParam(required = false) Long propietarioId,
                                                 HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.listarMascotas(propietarioId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Mascota> obtener(@PathVariable Long id, HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.obtenerMascota(id));
    }

    @PostMapping
    public ResponseEntity<Mascota> registrar(@Valid @RequestBody MascotaRequestDTO dto,
                                              HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "ADMIN");
        return ResponseEntity.status(HttpStatus.CREATED).body(service.registrarMascota(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Mascota> actualizar(@PathVariable Long id,
                                               @Valid @RequestBody MascotaRequestDTO dto,
                                               HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "ADMIN");
        return ResponseEntity.ok(service.actualizarMascota(id, dto));
    }
}
