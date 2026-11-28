package com.veterinaria.api.repository;

import com.veterinaria.api.model.Propietario;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface PropietarioRepository extends JpaRepository<Propietario, Long> {

    boolean existsByDni(String dni);

    boolean existsByDniAndIdNot(String dni, Long id);

    Optional<Propietario> findByDni(String dni);
}
