package com.veterinaria.api.repository;

import com.veterinaria.api.model.AtencionClinica;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AtencionClinicaRepository extends JpaRepository<AtencionClinica, Long> {
    List<AtencionClinica> findByMascotaId(Long mascotaId);
}
