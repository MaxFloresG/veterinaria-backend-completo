package com.veterinaria.api.repository;

import com.veterinaria.api.model.Cita;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDateTime;
import java.util.List;

public interface CitaRepository extends JpaRepository<Cita, Long> {

    @Query("SELECT COUNT(c) > 0 FROM Cita c " +
           "WHERE c.veterinario.id = :veterinarioId " +
           "AND c.estado != 'CANCELADA' " +
           "AND c.fechaHoraInicio < :fin " +
           "AND c.fechaHoraFin > :inicio")
    boolean existeSolapamiento(
            @Param("veterinarioId") Long veterinarioId,
            @Param("inicio") LocalDateTime inicio,
            @Param("fin") LocalDateTime fin);

    List<Cita> findAllByOrderByFechaHoraInicioAsc();
}
