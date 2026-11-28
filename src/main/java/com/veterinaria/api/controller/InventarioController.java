package com.veterinaria.api.controller;

import com.veterinaria.api.dto.MovimientoRequestDTO;
import com.veterinaria.api.dto.ProductoRequestDTO;
import com.veterinaria.api.model.MovimientoInventario;
import com.veterinaria.api.model.Producto;
import com.veterinaria.api.service.InventarioService;
import com.veterinaria.api.service.RoleGuard;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class InventarioController {
    private final InventarioService service;
    private final RoleGuard roleGuard;

    @GetMapping("/productos")
    public ResponseEntity<List<Producto>> listarProductos(HttpServletRequest request) {
        roleGuard.require(request, "RECEPCION", "VETERINARIO", "ADMIN");
        return ResponseEntity.ok(service.listarProductos());
    }

    @PostMapping("/productos")
    public ResponseEntity<Producto> registrarProducto(@Valid @RequestBody ProductoRequestDTO dto,
                                                       HttpServletRequest request) {
        roleGuard.require(request, "ADMIN");
        return ResponseEntity.status(HttpStatus.CREATED).body(service.registrarProducto(dto));
    }

    @GetMapping("/movimientos")
    public ResponseEntity<List<MovimientoInventario>> listarMovimientos(
            @RequestParam(required = false) Long productoId, HttpServletRequest request) {
        roleGuard.require(request, "ADMIN", "RECEPCION");
        return ResponseEntity.ok(service.listarMovimientos(productoId));
    }

    @PostMapping("/movimientos")
    public ResponseEntity<MovimientoInventario> registrarMovimiento(
            @Valid @RequestBody MovimientoRequestDTO dto, HttpServletRequest request) {
        roleGuard.require(request, "ADMIN");
        return ResponseEntity.status(HttpStatus.CREATED).body(service.registrarMovimiento(dto));
    }
}
