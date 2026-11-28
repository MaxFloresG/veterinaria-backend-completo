package com.veterinaria.api.service;

import com.veterinaria.api.config.AccesoDenegadoException;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;

import java.util.Arrays;

/** Autorización simplificada por cabecera para el prototipo académico. */
@Component
public class RoleGuard {
    public void require(HttpServletRequest request, String... rolesPermitidos) {
        String rol = request.getHeader("X-Rol-Usuario");
        if (rol == null || rol.isBlank()) {
            throw new AccesoDenegadoException("Cabecera X-Rol-Usuario ausente");
        }
        boolean permitido = Arrays.stream(rolesPermitidos)
                .anyMatch(r -> r.equalsIgnoreCase(rol.trim()));
        if (!permitido) {
            throw new AccesoDenegadoException("Rol no autorizado: " + rol);
        }
    }
}
