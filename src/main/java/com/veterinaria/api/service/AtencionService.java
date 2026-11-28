package com.veterinaria.api.service;

import com.veterinaria.api.config.RecursoNoEncontradoException;
import com.veterinaria.api.config.ReglaNegocioException;
import com.veterinaria.api.dto.AtencionRequestDTO;
import com.veterinaria.api.model.AtencionClinica;
import com.veterinaria.api.model.Mascota;
import com.veterinaria.api.model.Veterinario;
import com.veterinaria.api.repository.AtencionClinicaRepository;
import com.veterinaria.api.repository.MascotaRepository;
import com.veterinaria.api.repository.VeterinarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AtencionService {
    private final AtencionClinicaRepository atencionRepository;
    private final MascotaRepository mascotaRepository;
    private final VeterinarioRepository veterinarioRepository;

    @Transactional(readOnly = true)
    public List<AtencionClinica> listarAtenciones(Long mascotaId) {
        if (mascotaId != null && !mascotaRepository.existsById(mascotaId)) {
            throw new RecursoNoEncontradoException("Mascota no encontrada con ID: " + mascotaId);
        }
        return mascotaId == null ? atencionRepository.findAll() : atencionRepository.findByMascotaId(mascotaId);
    }

    @Transactional
    public AtencionClinica registrarAtencion(AtencionRequestDTO dto) {
        Mascota mascota = mascotaRepository.findById(dto.getMascotaId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Mascota no encontrada con ID: " + dto.getMascotaId()));
        Veterinario veterinario = veterinarioRepository.findById(dto.getVeterinarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "Veterinario no encontrado con ID: " + dto.getVeterinarioId()));
        if (!Boolean.TRUE.equals(veterinario.getActivo())) {
            throw new ReglaNegocioException("El veterinario no se encuentra activo.");
        }
        AtencionClinica atencion = AtencionClinica.builder()
                .mascota(mascota)
                .veterinario(veterinario)
                .fechaAtencion(LocalDateTime.now())
                .motivo(dto.getMotivo().trim())
                .diagnostico(dto.getDiagnostico().trim())
                .tratamiento(dto.getTratamiento().trim())
                .recetaMedica(dto.getRecetaMedica() == null ? null : dto.getRecetaMedica().trim())
                .build();
        return atencionRepository.save(atencion);
    }
}
