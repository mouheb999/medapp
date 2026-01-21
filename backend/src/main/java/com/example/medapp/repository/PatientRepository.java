package com.example.medapp.repository;

import com.example.medapp.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PatientRepository extends JpaRepository<Patient, Long> {
    List<Patient> findByMedecinId(Long medecinId);
}
