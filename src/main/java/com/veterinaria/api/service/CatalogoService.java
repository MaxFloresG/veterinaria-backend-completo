package com.veterinaria.api.service;

import com.veterinaria.api.model.Servicio;
import com.veterinaria.api.model.Veterinario;
import com.veterinaria.api.repository.ServicioRepository;
import com.veterinaria.api.repository.VeterinarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CatalogoService {
    private final ServicioRepository servicioRepository;
    private final VeterinarioRepository veterinarioRepository;

    @Transactional(readOnly = true)
    public List<Servicio> listarServicios() {
        return servicioRepository.findAllByOrderByNombreAsc();
    }

    @Transactional(readOnly = true)
    public List<Veterinario> listarVeterinariosActivos() {
        return veterinarioRepository.findAllByActivoTrueOrderByApellidosAsc();
    }
}
