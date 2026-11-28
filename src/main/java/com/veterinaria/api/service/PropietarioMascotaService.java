package com.veterinaria.api.service;

import com.veterinaria.api.config.RecursoNoEncontradoException;
import com.veterinaria.api.config.ReglaNegocioException;
import com.veterinaria.api.dto.MascotaRequestDTO;
import com.veterinaria.api.dto.PropietarioRequestDTO;
import com.veterinaria.api.model.Mascota;
import com.veterinaria.api.model.Propietario;
import com.veterinaria.api.repository.MascotaRepository;
import com.veterinaria.api.repository.PropietarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PropietarioMascotaService {
    private final PropietarioRepository propietarioRepository;
    private final MascotaRepository mascotaRepository;

    @Transactional(readOnly = true)
    public List<Propietario> listarPropietarios() {
        return propietarioRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Propietario obtenerPropietario(Long id) {
        return propietarioRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Propietario no encontrado con ID: " + id));
    }

    @Transactional
    public Propietario registrarPropietario(PropietarioRequestDTO dto) {
        String dni = dto.getDni().trim();
        if (propietarioRepository.existsByDni(dni)) {
            throw new ReglaNegocioException("El DNI " + dni + " ya se encuentra registrado.");
        }
        Propietario propietario = new Propietario();
        copiarDatos(dto, propietario);
        return propietarioRepository.save(propietario);
    }

    @Transactional
    public Propietario actualizarPropietario(Long id, PropietarioRequestDTO dto) {
        Propietario propietario = propietarioRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Propietario no encontrado con ID: " + id));
        String dni = dto.getDni().trim();
        if (propietarioRepository.existsByDniAndIdNot(dni, id)) {
            throw new ReglaNegocioException("El DNI " + dni + " ya se encuentra registrado.");
        }
        copiarDatos(dto, propietario);
        return propietarioRepository.save(propietario);
    }

    @Transactional(readOnly = true)
    public List<Mascota> listarMascotas(Long propietarioId) {
        if (propietarioId == null) return mascotaRepository.findAll();
        if (!propietarioRepository.existsById(propietarioId)) {
            throw new RecursoNoEncontradoException("Propietario no encontrado con ID: " + propietarioId);
        }
        return mascotaRepository.findByPropietarioId(propietarioId);
    }

    @Transactional(readOnly = true)
    public Mascota obtenerMascota(Long id) {
        return mascotaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Mascota no encontrada con ID: " + id));
    }

    @Transactional
    public Mascota registrarMascota(MascotaRequestDTO dto) {
        Propietario propietario = propietarioRepository.findById(dto.getPropietarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "Propietario no encontrado con ID: " + dto.getPropietarioId()));
        Mascota mascota = new Mascota();
        copiarDatos(dto, mascota);
        mascota.setPropietario(propietario);
        return mascotaRepository.save(mascota);
    }

    @Transactional
    public Mascota actualizarMascota(Long id, MascotaRequestDTO dto) {
        Mascota mascota = mascotaRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Mascota no encontrada con ID: " + id));
        Propietario propietario = propietarioRepository.findById(dto.getPropietarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException(
                        "Propietario no encontrado con ID: " + dto.getPropietarioId()));
        copiarDatos(dto, mascota);
        mascota.setPropietario(propietario);
        return mascotaRepository.save(mascota);
    }

    private void copiarDatos(PropietarioRequestDTO dto, Propietario propietario) {
        propietario.setDni(dto.getDni().trim());
        propietario.setNombres(dto.getNombres().trim());
        propietario.setApellidos(dto.getApellidos().trim());
        propietario.setTelefono(limpiar(dto.getTelefono()));
        propietario.setEmail(limpiar(dto.getEmail()));
        propietario.setDireccion(limpiar(dto.getDireccion()));
    }

    private void copiarDatos(MascotaRequestDTO dto, Mascota mascota) {
        mascota.setNombre(dto.getNombre().trim());
        mascota.setEspecie(dto.getEspecie().trim());
        mascota.setRaza(limpiar(dto.getRaza()));
        mascota.setEdadAnios(dto.getEdadAnios());
        mascota.setPesoKg(dto.getPesoKg());
    }

    private String limpiar(String valor) {
        return valor == null || valor.isBlank() ? null : valor.trim();
    }
}
