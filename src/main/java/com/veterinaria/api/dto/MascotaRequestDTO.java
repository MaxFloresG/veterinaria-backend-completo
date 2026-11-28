package com.veterinaria.api.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class MascotaRequestDTO {
    @NotBlank(message = "El nombre de la mascota es obligatorio")
    @Size(max = 100, message = "El nombre no debe exceder 100 caracteres")
    private String nombre;

    @NotBlank(message = "La especie es obligatoria")
    @Size(max = 80, message = "La especie no debe exceder 80 caracteres")
    private String especie;

    @Size(max = 100, message = "La raza no debe exceder 100 caracteres")
    private String raza;

    @PositiveOrZero(message = "La edad no puede ser negativa")
    private Integer edadAnios;

    @DecimalMin(value = "0.01", message = "El peso debe ser mayor a cero")
    private Double pesoKg;

    @NotNull(message = "El ID del propietario es obligatorio")
    @Positive(message = "El ID del propietario debe ser mayor a cero")
    private Long propietarioId;
}
