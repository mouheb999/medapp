package com.example.medapp.controller;

import com.example.medapp.entity.Patient;
import com.example.medapp.repository.MedecinRepository;
import com.example.medapp.repository.PatientRepository;
import com.example.medapp.service.FileStorageService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@Controller
@RequestMapping("/patients")
public class PatientController {

    private final PatientRepository patientRepository;
    private final MedecinRepository medecinRepository;
    private final FileStorageService fileStorageService;

    public PatientController(PatientRepository patientRepository, MedecinRepository medecinRepository, FileStorageService fileStorageService) {
        this.patientRepository = patientRepository;
        this.medecinRepository = medecinRepository;
        this.fileStorageService = fileStorageService;
    }

    @GetMapping
    public String listPatients(Model model) {
        model.addAttribute("patients", patientRepository.findAll());
        return "patients";
    }

    @GetMapping("/add")
    public String addPatientForm(Model model) {
        model.addAttribute("patient", new Patient());
        model.addAttribute("medecins", medecinRepository.findAll());
        return "addPatient";
    }

    @PostMapping("/save")
    public String savePatient(@ModelAttribute Patient patient, @RequestParam(value = "imageFile", required = false) MultipartFile file) throws IOException {
        if (file != null && !file.isEmpty()) {
            String filename = fileStorageService.store(file);
            patient.setImagePath(filename);
        }
        patientRepository.save(patient);
        return "redirect:/patients";
    }

    @GetMapping("/{id}")
    public String viewPatient(@PathVariable Long id, Model model) {
        Patient p = patientRepository.findById(id).orElse(null);
        model.addAttribute("patient", p);
        model.addAttribute("medecins", medecinRepository.findAll());
        return "viewPatient";
    }

    @PostMapping("/{id}/rapport")
    public String saveRapport(@PathVariable Long id, @RequestParam("rapport") String rapport) {
        Patient p = patientRepository.findById(id).orElse(null);
        if (p != null) {
            p.setRapport(rapport);
            patientRepository.save(p);
            return "redirect:/patients/" + id;
        }
        return "redirect:/patients";
    }

    @GetMapping("/{id}/edit")
    public String editPatientForm(@PathVariable Long id, Model model) {
        Patient patient = patientRepository.findById(id).orElse(null);
        model.addAttribute("patient", patient);
        model.addAttribute("medecins", medecinRepository.findAll());
        return "addPatient";
    }

    @PostMapping("/{id}/update")
    public String updatePatient(@PathVariable Long id, @ModelAttribute Patient patient, @RequestParam(value = "imageFile", required = false) MultipartFile file) throws IOException {
        Patient existingPatient = patientRepository.findById(id).orElse(null);
        if (existingPatient != null) {
            existingPatient.setNom(patient.getNom());
            existingPatient.setAge(patient.getAge());
            existingPatient.setMedecin(patient.getMedecin());
            
            if (file != null && !file.isEmpty()) {
                String filename = fileStorageService.store(file);
                existingPatient.setImagePath(filename);
            }
            
            patientRepository.save(existingPatient);
        }
        return "redirect:/patients";
    }

    @GetMapping("/{id}/delete")
    public String deletePatient(@PathVariable Long id) {
        try {
            patientRepository.deleteById(id);
        } catch (Exception e) {
            // Handle deletion errors gracefully
            System.err.println("Error deleting patient: " + e.getMessage());
        }
        return "redirect:/patients";
    }
}
