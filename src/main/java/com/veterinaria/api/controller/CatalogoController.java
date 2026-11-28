package com.veterinaria.api.controller;

import com.veterinaria.api.model.Servicio;
import com.veterinaria.api.model.Veterinario;
import com.veterinaria.api.service.CatalogoService;
import com.veterinaria.api.service.RoleGuard;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class CatalogoController {
    private final CatalogoService service;
    private final RoleGuard roleGuard;

    @GetMapping("/servicios")
    public ResponseEntity<List<Servicio>> listarServicios(HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.listarServicios());
    }

    @GetMapping("/veterinarios")
    public ResponseEntity<List<Veterinario>> listarVeterinarios(HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.listarVeterinariosActivos());
    }
}
