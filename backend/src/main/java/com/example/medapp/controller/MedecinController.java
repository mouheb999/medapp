package com.example.medapp.controller;

import com.example.medapp.entity.Medecin;
import com.example.medapp.entity.Patient;
import com.example.medapp.repository.MedecinRepository;
import com.example.medapp.repository.PatientRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/medecins")
public class MedecinController {

    private final MedecinRepository medecinRepository;
    private final PatientRepository patientRepository;

    public MedecinController(MedecinRepository medecinRepository, PatientRepository patientRepository) {
        this.medecinRepository = medecinRepository;
        this.patientRepository = patientRepository;
    }

    @GetMapping
    public String listMedecins(Model model) {
        model.addAttribute("medecins", medecinRepository.findAll());
        return "medecins";
    }

    @GetMapping("/add")
    public String addMedecinForm(Model model) {
        model.addAttribute("medecin", new Medecin());
        return "addMedecin";
    }

    @PostMapping("/save")
    public String saveMedecin(Medecin medecin) {
        medecinRepository.save(medecin);
        return "redirect:/medecins";
    }

    @GetMapping("/{id}/patients")
    public String patientsOfMedecin(@PathVariable Long id, Model model) {
        Medecin m = medecinRepository.findById(id).orElse(null);
        List<Patient> patients = patientRepository.findByMedecinId(id);
        model.addAttribute("medecin", m);
        model.addAttribute("patients", patients);
        return "patients-medecin";
    }

    @GetMapping("/{id}/edit")
    public String editMedecinForm(@PathVariable Long id, Model model) {
        Medecin medecin = medecinRepository.findById(id).orElse(null);
        model.addAttribute("medecin", medecin);
        return "addMedecin";
    }

    @PostMapping("/{id}/update")
    public String updateMedecin(@PathVariable Long id, Medecin medecin) {
        medecin.setId(id);
        medecinRepository.save(medecin);
        return "redirect:/medecins";
    }

    @GetMapping("/{id}/delete")
    public String deleteMedecin(@PathVariable Long id) {
        try {
            medecinRepository.deleteById(id);
        } catch (Exception e) {
            // Handle deletion errors gracefully
            System.err.println("Error deleting medecin: " + e.getMessage());
        }
        return "redirect:/medecins";
    }
}
