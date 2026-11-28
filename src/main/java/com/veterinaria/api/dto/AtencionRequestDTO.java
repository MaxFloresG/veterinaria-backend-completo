package com.veterinaria.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class AtencionRequestDTO {
    @NotNull(message = "El ID de mascota es obligatorio")
    @Positive(message = "El ID de mascota debe ser mayor a cero")
    private Long mascotaId;

    @NotNull(message = "El ID de veterinario es obligatorio")
    @Positive(message = "El ID de veterinario debe ser mayor a cero")
    private Long veterinarioId;

    @NotBlank(message = "El motivo es obligatorio")
    @Size(max = 2000, message = "El motivo no debe exceder 2000 caracteres")
    private String motivo;

    @NotBlank(message = "El diagnóstico es obligatorio")
    @Size(max = 5000, message = "El diagnóstico no debe exceder 5000 caracteres")
    private String diagnostico;

    @NotBlank(message = "El tratamiento es obligatorio")
    @Size(max = 5000, message = "El tratamiento no debe exceder 5000 caracteres")
    private String tratamiento;

    @Size(max = 5000, message = "La receta médica no debe exceder 5000 caracteres")
    private String recetaMedica;
}
