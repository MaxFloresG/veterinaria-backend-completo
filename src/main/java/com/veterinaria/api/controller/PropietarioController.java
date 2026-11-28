package com.veterinaria.api.controller;

import com.veterinaria.api.dto.PropietarioRequestDTO;
import com.veterinaria.api.model.Propietario;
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
@RequestMapping("/api/propietarios")
@RequiredArgsConstructor
public class PropietarioController {
    private final PropietarioMascotaService service;
    private final RoleGuard roleGuard;

    @GetMapping
    public ResponseEntity<List<Propietario>> listar(HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.listarPropietarios());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Propietario> obtener(@PathVariable Long id, HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.obtenerPropietario(id));
    }

    @PostMapping
    public ResponseEntity<Propietario> registrar(@Valid @RequestBody PropietarioRequestDTO dto,
                                                  HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "ADMIN");
        return ResponseEntity.status(HttpStatus.CREATED).body(service.registrarPropietario(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Propietario> actualizar(@PathVariable Long id,
                                                   @Valid @RequestBody PropietarioRequestDTO dto,
                                                   HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "ADMIN");
        return ResponseEntity.ok(service.actualizarPropietario(id, dto));
    }
}
