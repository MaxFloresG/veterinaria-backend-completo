package com.veterinaria.api.service;

import com.veterinaria.api.config.RecursoNoEncontradoException;
import com.veterinaria.api.config.ReglaNegocioException;
import com.veterinaria.api.dto.CitaRequestDTO;
import com.veterinaria.api.model.Cita;
import com.veterinaria.api.model.Mascota;
import com.veterinaria.api.model.Servicio;
import com.veterinaria.api.model.Veterinario;
import com.veterinaria.api.repository.CitaRepository;
import com.veterinaria.api.repository.MascotaRepository;
import com.veterinaria.api.repository.ServicioRepository;
import com.veterinaria.api.repository.VeterinarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CitaService {
    private final CitaRepository citaRepository;
    private final MascotaRepository mascotaRepository;
    private final VeterinarioRepository veterinarioRepository;
    private final ServicioRepository servicioRepository;

    @Transactional(readOnly = true)
    public List<Cita> listarCitas() {
        return citaRepository.findAllByOrderByFechaHoraInicioAsc();
    }

    @Transactional(readOnly = true)
    public Cita obtenerCita(Long id) {
        return citaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Cita no encontrada con ID: " + id));
    }

    @Transactional
    public Cita agendarCita(CitaRequestDTO dto) {
        Mascota mascota = mascotaRepository.findById(dto.getMascotaId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Mascota no encontrada con ID: " + dto.getMascotaId()));
        // El bloqueo por veterinario serializa las reservas concurrentes para ese profesional.
        Veterinario veterinario = veterinarioRepository.findByIdForUpdate(dto.getVeterinarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "Veterinario no encontrado con ID: " + dto.getVeterinarioId()));
        if (!Boolean.TRUE.equals(veterinario.getActivo())) {
            throw new ReglaNegocioException("El veterinario seleccionado no se encuentra activo.");
        }
        Servicio servicio = servicioRepository.findById(dto.getServicioId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Servicio no encontrado con ID: " + dto.getServicioId()));
        if (servicio.getDuracionMinutos() == null || servicio.getDuracionMinutos() <= 0) {
            throw new ReglaNegocioException("El servicio no tiene una duración válida configurada.");
        }

        LocalDateTime inicio = dto.getFechaHoraInicio();
        LocalDateTime fin = inicio.plusMinutes(servicio.getDuracionMinutos());
        if (citaRepository.existeSolapamiento(veterinario.getId(), inicio, fin)) {
            throw new ReglaNegocioException("El veterinario ya tiene una cita programada en el horario seleccionado.");
        }

        Cita cita = Cita.builder()
                .codigoReserva("TMP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .mascota(mascota)
                .veterinario(veterinario)
                .servicio(servicio)
                .fechaHoraInicio(inicio)
                .fechaHoraFin(fin)
                .estado("PROGRAMADA")
                .build();
        Cita guardada = citaRepository.saveAndFlush(cita);
        guardada.setCodigoReserva(String.format("CIT-%d-%04d", inicio.getYear(), guardada.getId()));
        return citaRepository.save(guardada);
    }

    @Transactional
    public Cita cancelarCita(Long id) {
        Cita cita = citaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Cita no encontrada con ID: " + id));
        if (!"PROGRAMADA".equalsIgnoreCase(cita.getEstado())) {
            throw new ReglaNegocioException("Solo se pueden cancelar citas en estado PROGRAMADA.");
        }
        cita.setEstado("CANCELADA");
        return citaRepository.save(cita);
    }
}
