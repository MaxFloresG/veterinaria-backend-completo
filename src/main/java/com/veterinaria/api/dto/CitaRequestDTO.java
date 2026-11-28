package com.veterinaria.api.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class CitaRequestDTO {

    @NotNull(message = "El ID de mascota es obligatorio")
    @Positive(message = "El ID de mascota debe ser mayor a cero")
    private Long mascotaId;

    @NotNull(message = "El ID de veterinario es obligatorio")
    @Positive(message = "El ID de veterinario debe ser mayor a cero")
    private Long veterinarioId;

    @NotNull(message = "El ID de servicio es obligatorio")
    @Positive(message = "El ID de servicio debe ser mayor a cero")
    private Long servicioId;

    @NotNull(message = "La fecha y hora de inicio es obligatoria")
    @Future(message = "La fecha y hora de la cita deben ser futuras")
    private LocalDateTime fechaHoraInicio;
}
