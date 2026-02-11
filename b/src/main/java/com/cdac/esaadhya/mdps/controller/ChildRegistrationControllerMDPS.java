package com.cdac.esaadhya.mdps.controller;

import com.cdac.esaadhya.mdps.entity.ChildRegistration;
import com.cdac.esaadhya.mdps.service.ChildRegistrationServiceMDPS;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/registrations")
@CrossOrigin(origins = "http://localhost:3000")
public class ChildRegistrationControllerMDPS {

    @Autowired
    private ChildRegistrationServiceMDPS service;

    @GetMapping
    public ResponseEntity<List<ChildRegistration>> getAllChildren() {
        return ResponseEntity.ok(service.getAllChildren());
    }

    @GetMapping("/details")
    public ResponseEntity<?> getChildByFullname(@RequestParam String fullname) {
        try {
            ChildRegistration child = service.getChildByFullname(fullname);
            return ResponseEntity.ok(child);
        } catch (RuntimeException e) {
            return ResponseEntity.status(404).body("Child not found");
        }
    }

    @PostMapping
    public ResponseEntity<ChildRegistration> registerChild(@RequestBody ChildRegistration child) {
        ChildRegistration savedChild = service.registerChild(child);
        return ResponseEntity.status(201).body(savedChild);
    }
}
