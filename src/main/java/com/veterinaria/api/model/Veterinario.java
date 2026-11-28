package com.veterinaria.api.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "veterinarios")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Veterinario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombres;

    @Column(nullable = false, length = 100)
    private String apellidos;

    @Column(nullable = false, unique = true, length = 20)
    private String cmp;

    private String especialidad;

    @Builder.Default
    @Column(nullable = false)
    private Boolean activo = true;
}