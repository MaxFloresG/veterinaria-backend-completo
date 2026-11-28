package com.veterinaria.api.controller;

import com.veterinaria.api.dto.CitaRequestDTO;
import com.veterinaria.api.model.Cita;
import com.veterinaria.api.service.CitaService;
import com.veterinaria.api.service.RoleGuard;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/citas")
@RequiredArgsConstructor
public class CitaController {
    private final CitaService service;
    private final RoleGuard roleGuard;

    @GetMapping
    public ResponseEntity<List<Cita>> listar(HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.listarCitas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cita> obtener(@PathVariable Long id, HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.obtenerCita(id));
    }

    @PostMapping
    public ResponseEntity<Cita> agendar(@Valid @RequestBody CitaRequestDTO dto,
                                         HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "ADMIN");
        return ResponseEntity.status(HttpStatus.CREATED).body(service.agendarCita(dto));
    }

    @PatchMapping("/{id}/cancelar")
    public ResponseEntity<Cita> cancelar(@PathVariable Long id, HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "ADMIN");
        return ResponseEntity.ok(service.cancelarCita(id));
    }
}
