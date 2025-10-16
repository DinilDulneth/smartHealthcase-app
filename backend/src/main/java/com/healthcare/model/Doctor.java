package com.healthcare.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import javax.validation.constraints.NotBlank;
import java.util.List;

@Document(collection = "doctors")
public class Doctor {
    @Id
    private String id;
    
    @NotBlank(message = "Name is required")
    private String name;
    
    @NotBlank(message = "Specialization is required")
    private String specialization;
    
    private List<String> availableSlots;
    private String role = "DOCTOR";
    
    // Constructors
    public Doctor() {}
    
    public Doctor(String name, String specialization, List<String> availableSlots) {
        this.name = name;
        this.specialization = specialization;
        this.availableSlots = availableSlots;
    }
    
    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    
    public List<String> getAvailableSlots() { return availableSlots; }
    public void setAvailableSlots(List<String> availableSlots) { this.availableSlots = availableSlots; }
    
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
}