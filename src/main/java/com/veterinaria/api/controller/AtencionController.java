package com.veterinaria.api.controller;

import com.veterinaria.api.dto.AtencionRequestDTO;
import com.veterinaria.api.model.AtencionClinica;
import com.veterinaria.api.service.AtencionService;
import com.veterinaria.api.service.RoleGuard;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/atenciones")
@RequiredArgsConstructor
public class AtencionController {
    private final AtencionService service;
    private final RoleGuard roleGuard;

    @GetMapping
    public ResponseEntity<List<AtencionClinica>> listar(
            @RequestParam(required = false) Long mascotaId, HttpServletRequest request) {
        roleGuard.require(request, "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.listarAtenciones(mascotaId));
    }

    @PostMapping
    public ResponseEntity<AtencionClinica> registrar(@Valid @RequestBody AtencionRequestDTO dto,
                                                      HttpServletRequest request) {
        roleGuard.require(request, "VETERINARIO", "ADMIN");
        return ResponseEntity.status(HttpStatus.CREATED).body(service.registrarAtencion(dto));
    }
}
