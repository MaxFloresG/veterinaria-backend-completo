package com.veterinaria.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class PropietarioRequestDTO {
    @NotBlank(message = "El DNI es obligatorio")
    @Size(max = 15, message = "El DNI no debe exceder 15 caracteres")
    private String dni;

    @NotBlank(message = "Los nombres son obligatorios")
    @Size(max = 100, message = "Los nombres no deben exceder 100 caracteres")
    private String nombres;

    @NotBlank(message = "Los apellidos son obligatorios")
    @Size(max = 100, message = "Los apellidos no deben exceder 100 caracteres")
    private String apellidos;

    @Size(max = 30, message = "El teléfono no debe exceder 30 caracteres")
    private String telefono;

    @Email(message = "El correo electrónico no tiene un formato válido")
    @Size(max = 150, message = "El correo no debe exceder 150 caracteres")
    private String email;

    @Size(max = 250, message = "La dirección no debe exceder 250 caracteres")
    private String direccion;
}
