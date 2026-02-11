package com.cdac.esaadhya.mdps.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.cdac.esaadhya.mdps.entity.ChildSelection;
import com.cdac.esaadhya.mdps.service.ChildSelectionService;

@RestController
@RequestMapping("/api/mdps/children")
@CrossOrigin(origins = "http://localhost:3000")
public class ChildSelectionController {

    @Autowired
    private ChildSelectionService childSelectionService;

    // Fetch all children
    @GetMapping
    public ResponseEntity<List<ChildSelection>> getAllChildren() {
        return ResponseEntity.ok(childSelectionService.getAllChildren());
    }

    // Fetch child details by name
    @GetMapping("/details")
    public ResponseEntity<?> getChildByName(@RequestParam String name) {
        try {
            ChildSelection child = childSelectionService.getChildByName(name);
            return ResponseEntity.ok(child);
        } catch (RuntimeException e) {
            System.err.println("Error fetching child details: " + e.getMessage());
            return ResponseEntity.status(404).body("Child not found");
        }
    }

    // Register a new child
    @PostMapping
    public ResponseEntity<ChildSelection> registerChild(@RequestBody ChildSelection childSelection) {
        ChildSelection savedChild = childSelectionService.registerChild(childSelection);
        return ResponseEntity.status(201).body(savedChild);
    }
}
